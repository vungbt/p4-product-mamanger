import {
  Alert,
  Badge,
  Button,
  Card,
  DateFormat,
  Input,
  Skeleton,
  useFormatters,
  useToast,
} from '@itclabs/react-ui';
import { useCanAccess } from '@p4/ability/browser';
import {
  resourceInvalidationKeys,
  useGetOrdersIdShipments,
  useGetShipmentsIdEvents,
  usePostShipmentsIdCancel,
  usePostShipmentsIdDeliver,
  usePostShipmentsIdFail,
  usePostShipmentsIdHandover,
  usePostShipmentsIdLose,
  usePostShipmentsIdOutForDelivery,
  usePostShipmentsIdPack,
  usePostShipmentsIdReady,
  usePostShipmentsIdReturn,
} from '@p4/api-sdk/react';
import {
  ApiSdkError,
  type GetOrdersIdResponse,
  type GetOrdersIdShipmentsResponse,
  getErrorMessage,
} from '@p4/api-sdk/shared';
import type { FulfillmentStatus } from '@p4/shared';
import { TRANSITIONS } from '@p4/shared';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useConfirm } from '@/libraries/confirm';
import CreateShipmentDialog from './create-shipment-dialog';

type OrderDetail = GetOrdersIdResponse['data'];
type Shipment = GetOrdersIdShipmentsResponse['data'][number];

const SHIPMENT_TONE: Record<FulfillmentStatus, 'success' | 'danger' | 'neutral'> = {
  pending_pack: 'neutral',
  packed: 'neutral',
  ready_for_pickup: 'neutral',
  in_transit: 'neutral',
  out_for_delivery: 'neutral',
  delivered: 'success',
  delivery_failed: 'danger',
  returned: 'neutral',
  lost: 'danger',
  cancelled: 'danger',
};

export function getRemainingQuantity(item: OrderDetail['items'][number], shipments: Shipment[]) {
  const allocated = shipments
    .filter((s) => s.fulfillmentStatus !== 'cancelled')
    .flatMap((s) => s.items)
    .filter((si) => si.orderItemId === item.id)
    .reduce((sum, si) => sum + si.quantity, 0);
  return Math.max(0, item.quantity - (item.cancelledQuantity ?? 0) - allocated);
}

function ShipmentTimeline({ shipmentId }: { shipmentId: string }) {
  const { t } = useTranslation();
  const { formatDate } = useFormatters();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const eventsQuery = useGetShipmentsIdEvents({ params: { path: { id: shipmentId } } });

  if (eventsQuery.isPending) return <Skeleton className="h-12 w-full" />;
  if (eventsQuery.isError) {
    return (
      <Button size="sm" variant="secondary" onClick={() => void eventsQuery.refetch()}>
        {t('adminOrders.retry')}
      </Button>
    );
  }

  const events = eventsQuery.data?.data ?? [];
  if (events.length === 0) {
    return (
      <p className="border-t border-line pt-2 text-ui-xs text-muted">
        {t('adminOrders.timelineEmpty')}
      </p>
    );
  }

  return (
    <div className="grid gap-1 border-t border-line pt-2 text-ui-xs">
      {events.map((ev) => (
        <div key={ev.id} className="flex justify-between text-muted">
          <span>{t(`adminOrders.shipmentStatuses.${ev.type}`, { defaultValue: ev.type })}</span>
          <span>{formatDate(ev.occurredAt, DateFormat.DMY_TIME, { timeZone })}</span>
        </div>
      ))}
    </div>
  );
}

export default function ShipmentsSection({
  order,
  reloadKey = 0,
  onConflict,
  onReload,
}: {
  order: OrderDetail;
  reloadKey?: number;
  onConflict: () => void;
  onReload: () => Promise<void>;
}) {
  const { t } = useTranslation();
  const toast = useToast();
  const confirm = useConfirm();
  const canManageFulfillment = useCanAccess('manage', 'Fulfillment');
  const [creating, setCreating] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [trackingCodes, setTrackingCodes] = useState<Record<string, string>>({});
  const intentRef = useRef<{ key: string; ref: string } | null>(null);
  const shipmentsQuery = useGetOrdersIdShipments({
    params: {
      path: { id: order.id },
    },
  });

  useEffect(() => {
    if (reloadKey > 0) void shipmentsQuery.refetch();
  }, [reloadKey, shipmentsQuery.refetch]);

  const mutationSettings = {
    invalidate: [...resourceInvalidationKeys.fulfillment, ...resourceInvalidationKeys.orders],
  };

  const mutations = {
    packed: usePostShipmentsIdPack(mutationSettings),
    ready_for_pickup: usePostShipmentsIdReady(mutationSettings),
    in_transit: usePostShipmentsIdHandover(mutationSettings),
    out_for_delivery: usePostShipmentsIdOutForDelivery(mutationSettings),
    delivered: usePostShipmentsIdDeliver(mutationSettings),
    delivery_failed: usePostShipmentsIdFail(mutationSettings),
    returned: usePostShipmentsIdReturn(mutationSettings),
    lost: usePostShipmentsIdLose(mutationSettings),
    cancelled: usePostShipmentsIdCancel(mutationSettings),
  } satisfies Record<Exclude<FulfillmentStatus, 'pending_pack'>, unknown>;

  type ShipmentTarget = keyof typeof mutations;
  const dangerTargets = new Set<ShipmentTarget>(['cancelled', 'delivery_failed', 'lost']);

  const shipments = shipmentsQuery.data?.data ?? [];
  const isShipmentPending = (shipmentId: string) =>
    Object.values(mutations).some((m) => m.isPending && m.variables?.params.path.id === shipmentId);
  const remainingItems = order.items
    .filter((i): i is OrderDetail['items'][number] & { id: string } => Boolean(i.id))
    .map((i) => ({
      id: i.id,
      name: i.productName,
      sku: i.sku ?? '-',
      remaining: getRemainingQuantity(i, shipments),
    }))
    .filter((i) => i.remaining > 0);
  const hasRemaining = remainingItems.length > 0;
  const lifecycle = order.lifecycleStatus ?? order.status;
  const canCreate = canManageFulfillment && lifecycle === 'processing' && hasRemaining;

  const runTransition = async (shipment: Shipment, action: ShipmentTarget) => {
    const intentKey = `${shipment.id}:${action}:${shipment.version}`;
    if (intentRef.current?.key !== intentKey) {
      intentRef.current = { key: intentKey, ref: crypto.randomUUID() };
    }
    const shouldSendTracking = action === 'packed' || action === 'in_transit';
    const trackingCode = trackingCodes[shipment.id]?.trim() || undefined;
    if (action === 'in_transit' && !trackingCode && !shipment.trackingCode) {
      toast.error(t('adminOrders.trackingRequired'));
      return;
    }

    try {
      await mutations[action].mutateAsync({
        params: { path: { id: shipment.id } },
        body: {
          expectedVersion: shipment.version,
          reference: intentRef.current.ref,
          ...(shouldSendTracking && trackingCode ? { trackingCode } : {}),
        },
      });
      intentRef.current = null;
      toast.success(t('adminOrders.shipmentUpdated'));
    } catch (error) {
      if (error instanceof ApiSdkError && error.status === 409) {
        if (error.code === 'version_conflict') {
          onConflict();
        }
        const conflictKeyMap: Record<string, string> = {
          payment_required: 'adminOrders.paymentRequired',
          invalid_state_transition: 'adminOrders.invalidStateTransition',
          shipment_reference_conflict: 'adminOrders.shipmentReferenceConflict',
          shipment_quantity_exceeded: 'adminOrders.shipmentQuantityExceeded',
        };
        const mappedKey = error.code ? conflictKeyMap[error.code] : undefined;
        toast.error(
          mappedKey ? t(mappedKey) : getErrorMessage(error, t('adminOrders.actionFailed')),
        );
        return;
      }
      const message =
        error instanceof ApiSdkError && error.code === 'tracking_required'
          ? t('adminOrders.trackingRequired')
          : getErrorMessage(error, t('adminOrders.actionFailed'));
      toast.error(message);
    }
  };

  const handleActionClick = (shipment: Shipment, action: ShipmentTarget) => {
    if (!dangerTargets.has(action)) {
      void runTransition(shipment, action);
      return;
    }
    const label = t(`adminOrders.shipmentActions.${action}`);
    void confirm({
      title: label,
      description: t('adminOrders.shipmentActionConfirm', {
        action: label,
        id: shipment.id.slice(0, 8),
      }),
      tone: 'danger',
      confirmLabel: label,
      onConfirm: () => runTransition(shipment, action),
    });
  };

  return (
    <Card
      title={t('adminOrders.shipmentsTitle')}
      action={
        canCreate ? (
          <Button size="sm" onClick={() => setCreating(true)}>
            {t('adminOrders.createShipment')}
          </Button>
        ) : undefined
      }
    >
      {shipmentsQuery.isPending ? (
        <Skeleton className="h-24 w-full" />
      ) : shipmentsQuery.isError ? (
        <Alert
          tone="danger"
          action={
            <Button size="sm" variant="secondary" onClick={() => void shipmentsQuery.refetch()}>
              {t('adminOrders.retry')}
            </Button>
          }
        >
          {getErrorMessage(shipmentsQuery.error, t('adminOrders.loadError'))}
        </Alert>
      ) : shipments.length === 0 ? (
        <p className="text-ui-sm text-muted">{t('adminOrders.shipmentsEmpty')}</p>
      ) : (
        <div className="grid gap-3">
          {shipments.map((shipment) => {
            const pending = isShipmentPending(shipment.id);
            // Type-narrowing only: pending_pack is never a transition target in TRANSITIONS.shipment.
            const nextStates = TRANSITIONS.shipment[shipment.fulfillmentStatus].filter(
              (s): s is ShipmentTarget => s in mutations,
            );
            return (
              <div key={shipment.id} className="grid gap-3 rounded-control border border-line p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold">{shipment.id.slice(0, 8)}</span>
                    <Badge tone={SHIPMENT_TONE[shipment.fulfillmentStatus]}>
                      {t(`adminOrders.shipmentStatuses.${shipment.fulfillmentStatus}`, {
                        defaultValue: shipment.fulfillmentStatus,
                      })}
                    </Badge>
                    <span className="text-ui-xs text-muted">
                      {shipment.carrier ?? '-'} · {shipment.trackingCode ?? '-'} · v
                      {shipment.version}
                    </span>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() =>
                      setExpandedId((cur) => (cur === shipment.id ? null : shipment.id))
                    }
                  >
                    {t('adminOrders.timeline')}
                  </Button>
                </div>

                {shipment.items.length > 0 && (
                  <div className="grid gap-1 text-ui-xs text-muted">
                    {shipment.items.map((item) => {
                      const orderItem = order.items.find((oi) => oi.id === item.orderItemId);
                      const label = orderItem
                        ? `${orderItem.productName}${orderItem.sku ? ` (${orderItem.sku})` : ''}`
                        : item.orderItemId.slice(0, 8);
                      return (
                        <div key={item.id} className="flex justify-between">
                          <span>{label}</span>
                          <span className="font-mono">× {item.quantity}</span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {canManageFulfillment && nextStates.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    {(shipment.fulfillmentStatus === 'pending_pack' ||
                      shipment.fulfillmentStatus === 'ready_for_pickup') && (
                      <div className="w-48">
                        <Input
                          value={trackingCodes[shipment.id] ?? shipment.trackingCode ?? ''}
                          placeholder={
                            shipment.fulfillmentStatus === 'ready_for_pickup' &&
                            !shipment.trackingCode
                              ? t('adminOrders.trackingCodeRequiredPlaceholder')
                              : t('adminOrders.trackingCodePlaceholder')
                          }
                          disabled={pending}
                          onChange={(e) =>
                            setTrackingCodes((prev) => ({ ...prev, [shipment.id]: e.target.value }))
                          }
                        />
                      </div>
                    )}
                    {nextStates.map((action) => (
                      <Button
                        key={action}
                        size="sm"
                        variant={dangerTargets.has(action) ? 'danger' : 'secondary'}
                        disabled={pending}
                        onClick={() => handleActionClick(shipment, action)}
                      >
                        {t(`adminOrders.shipmentActions.${action}`)}
                      </Button>
                    ))}
                  </div>
                )}

                {expandedId === shipment.id && <ShipmentTimeline shipmentId={shipment.id} />}
              </div>
            );
          })}
        </div>
      )}

      {creating && (
        <CreateShipmentDialog
          orderId={order.id}
          version={order.version ?? 1}
          items={remainingItems}
          onClose={() => setCreating(false)}
          onReload={async () => {
            await Promise.all([shipmentsQuery.refetch(), onReload()]);
          }}
        />
      )}
    </Card>
  );
}
