import {
  Button,
  Dialog,
  Form,
  FormActions,
  FormField,
  FormSubmit,
  Input,
  NumberInput,
  Switch,
  useAppForm,
  useToast,
} from '@itclabs/react-ui';
import { usePatchAdminShippingMethodsId, usePostAdminShippingMethods } from '@p4/api-sdk/react';
import type { GetAdminShippingMethodsResponse } from '@p4/api-sdk/shared';
import { getErrorMessage } from '@p4/api-sdk/shared';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';

type ShippingMethod = GetAdminShippingMethodsResponse['data'][number];

type Props = {
  method: ShippingMethod | null;
  onClose: () => void;
};

export default function ShippingMethodDialog({ method, onClose }: Props) {
  const { t } = useTranslation();
  const isEdit = Boolean(method);
  const toast = useToast();

  const createMutation = usePostAdminShippingMethods();
  const updateMutation = usePatchAdminShippingMethodsId();

  const nonNegInt = v.pipe(
    v.union([v.string(), v.number(), v.null(), v.undefined()]),
    v.transform((val) => (val == null ? '' : String(val).trim())),
    v.minLength(1, t('adminSettings.requiredField')),
    v.check((val) => /^\d+$/.test(val), t('adminSettings.invalidNumber')),
  );

  const schema = {
    name: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
    fee: nonNegInt,
    freeAbove: v.pipe(
      v.union([v.string(), v.number(), v.null(), v.undefined()]),
      v.transform((val) => (val == null ? '' : String(val).trim())),
      v.check((val) => val === '' || /^\d+$/.test(val), t('adminSettings.invalidNumber')),
    ),
    estimatedDays: v.pipe(
      nonNegInt,
      v.transform(Number),
      v.minValue(1, t('adminSettings.shippingEstimatedDaysRange')),
      v.maxValue(90, t('adminSettings.shippingEstimatedDaysRange')),
    ),
    cities: v.string(),
    codEnabled: v.boolean(),
    active: v.boolean(),
  };

  const form = useAppForm({
    defaultValues: {
      name: method?.name ?? '',
      fee: method ? String(method.fee) : '0',
      freeAbove: method?.freeAbove != null ? String(method.freeAbove) : '',
      estimatedDays: method ? String(method.estimatedDays) : '3',
      cities:
        method && !(method.cities.length === 1 && method.cities[0] === '*')
          ? method.cities.join(', ')
          : '',
      codEnabled: method?.codEnabled ?? true,
      active: method?.active ?? true,
    },

    onSubmit: async ({ value }) => {
      const freeAboveRaw = String(value.freeAbove ?? '').trim();
      const parsedCities = value.cities
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const payload = {
        name: value.name.trim(),
        fee: Number(value.fee),
        freeAbove: (freeAboveRaw ? Number(freeAboveRaw) : null) as unknown as number | undefined,
        estimatedDays: Number(value.estimatedDays),
        cities: parsedCities.length ? parsedCities : ['*'],
        codEnabled: value.codEnabled,
        active: value.active,
      };
      try {
        if (method) {
          await updateMutation.mutateAsync({
            params: { path: { id: method.id } },
            body: { ...payload, expectedVersion: method.version },
          });
        } else {
          await createMutation.mutateAsync({ body: payload });
        }
        toast.success(t('adminSettings.shippingSaved'));
        onClose();
      } catch (error) {
        toast.error(getErrorMessage(error, t('adminSettings.shippingSaveFailed')));
      }
    },
  });

  const pending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !pending) onClose();
      }}
      title={t(isEdit ? 'adminSettings.shippingEdit' : 'adminSettings.shippingCreate')}
    >
      <Form form={form} schema={schema} className="grid gap-4">
        <FormField name="name" label={t('adminSettings.shippingName')} required className="mb-0">
          <Input disabled={pending} />
        </FormField>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField name="fee" label={t('adminSettings.shippingFee')} required className="mb-0">
            <NumberInput min={0} disabled={pending} />
          </FormField>
          <FormField
            name="estimatedDays"
            label={t('adminSettings.shippingEstimatedDays')}
            required
            className="mb-0"
          >
            <NumberInput min={1} max={90} disabled={pending} />
          </FormField>
        </div>
        <FormField name="freeAbove" label={t('adminSettings.shippingFreeAbove')} className="mb-0">
          <NumberInput min={0} disabled={pending} placeholder="500000" />
        </FormField>
        <p className="text-ui-sm text-muted -mt-2">{t('adminSettings.shippingFreeAboveHint')}</p>
        <FormField name="cities" label={t('adminSettings.shippingCities')} className="mb-0">
          <Input disabled={pending} placeholder="Hà Nội, TP. Hồ Chí Minh" />
        </FormField>
        <p className="text-ui-sm text-muted -mt-2">{t('adminSettings.shippingCitiesHint')}</p>
        <div className="flex flex-wrap gap-6">
          <FormField name="codEnabled" label={t('adminSettings.shippingCod')} className="mb-0">
            {(field) => (
              <Switch
                checked={field.state.value}
                onCheckedChange={field.handleChange}
                disabled={pending}
              />
            )}
          </FormField>
          <FormField name="active" label={t('adminSettings.shippingActive')} className="mb-0">
            {(field) => (
              <Switch
                checked={field.state.value}
                onCheckedChange={field.handleChange}
                disabled={pending}
              />
            )}
          </FormField>
        </div>
        <FormActions>
          <Button type="button" variant="secondary" disabled={pending} onClick={onClose}>
            {t('adminSettings.cancel')}
          </Button>
          <FormSubmit form={form}>
            {(isSubmitting) => (
              <Button type="submit" loading={isSubmitting || pending}>
                {t('adminSettings.save')}
              </Button>
            )}
          </FormSubmit>
        </FormActions>
      </Form>
    </Dialog>
  );
}
