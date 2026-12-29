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
  type GetOrdersIdShipmentsResponse,
  getErrorMessage,
} from '@p4/api-sdk/shared';
import type { FulfillmentStatus } from '@p4/shared';
import { TRANSITIONS } from '@p4/shared';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import CreateShipmentDialog from './create-shipment-dialog';
import type { OrderDetail } from './detail-page';

type Shipment = GetOrdersIdShipmentsResponse['data'][number];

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
  onConflict,
  onMutated,
}: {
  order: OrderDetail;
  onConflict: () => void;
  onMutated: () => void;
}) {
  const { t } = useTranslation();
  const toast = useToast();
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

  const mutations = {
    packed: usePostShipmentsIdPack(),
    ready_for_pickup: usePostShipmentsIdReady(),
    in_transit: usePostShipmentsIdHandover(),
    out_for_delivery: usePostShipmentsIdOutForDelivery(),
    delivered: usePostShipmentsIdDeliver(),
    delivery_failed: usePostShipmentsIdFail(),
    returned: usePostShipmentsIdReturn(),
    lost: usePostShipmentsIdLose(),
    cancelled: usePostShipmentsIdCancel(),
  } satisfies Record<Exclude<FulfillmentStatus, 'pending_pack'>, unknown>;

  type ShipmentTarget = keyof typeof mutations;

  const pending = Object.values(mutations).some((m) => m.isPending);
  const hasRemaining = order.items.some(
    (i) => i.quantity - (i.cancelledQuantity ?? 0) - (i.fulfilledQuantity ?? 0) > 0,
  );
  const lifecycle = order.lifecycleStatus ?? order.status;
  const canCreate = canManageFulfillment && lifecycle === 'processing' && hasRemaining;

  const runTransition = async (shipment: Shipment, action: ShipmentTarget) => {
    const intentKey = `${shipment.id}:${action}:${shipment.version}`;
    if (intentRef.current?.key !== intentKey) {
      intentRef.current = { key: intentKey, ref: crypto.randomUUID() };
    }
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
          ...(trackingCode ? { trackingCode } : {}),
        },
      });
      intentRef.current = null;
      toast.success(t('adminOrders.shipmentUpdated'));
      onMutated();
    } catch (error) {
      if (error instanceof ApiSdkError && error.status === 409) {
        onConflict();
      }
      const message =
        error instanceof ApiSdkError && error.message === 'tracking_required'
          ? t('adminOrders.trackingRequired')
          : getErrorMessage(error, t('adminOrders.actionFailed'));
      toast.error(message);
    }
  };

  const shipments = shipmentsQuery.data?.data ?? [];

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
            const nextStates = TRANSITIONS.shipment[shipment.fulfillmentStatus].filter(
              (s): s is ShipmentTarget => s in mutations,
            );
            return (
              <div key={shipment.id} className="grid gap-3 rounded-control border border-line p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold">{shipment.id.slice(0, 8)}</span>
                    <Badge
                      tone={
                        shipment.fulfillmentStatus === 'delivered'
                          ? 'success'
                          : shipment.fulfillmentStatus === 'cancelled' ||
                              shipment.fulfillmentStatus === 'delivery_failed' ||
                              shipment.fulfillmentStatus === 'lost'
                            ? 'danger'
                            : 'neutral'
                      }
                    >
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
                        variant={
                          action === 'cancelled' ||
                          action === 'delivery_failed' ||
                          action === 'lost'
                            ? 'danger'
                            : 'secondary'
                        }
                        disabled={pending}
                        onClick={() => void runTransition(shipment, action)}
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
          order={order}
          onClose={() => setCreating(false)}
          onConflict={onConflict}
          onCreated={onMutated}
        />
      )}
    </Card>
  );
}
