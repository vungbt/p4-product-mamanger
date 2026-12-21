import {
  Alert,
  Badge,
  Button,
  Card,
  type ColumnDef,
  DataTable,
  formatCurrency,
  Skeleton,
  useToast,
} from '@itclabs/react-ui';
import { useCanAccess } from '@p4/ability/browser';
import {
  useGetAdminSettingsShop,
  useGetOrdersId,
  usePostOrdersIdCancel,
  usePostOrdersIdConfirm,
  usePostOrdersIdStartProcessing,
} from '@p4/api-sdk/react';
import { ApiSdkError, type GetOrdersIdResponse, getErrorMessage } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '@/constants/constants';
import { useConfirm } from '@/libraries/confirm';
import { DetailPage } from '@/modules/admin/layout/detail-page';
import ConflictAlert from '@/modules/admin/settings/components/conflict-alert';

type OrderDetail = GetOrdersIdResponse['data'];
type OrderItem = OrderDetail['items'][number];

export default function AdminOrderDetailPage() {
  const { t } = useTranslation();
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const confirm = useConfirm();
  const canWrite = useCanAccess('write', 'Order');
  const shopQuery = useGetAdminSettingsShop();
  const currency = shopQuery.data?.data.currency ?? 'VND';

  const [hasConflict, setHasConflict] = useState(false);

  const detailQuery = useGetOrdersId({ params: { path: { id } } }, { enabled: Boolean(id) });

  const confirmMutation = usePostOrdersIdConfirm();
  const startProcessingMutation = usePostOrdersIdStartProcessing();
  const cancelMutation = usePostOrdersIdCancel();

  const order = detailQuery.data?.data;
  const pending =
    confirmMutation.isPending || startProcessingMutation.isPending || cancelMutation.isPending;

  const runVersionedAction = async (
    fn: (expectedVersion: number) => Promise<unknown>,
    successKey: string,
    failedKey: string,
  ) => {
    if (!order) return;
    setHasConflict(false);
    try {
      await fn(order.version ?? 1);
      toast.success(t(successKey));
    } catch (error) {
      if (error instanceof ApiSdkError && error.status === 409) {
        setHasConflict(true);
      }
      toast.error(getErrorMessage(error, t(failedKey)));
    }
  };

  const handleConfirm = () =>
    void runVersionedAction(
      (expectedVersion) =>
        confirmMutation.mutateAsync({ params: { path: { id } }, body: { expectedVersion } }),
      'adminOrders.confirmed',
      'adminOrders.actionFailed',
    );

  const handleStartProcessing = () =>
    void runVersionedAction(
      (expectedVersion) =>
        startProcessingMutation.mutateAsync({
          params: { path: { id } },
          body: { expectedVersion },
        }),
      'adminOrders.processingStarted',
      'adminOrders.actionFailed',
    );

  const handleCancel = () => {
    if (!order) return;
    void confirm({
      title: t('adminOrders.cancelOrder'),
      description: t('adminOrders.cancelConfirm', { id: order.id.slice(0, 8) }),
      tone: 'danger',
      confirmLabel: t('adminOrders.cancelOrder'),
      onConfirm: async () => {
        try {
          await cancelMutation.mutateAsync({ params: { path: { id } } });
          toast.success(t('adminOrders.cancelled'));
        } catch (error) {
          toast.error(getErrorMessage(error, t('adminOrders.actionFailed')));
        }
      },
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
            {lifecycle !== 'completed' && lifecycle !== 'cancelled' && (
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
          onReload={() => {
            setHasConflict(false);
            void detailQuery.refetch();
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
                <Badge tone="neutral">{lifecycle}</Badge>
              </div>
              <div>
                <p className="text-ui-sm text-muted">{t('adminOrders.paymentStatus')}</p>
                <Badge tone={order.payment?.status === 'paid' ? 'success' : 'neutral'}>
                  {order.payment?.status ?? '-'}
                </Badge>
              </div>
              <div>
                <p className="text-ui-sm text-muted">{t('adminOrders.shipmentStatus')}</p>
                <Badge tone={order.shipment?.status === 'delivered' ? 'success' : 'neutral'}>
                  {order.shipment?.status ?? '-'}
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

          <Card title={t('adminOrders.items')}>
            <DataTable<OrderItem>
              mode="client"
              rows={order.items}
              rowId={(row) => row.id ?? row.productId}
              caption={t('adminOrders.items')}
              columns={itemColumns}
              emptyText={t('adminOrders.empty')}
            />
          </Card>

          <Card title={t('adminOrders.timeline')}></Card>

          <Card title={t('adminOrders.payments')}></Card>
        </>
      )}
    </DetailPage>
  );
}
