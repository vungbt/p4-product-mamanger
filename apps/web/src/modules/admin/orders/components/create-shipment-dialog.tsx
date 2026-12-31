import {
  Alert,
  Button,
  Dialog,
  Form,
  FormActions,
  FormField,
  Input,
  NumberInput,
  setErrors,
  useAppForm,
  useToast,
} from '@itclabs/react-ui';
import { resourceInvalidationKeys, usePostOrdersIdShipments } from '@p4/api-sdk/react';
import { ApiSdkError, getErrorMessage } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import ConflictAlert from '@/modules/admin/settings/components/conflict-alert';

type ShipmentFormItem = {
  id: string;
  name: string;
  sku: string;
  remaining: number;
};

type Props = {
  orderId: string;
  version: number;
  items: ShipmentFormItem[];
  onClose: () => void;
  onReload: () => Promise<void>;
};

export default function CreateShipmentDialog({
  orderId,
  version,
  items: remainingItems,
  onClose,
  onReload,
}: Props) {
  const { t } = useTranslation();
  const toast = useToast();
  const createMutation = usePostOrdersIdShipments({
    invalidate: [...resourceInvalidationKeys.fulfillment, ...resourceInvalidationKeys.orders],
  });
  const [hasConflict, setHasConflict] = useState(false);
  const [reloading, setReloading] = useState(false);

  const min = 0;

  const schema = {
    carrier: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminOrders.carrierRequired'))),
    quantities: v.object(
      Object.fromEntries(
        remainingItems.map((item) => {
          const max = item.remaining;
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
      quantities: Object.fromEntries(remainingItems.map((item) => [item.id, item.remaining])),
    },
    onSubmit: async ({ value }) => {
      setHasConflict(false);
      const items = remainingItems
        .map((item) => ({ orderItemId: item.id, quantity: value.quantities[item.id] ?? 0 }))
        .filter((item) => item.quantity > 0);

      try {
        await createMutation.mutateAsync({
          params: { path: { id: orderId } },
          body: {
            carrier: value.carrier.trim(),
            expectedVersion: version,
            items,
          },
        });
        toast.success(t('adminOrders.shipmentCreated'));
        onClose();
      } catch (error) {
        if (error instanceof ApiSdkError) {
          if (error.fieldErrors) {
            setErrors(form, error.fieldErrors);
          }
          if (error.status === 409) {
            if (error.code === 'version_conflict') {
              setHasConflict(true);
            } else if (error.code === 'shipment_quantity_exceeded') {
              const msg = t('adminOrders.shipmentQuantityExceeded');
              setErrors(
                form,
                Object.fromEntries(items.map((item) => [`quantities.${item.orderItemId}`, msg])),
              );
            }
          }
        }
      }
    },
  });

  const pending = createMutation.isPending;
  const submitError =
    !hasConflict && createMutation.isError
      ? createMutation.error instanceof ApiSdkError &&
        createMutation.error.code === 'shipment_quantity_exceeded'
        ? t('adminOrders.shipmentQuantityExceeded')
        : createMutation.error instanceof ApiSdkError &&
            createMutation.error.code === 'order_not_processing'
          ? t('adminOrders.orderNotProcessing')
          : getErrorMessage(createMutation.error, t('adminOrders.actionFailed'))
      : undefined;

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !pending) onClose();
      }}
      title={t('adminOrders.createShipment')}
    >
      <Form form={form} schema={schema} className="grid gap-4">
        {hasConflict && (
          <ConflictAlert
            loading={reloading}
            onReload={async () => {
              setReloading(true);
              try {
                await onReload();
                createMutation.reset();
                setHasConflict(false);
              } finally {
                setReloading(false);
              }
            }}
          />
        )}
        {submitError && <Alert tone="danger">{submitError}</Alert>}

        <FormField name="carrier" label={t('adminOrders.carrier')} required>
          <Input placeholder={t('adminOrders.carrierPlaceholder')} disabled={pending} />
        </FormField>

        {remainingItems.map((item) => (
          <FormField key={item.id} name={`quantities.${item.id}`} label={item.name}>
            <NumberInput
              min={min}
              max={item.remaining}
              hint={`SKU: ${item.sku} · ${t('adminOrders.remaining')}: ${item.remaining}`}
              disabled={pending}
            />
          </FormField>
        ))}

        <FormActions>
          <Button type="button" variant="secondary" disabled={pending} onClick={onClose}>
            {t('adminOrders.cancel')}
          </Button>
          <form.Subscribe
            selector={(s) => Object.values(s.values.quantities).some((n) => (n ?? 0) > 0)}
          >
            {(hasItems) => (
              <Button type="submit" disabled={!hasItems || pending} loading={pending}>
                {t('adminOrders.createShipment')}
              </Button>
            )}
          </form.Subscribe>
        </FormActions>
      </Form>
    </Dialog>
  );
}
