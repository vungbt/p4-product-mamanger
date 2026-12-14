import {
  Alert,
  Button,
  clearErrors,
  Dialog,
  Form,
  FormActions,
  FormField,
  Input,
  Switch,
  useAppForm,
} from '@itclabs/react-ui';
import { toast } from '@itclabs/react-ui/toast';
import {
  useGetAdminShippingMethodsId,
  usePatchAdminShippingMethodsId,
  usePostAdminShippingMethods,
} from '@p4/api-sdk/react';
import type { GetAdminShippingMethodsResponse } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { applySettingsFormError, parseCities } from '@/modules/admin/settings/utils';

type ShippingMethod = GetAdminShippingMethodsResponse['data'][number];

type Props = {
  method: ShippingMethod | null;
  onClose: () => void;
};

export default function ShippingMethodDialog({ method, onClose }: Props) {
  const { t } = useTranslation();
  const isEdit = Boolean(method);

  const createMutation = usePostAdminShippingMethods();
  const updateMutation = usePatchAdminShippingMethodsId();
  const detailQuery = useGetAdminShippingMethodsId(
    { params: { path: { id: method?.id ?? '' } } },
    { enabled: false },
  );

  const [submitError, setSubmitError] = useState<string>();
  const [hasConflict, setHasConflict] = useState(false);
  const [currentVersion, setCurrentVersion] = useState(method?.version ?? 1);

  const nonNegInt = v.pipe(
    v.string(),
    v.trim(),
    v.minLength(1, t('adminSettings.requiredField')),
    v.check((val) => /^\d+$/.test(val), t('adminSettings.invalidNumber')),
  );

  const schema = {
    name: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
    fee: nonNegInt,
    freeAbove: v.pipe(
      v.string(),
      v.trim(),
      v.check((val) => val === '' || /^\d+$/.test(val), t('adminSettings.invalidNumber')),
    ),
    estimatedDays: nonNegInt,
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
      cities: method?.cities.join(', ') ?? '',
      codEnabled: method?.codEnabled ?? true,
      active: method?.active ?? true,
    },
    onSubmit: async ({ value }) => {
      setSubmitError(undefined);
      setHasConflict(false);
      clearErrors(form);
      const payload = {
        name: value.name.trim(),
        fee: Number(value.fee),
        freeAbove: value.freeAbove.trim() ? Number(value.freeAbove) : undefined,
        estimatedDays: Number(value.estimatedDays),
        cities: parseCities(value.cities),
        codEnabled: value.codEnabled,
        active: value.active,
      };
      try {
        if (method) {
          await updateMutation.mutateAsync({
            params: { path: { id: method.id } },
            body: { ...payload, expectedVersion: currentVersion },
          });
        } else {
          await createMutation.mutateAsync({ body: payload });
        }
        toast.success(t('adminSettings.shippingSaved'));
        onClose();
      } catch (error) {
        applySettingsFormError(
          form,
          error,
          t('adminSettings.shippingSaveFailed'),
          setSubmitError,
          () => setHasConflict(true),
        );
      }
    },
  });

  const handleReloadLatest = async () => {
    const res = await detailQuery.refetch();
    const latest = res.data?.data;
    if (!latest) return;
    setCurrentVersion(latest.version);
    setHasConflict(false);
    setSubmitError(undefined);
    form.reset({
      name: latest.name,
      fee: String(latest.fee),
      freeAbove: latest.freeAbove != null ? String(latest.freeAbove) : '',
      estimatedDays: String(latest.estimatedDays),
      cities: latest.cities.join(', '),
      codEnabled: latest.codEnabled,
      active: latest.active,
    });
  };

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
        {submitError && <Alert tone="danger">{submitError}</Alert>}
        {hasConflict && (
          <Alert
            tone="warning"
            action={
              <Button
                size="sm"
                variant="secondary"
                loading={detailQuery.isFetching}
                onClick={() => void handleReloadLatest()}
              >
                {t('adminSettings.reloadLatest')}
              </Button>
            }
          >
            {t('adminSettings.conflictWarning')}
          </Alert>
        )}
        <FormField name="name" label={t('adminSettings.shippingName')} required className="mb-0">
          <Input disabled={pending} />
        </FormField>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField name="fee" label={t('adminSettings.shippingFee')} required className="mb-0">
            <Input type="number" min={0} disabled={pending} />
          </FormField>
          <FormField
            name="estimatedDays"
            label={t('adminSettings.shippingEstimatedDays')}
            required
            className="mb-0"
          >
            <Input type="number" min={0} disabled={pending} />
          </FormField>
        </div>
        <FormField name="freeAbove" label={t('adminSettings.shippingFreeAbove')} className="mb-0">
          <Input type="number" min={0} disabled={pending} placeholder="500000" />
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
          <Button type="submit" loading={pending}>
            {t('adminSettings.save')}
          </Button>
        </FormActions>
      </Form>
    </Dialog>
  );
}
