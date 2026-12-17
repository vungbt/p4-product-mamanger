import {
  Alert,
  Button,
  Dialog,
  Form,
  FormActions,
  FormField,
  FormSubmit,
  Input,
  NumberInput,
  Skeleton,
  Switch,
  useAppForm,
  useToast,
} from '@itclabs/react-ui';
import {
  useGetAdminShippingMethodsId,
  usePatchAdminShippingMethodsId,
  usePostAdminShippingMethods,
} from '@p4/api-sdk/react';
import { type GetAdminShippingMethodsResponse, getErrorMessage } from '@p4/api-sdk/shared';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { useSyncedVersion } from '@/modules/admin/settings/hooks/use-synced-version';
import ConflictAlert from './conflict-alert';
import { intField, isNationwide, parseCities } from './utils';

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
  const shippingMethodQuery = useGetAdminShippingMethodsId(
    { params: { path: { id: method?.id ?? '' } } },
    { enabled: isEdit },
  );

  const source = shippingMethodQuery.data?.data ?? method;
  const serverValues = {
    name: source?.name ?? '',
    fee: source?.fee ?? 0,
    freeAbove: source?.freeAbove ?? (null as number | null),
    estimatedDays: source?.estimatedDays ?? 3,
    cities: source && !isNationwide(source.cities) ? source.cities.join(', ') : '',
    codEnabled: source?.codEnabled ?? true,
    active: source?.active ?? true,
  };

  const schema = {
    name: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
    fee: intField(t),
    freeAbove: intField(t, { optional: true }),
    estimatedDays: intField(t, { min: 1, max: 90 }),
    cities: v.string(),
    codEnabled: v.boolean(),
    active: v.boolean(),
  };

  const form = useAppForm({
    defaultValues: serverValues,

    onSubmit: async ({ value }) => {
      const freeAboveRaw = value.freeAbove == null ? '' : String(value.freeAbove).trim();
      const payload = {
        name: value.name.trim(),
        fee: Number(value.fee),
        freeAbove: (freeAboveRaw ? Number(freeAboveRaw) : null) as unknown as number | undefined,
        estimatedDays: Number(value.estimatedDays),
        cities: parseCities(value.cities),
        codEnabled: value.codEnabled,
        active: value.active,
      };
      try {
        if (method) {
          await updateMutation.mutateAsync({
            params: { path: { id: method.id } },
            body: { ...payload, expectedVersion: baseVersion },
          });
        } else {
          await createMutation.mutateAsync({ body: payload });
        }
        toast.success(t('adminSettings.shippingSaved'));
        onClose();
      } catch (error) {
        checkConflict(error);
        toast.error(getErrorMessage(error, t('adminSettings.shippingSaveFailed')));
      }
    },
  });

  const [baseVersion, hasConflict, markSaved, checkConflict] = useSyncedVersion(
    source?.version ?? 1,
    serverValues,
    form,
  );

  if (isEdit && shippingMethodQuery.isPending) {
    return (
      <Dialog
        open
        onOpenChange={(open) => !open && onClose()}
        title={t('adminSettings.shippingEdit')}
      >
        <Skeleton className="h-64 w-full" />
      </Dialog>
    );
  }

  if (isEdit && (shippingMethodQuery.isError || !shippingMethodQuery.data?.data)) {
    return (
      <Dialog
        open
        onOpenChange={(open) => !open && onClose()}
        title={t('adminSettings.shippingEdit')}
      >
        <Alert
          tone="danger"
          action={
            <Button
              size="sm"
              variant="secondary"
              onClick={() => void shippingMethodQuery.refetch()}
            >
              {t('adminSettings.retry')}
            </Button>
          }
        >
          {t('adminSettings.loadError')}
        </Alert>
      </Dialog>
    );
  }

  const handleReloadLatest = async () => {
    const res = await shippingMethodQuery.refetch();
    const latest = res.data?.data;
    if (!latest) return;
    markSaved(latest.version, {
      name: latest.name,
      fee: latest.fee,
      freeAbove: latest.freeAbove ?? null,
      estimatedDays: latest.estimatedDays,
      cities: isNationwide(latest.cities) ? '' : latest.cities.join(', '),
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
        {hasConflict && (
          <ConflictAlert
            loading={shippingMethodQuery.isFetching}
            onReload={() => void handleReloadLatest()}
          />
        )}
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
