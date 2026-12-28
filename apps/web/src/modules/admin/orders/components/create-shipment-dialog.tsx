import {
  Alert,
  Button,
  Dialog,
  Form,
  FormActions,
  FormField,
  Input,
  NumberInput,
  useAppForm,
  useToast,
} from '@itclabs/react-ui';
import { usePostOrdersIdShipments } from '@p4/api-sdk/react';
import { ApiSdkError, getErrorMessage } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import type { OrderDetail } from './shipments-section';

type OrderItem = OrderDetail['items'][number];

type Props = {
  order: OrderDetail;
  onClose: () => void;
  onConflict: () => void;
  onCreated: () => void;
};

const getRemaining = (item: OrderItem) =>
  Math.max(0, item.quantity - (item.cancelledQuantity ?? 0) - (item.fulfilledQuantity ?? 0));

export default function CreateShipmentDialog({ order, onClose, onConflict, onCreated }: Props) {
  const { t } = useTranslation();
  const toast = useToast();
  const createMutation = usePostOrdersIdShipments();
  const [formError, setFormError] = useState<string>();

  const remainingItems = order.items.filter(
    (item): item is OrderItem & { id: string } => Boolean(item.id) && getRemaining(item) > 0,
  );

  const min = remainingItems.length === 1 ? 1 : 0;

  const schema = {
    carrier: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminOrders.carrierRequired'))),
    quantities: v.object(
      Object.fromEntries(
        remainingItems.map((item) => {
          const max = getRemaining(item);
          const msg = t('adminOrders.invalidShipmentQty', { min, max });
          return [
            item.id,
            v.pipe(v.number(msg), v.integer(msg), v.minValue(min, msg), v.maxValue(max, msg)),
          ];
        }),
      ),
    ),
  };

  const form = useAppForm({
    defaultValues: {
      carrier: '',
      quantities: Object.fromEntries(remainingItems.map((i) => [i.id, getRemaining(i)])),
    },
    onSubmit: async ({ value }) => {
      setFormError(undefined);
      const items = remainingItems
        .map((i) => ({ orderItemId: i.id, quantity: value.quantities[i.id] ?? 0 }))
        .filter((i) => i.quantity > 0);

      if (items.length === 0) {
        setFormError(t('adminOrders.selectAtLeastOneItem'));
        return;
      }

      try {
        await createMutation.mutateAsync({
          params: { path: { id: order.id } },
          body: {
            carrier: value.carrier.trim(),
            expectedVersion: order.version ?? 1,
            items,
          },
        });
        toast.success(t('adminOrders.shipmentCreated'));
        onCreated();
        onClose();
      } catch (error) {
        if (error instanceof ApiSdkError && error.status === 409) {
          onConflict();
        }
        const message = getErrorMessage(error, t('adminOrders.actionFailed'));
        setFormError(message);
        toast.error(message);
      }
    },
  });

  const pending = createMutation.isPending;

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !pending) onClose();
      }}
      title={t('adminOrders.createShipment')}
    >
      <Form form={form} schema={schema} className="grid gap-4">
        {formError && <Alert tone="danger">{formError}</Alert>}

        <FormField name="carrier" label={t('adminOrders.carrier')} required>
          <Input placeholder={t('adminOrders.carrierPlaceholder')} disabled={pending} />
        </FormField>

        {remainingItems.map((item) => {
          const max = getRemaining(item);
          return (
            <FormField
              key={item.id}
              name={`quantities.${item.id}`}
              label={`${item.productName} (SKU: ${item.sku ?? '-'} · ${t('adminOrders.remaining')}: ${max})`}
            >
              <NumberInput min={min} max={max} disabled={pending} />
            </FormField>
          );
        })}

        <FormActions>
          <Button type="button" variant="secondary" disabled={pending} onClick={onClose}>
            {t('adminOrders.cancel')}
          </Button>
          <Button type="submit" loading={pending}>
            {t('adminOrders.createShipment')}
          </Button>
        </FormActions>
      </Form>
    </Dialog>
  );
}
