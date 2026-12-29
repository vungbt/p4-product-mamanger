import {
  Alert,
  Badge,
  Button,
  Card,
  type ColumnDef,
  DataTable,
  DateFormat,
  formatCurrency,
  Skeleton,
  useFormatters,
  useToast,
} from '@itclabs/react-ui';
import { useCanAccess } from '@p4/ability/browser';
import {
  useGetAdminSettingsShop,
  useGetCancellationRequestsId,
  useGetOrdersId,
  useGetOrdersIdEvents,
  useGetOrdersIdPayments,
  useGetOrdersIdShipments,
  usePostCancellationRequestsIdApprove,
  usePostCancellationRequestsIdReject,
  usePostOrdersIdCancel,
  usePostOrdersIdConfirm,
  usePostOrdersIdStartProcessing,
} from '@p4/api-sdk/react';
import {
  ApiSdkError,
  type GetOrdersIdEventsResponse,
  type GetOrdersIdPaymentsResponse,
  type GetOrdersIdResponse,
  getErrorMessage,
} from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '@/constants/constants';
import { useConfirm } from '@/libraries/confirm';
import { DetailPage } from '@/modules/admin/layout/detail-page';
import ConflictAlert from '@/modules/admin/settings/components/conflict-alert';
import ShipmentsSection from './shipments-section';

export type OrderDetail = GetOrdersIdResponse['data'];
type OrderItem = OrderDetail['items'][number];
type OrderEvent = GetOrdersIdEventsResponse['data'][number];
type Payment = GetOrdersIdPaymentsResponse['data'][number];

export default function AdminOrderDetailPage() {
  const { t } = useTranslation();
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const confirm = useConfirm();
  const canWrite = useCanAccess('write', 'Order');
  const { formatDate } = useFormatters();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const shopQuery = useGetAdminSettingsShop();
  const currency = shopQuery.data?.data.currency ?? 'VND';

  const [hasConflict, setHasConflict] = useState(false);

  const detailQuery = useGetOrdersId({ params: { path: { id } } }, { enabled: Boolean(id) });
  const eventsQuery = useGetOrdersIdEvents({ params: { path: { id } } }, { enabled: Boolean(id) });
  const paymentsQuery = useGetOrdersIdPayments(
    { params: { path: { id } } },
    { enabled: Boolean(id) },
  );
  const shipmentsQuery = useGetOrdersIdShipments(
    { params: { path: { id } } },
    { enabled: Boolean(id) },
  );
  const cancelEvent = eventsQuery.data?.data.find((e) => e.type === 'order.cancellation_requested');
  const cancellationId =
    cancelEvent?.detail &&
    typeof cancelEvent.detail === 'object' &&
    'cancellationId' in cancelEvent.detail
      ? String(cancelEvent.detail.cancellationId)
      : '';

  const cancellationQuery = useGetCancellationRequestsId(
    { params: { path: { id: cancellationId } } },
    { enabled: Boolean(cancellationId) },
  );
  const approveCancellationMutation = usePostCancellationRequestsIdApprove();
  const rejectCancellationMutation = usePostCancellationRequestsIdReject();

  const cancellation = cancellationQuery.data?.data;

  const confirmMutation = usePostOrdersIdConfirm();
  const startProcessingMutation = usePostOrdersIdStartProcessing();
  const cancelMutation = usePostOrdersIdCancel();

  const order = detailQuery.data?.data;
  const pending =
    confirmMutation.isPending || startProcessingMutation.isPending || cancelMutation.isPending;

  const runActionToast = async (action: () => Promise<unknown>, successKey: string) => {
    setHasConflict(false);
    try {
      await action();
      toast.success(t(successKey));
    } catch (error) {
      if (error instanceof ApiSdkError && error.status === 409) {
        const key =
          error.code === 'payment_required'
            ? 'adminOrders.paymentRequired'
            : error.code === 'use_cancellation_request'
              ? 'adminOrders.useCancellationRequest'
              : undefined;
        if (!key) setHasConflict(true);
        toast.error(t(key ?? 'adminOrders.conflictWarning'));
        return;
      }
      toast.error(getErrorMessage(error, t('adminOrders.actionFailed')));
    }
  };

  const handleConfirm = () => {
    if (!order) return;
    void runActionToast(
      () =>
        confirmMutation.mutateAsync({
          params: { path: { id } },
          body: { expectedVersion: order.version ?? 1 },
        }),
      'adminOrders.confirmed',
    );
  };

  const handleStartProcessing = () => {
    if (!order) return;
    void runActionToast(
      () =>
        startProcessingMutation.mutateAsync({
          params: { path: { id } },
          body: { expectedVersion: order.version ?? 1 },
        }),
      'adminOrders.processingStarted',
    );
  };

  const handleApproveCancellation = () => {
    if (!cancellation) return;
    void runActionToast(
      () =>
        approveCancellationMutation.mutateAsync({
          params: { path: { id: cancellation.id } },
          body: { expectedVersion: cancellation.version },
        }),
      'adminOrders.confirmed',
    );
  };

  const handleRejectCancellation = () => {
    if (!cancellation) return;
    void runActionToast(
      () =>
        rejectCancellationMutation.mutateAsync({
          params: { path: { id: cancellation.id } },
          body: { expectedVersion: cancellation.version },
        }),
      'adminOrders.cancelled',
    );
  };

  const handleCancel = () => {
    if (!order) return;
    void confirm({
      title: t('adminOrders.cancelOrder'),
      description: t('adminOrders.cancelConfirm', { id: order.id.slice(0, 8) }),
      tone: 'danger',
      confirmLabel: t('adminOrders.cancelOrder'),
      onConfirm: () =>
        runActionToast(
          () => cancelMutation.mutateAsync({ params: { path: { id } } }),
          'adminOrders.cancelled',
        ),
    });
  };

  const itemColumns: ColumnDef<OrderItem, unknown>[] = [
    { accessorKey: 'productName', header: t('adminOrders.product') },
    { accessorKey: 'sku', header: 'SKU', cell: ({ row }) => row.original.sku ?? '-' },
    { accessorKey: 'quantity', header: t('adminOrders.quantity') },
    {
      accessorKey: 'cancelledQuantity',
      header: t('adminOrders.cancelledQty'),
      cell: ({ row }) => row.original.cancelledQuantity ?? 0,
    },
    {
      accessorKey: 'unitPrice',
      header: t('adminOrders.unitPrice'),
      cell: ({ row }) => formatCurrency(row.original.unitPrice, order?.currency ?? currency),
    },
    {
      accessorKey: 'lineTotal',
      header: t('adminOrders.lineTotal'),
      cell: ({ row }) =>
        formatCurrency(
          row.original.lineTotal ?? row.original.unitPrice * row.original.quantity,
          order?.currency ?? currency,
        ),
    },
  ];

  const lifecycle = order?.lifecycleStatus ?? order?.status;

  return (
    <DetailPage
      title={`${t('adminOrders.detailTitle')} #${id.slice(0, 8)}`}
      meta={order ? <span className="font-mono">v{order.version ?? 1}</span> : undefined}
      back={{
        label: t('adminOrders.backToOrders'),
        onClick: () => navigate(ROUTES.admin.orders),
      }}
      actions={
        order && canWrite ? (
          <div className="flex flex-wrap gap-2">
            {lifecycle === 'pending_confirmation' && (
              <Button
                disabled={pending}
                loading={confirmMutation.isPending}
                onClick={handleConfirm}
              >
                {t('adminOrders.confirm')}
              </Button>
            )}
            {lifecycle === 'confirmed' && (
              <Button
                disabled={pending}
                loading={startProcessingMutation.isPending}
                onClick={handleStartProcessing}
              >
                {t('adminOrders.startProcessing')}
              </Button>
            )}
            {lifecycle === 'pending_confirmation' && (
              <Button variant="danger" disabled={pending} onClick={handleCancel}>
                {t('adminOrders.cancelOrder')}
              </Button>
            )}
          </div>
        ) : undefined
      }
    >
      {hasConflict && (
        <ConflictAlert
          loading={detailQuery.isFetching}
          onReload={async () => {
            await Promise.all([
              detailQuery.refetch(),
              eventsQuery.refetch(),
              paymentsQuery.refetch(),
              cancellationQuery.refetch(),
              shipmentsQuery.refetch(),
            ]);
            setHasConflict(false);
          }}
        />
      )}

      {detailQuery.isPending ? (
        <Skeleton className="h-40 w-full" />
      ) : detailQuery.isError || !order ? (
        <Alert
          tone="danger"
          action={
            <Button size="sm" variant="secondary" onClick={() => void detailQuery.refetch()}>
              {t('adminOrders.retry')}
            </Button>
          }
        >
          {getErrorMessage(detailQuery.error, t('adminOrders.loadError'))}
        </Alert>
      ) : (
        <>
          <Card title={t('adminOrders.overview')}>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-ui-sm text-muted">{t('adminOrders.status')}</p>
                <Badge
                  tone={
                    lifecycle === 'completed'
                      ? 'success'
                      : lifecycle === 'cancelled'
                        ? 'danger'
                        : 'neutral'
                  }
                >
                  {lifecycle ? t(`adminOrders.orderStatus.${lifecycle}`) : '-'}
                </Badge>
              </div>
              <div>
                <p className="text-ui-sm text-muted">{t('adminOrders.paymentStatus')}</p>
                <Badge
                  tone={
                    order.payment?.status === 'paid'
                      ? 'success'
                      : order.payment?.status === 'failed'
                        ? 'danger'
                        : 'neutral'
                  }
                >
                  {order.payment?.status
                    ? t(`adminOrders.paymentStatuses.${order.payment.status}`)
                    : '-'}
                </Badge>
              </div>
              <div>
                <p className="text-ui-sm text-muted">{t('adminOrders.shipmentStatus')}</p>
                <Badge
                  tone={
                    order.shipment?.status === 'delivered'
                      ? 'success'
                      : order.shipment?.status === 'cancelled'
                        ? 'danger'
                        : 'neutral'
                  }
                >
                  {order.shipment?.status
                    ? t(`adminOrders.shipmentStatuses.${order.shipment.status}`)
                    : '-'}
                </Badge>
              </div>
            </div>
          </Card>

          <Card title={t('adminOrders.amountSnapshot')}>
            <div className="grid gap-3 sm:grid-cols-4">
              <div>
                <p className="text-ui-sm text-muted">{t('adminOrders.subtotal')}</p>
                <p className="font-semibold">
                  {formatCurrency(order.subtotal, order.currency ?? currency)}
                </p>
              </div>
              <div>
                <p className="text-ui-sm text-muted">{t('adminOrders.discount')}</p>
                <p className="font-semibold">
                  {formatCurrency(order.discountAmount, order.currency ?? currency)}
                </p>
              </div>
              <div>
                <p className="text-ui-sm text-muted">{t('adminOrders.shippingFee')}</p>
                <p className="font-semibold">
                  {formatCurrency(order.shippingFee, order.currency ?? currency)}
                </p>
              </div>
              <div>
                <p className="text-ui-sm text-muted">{t('adminOrders.total')}</p>
                <p className="font-semibold">
                  {formatCurrency(order.total, order.currency ?? currency)}
                </p>
              </div>
            </div>
          </Card>

          {order.shippingAddress && (
            <Card title={t('adminOrders.address.shippingAddress')}>
              <div className="grid grid-cols-3 gap-2">
                <p className="flex gap-2 font-semibold">
                  {t('adminOrders.address.fullName')} {order.shippingAddress.fullName}
                </p>
                <p className="flex gap-2 text-ui-sm text-muted">
                  {t('adminOrders.address.phone')} {order.shippingAddress.phone}
                </p>
                <p className="flex gap-2 sm:col-span-2">
                  {t('adminOrders.address.addressDelivery')} {order.shippingAddress.line1},{' '}
                  {order.shippingAddress.city}
                </p>
              </div>
            </Card>
          )}

          <Card title={t('adminOrders.items')}>
            <div className="grid gap-4">
              <DataTable<OrderItem>
                mode="client"
                rows={order.items}
                rowId={(row) => row.id ?? row.productId}
                caption={t('adminOrders.items')}
                columns={itemColumns}
                emptyText={t('adminOrders.empty')}
              />
              <ShipmentsSection
                order={order}
                onConflict={() => setHasConflict(true)}
                onMutated={() => {
                  void detailQuery.refetch();
                  void eventsQuery.refetch();
                  void paymentsQuery.refetch();
                }}
              />
            </div>
          </Card>

          {cancellation && (
            <Card title={t('adminOrders.cancellationRequest')}>
              <div className="grid gap-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge
                    tone={
                      cancellation.status === 'approved'
                        ? 'success'
                        : cancellation.status === 'rejected'
                          ? 'danger'
                          : 'neutral'
                    }
                  >
                    {t(`adminOrders.cancellationStatuses.${cancellation.status}`)}
                  </Badge>
                  <span className="font-mono text-ui-sm text-muted">v{cancellation.version}</span>
                </div>

                <p className="text-ui-sm">{cancellation.reason}</p>

                <div className="grid gap-1 text-ui-sm text-muted">
                  {cancellation.items.map((item) => {
                    const matched = order.items.find((i) => i.id === item.orderItemId);
                    return (
                      <div key={item.orderItemId}>
                        {matched?.productName ?? item.orderItemId.slice(0, 8)} × {item.quantity}
                      </div>
                    );
                  })}
                </div>

                {cancellation.status === 'requested' && canWrite && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button disabled={pending} onClick={handleApproveCancellation}>
                      {t('adminOrders.approve')}
                    </Button>
                    <Button variant="danger" disabled={pending} onClick={handleRejectCancellation}>
                      {t('adminOrders.reject')}
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          )}

          <Card title={t('adminOrders.timeline')}>
            {eventsQuery.isPending ? (
              <Skeleton className="h-24 w-full" />
            ) : eventsQuery.isError ? (
              <Alert
                tone="danger"
                action={
                  <Button size="sm" variant="secondary" onClick={() => void eventsQuery.refetch()}>
                    {t('adminOrders.retry')}
                  </Button>
                }
              >
                {getErrorMessage(eventsQuery.error, t('adminOrders.loadError'))}
              </Alert>
            ) : (eventsQuery.data?.data.length ?? 0) === 0 ? (
              <p className="text-ui-sm text-muted">{t('adminOrders.empty')}</p>
            ) : (
              <div className="grid gap-3">
                {eventsQuery.data?.data.map((ev: OrderEvent) => (
                  <div
                    key={ev.id}
                    className="flex items-center justify-between border-b border-line pb-2 last:border-0"
                  >
                    <span className="font-medium">
                      {t(`adminOrders.events.${ev.type.replace(/\./g, '_')}`, {
                        defaultValue: ev.type,
                      })}
                    </span>
                    <span className="text-ui-sm text-muted">
                      {formatDate(ev.createdAt, DateFormat.DMY_TIME, { timeZone })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Card>
          <Card title={t('adminOrders.payments')}>
            <DataTable<Payment>
              mode="client"
              rows={paymentsQuery.data?.data ?? []}
              rowId={(row) => row.id}
              caption={t('adminOrders.payments')}
              columns={[
                { accessorKey: 'provider', header: t('adminOrders.provider') },
                {
                  accessorKey: 'status',
                  header: t('adminOrders.paymentStatus'),
                  cell: ({ row }) => (
                    <Badge
                      tone={
                        row.original.status === 'paid'
                          ? 'success'
                          : row.original.status === 'failed'
                            ? 'danger'
                            : 'neutral'
                      }
                    >
                      {t(`adminOrders.paymentStatuses.${row.original.status}`)}
                    </Badge>
                  ),
                },
                {
                  accessorKey: 'amount',
                  header: t('adminOrders.total'),
                  cell: ({ row }) =>
                    formatCurrency(row.original.amount, order.currency ?? currency),
                },
                {
                  accessorKey: 'paidAt',
                  header: t('adminOrders.createdAt'),
                  cell: ({ row }) =>
                    row.original.paidAt
                      ? formatDate(row.original.paidAt, DateFormat.DMY_TIME, { timeZone })
                      : '-',
                },
              ]}
              loading={paymentsQuery.isLoading}
              error={paymentsQuery.isError ? t('adminOrders.loadError') : undefined}
              onRetry={() => void paymentsQuery.refetch()}
              emptyText={t('adminOrders.empty')}
            />
          </Card>
        </>
      )}
    </DetailPage>
  );
}
