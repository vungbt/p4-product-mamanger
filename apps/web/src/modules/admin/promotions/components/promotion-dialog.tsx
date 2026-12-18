import {
  Button,
  Dialog,
  Form,
  FormActions,
  FormField,
  FormGrid,
  Input,
  NumberInput,
  Select,
  Switch,
  useAppForm,
  useToast,
} from '@itclabs/react-ui';
import {
  useGetAdminPromotionsId,
  usePatchAdminPromotionsId,
  usePostAdminPromotions,
} from '@p4/api-sdk/react';
import { ApiSdkError, type GetAdminPromotionsResponse, getErrorMessage } from '@p4/api-sdk/shared';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import {
  DateTimeCard,
  toDateTimeLocal,
  toIsoOrNull,
} from '@/modules/admin/promotions/components/date-time';
import ConflictAlert from '@/modules/admin/settings/components/conflict-alert';

type Promotion = GetAdminPromotionsResponse['data'][number];

type Props = {
  promotion: Promotion | null;
  onClose: () => void;
};

export default function PromotionDialog({ promotion, onClose }: Props) {
  const { t } = useTranslation();
  const isEdit = Boolean(promotion);
  const toast = useToast();

  const createMutation = usePostAdminPromotions();
  const updateMutation = usePatchAdminPromotionsId();
  const detailQuery = useGetAdminPromotionsId(
    { params: { path: { id: promotion?.id ?? '' } } },
    { enabled: isEdit },
  );

  const [hasConflict, setHasConflict] = useState(false);
  const [baseVersion, setBaseVersion] = useState(promotion?.version ?? 1);

  const nonNegInt = (required = true) =>
    v.pipe(
      v.union([v.number(), v.null(), v.undefined()]),
      v.check((val) => !required || val != null, t('adminPromotions.requiredField')),
      v.check(
        (val) => val == null || (Number.isInteger(val) && val >= 0),
        t('adminPromotions.invalidNumber'),
      ),
    );

  const schema = {
    name: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminPromotions.requiredField'))),
    type: v.picklist(['fixed', 'percent']),
    value: v.pipe(
      nonNegInt(),
      v.check(
        (val) =>
          form.getFieldValue('type') !== 'percent' || (Number(val) >= 1 && Number(val) <= 100),
        t('adminPromotions.percentRange'),
      ),
    ),
    startsAt: v.string(),
    endsAt: v.pipe(
      v.string(),
      v.check((val) => {
        const start = form.getFieldValue('startsAt');
        return !val || !start || new Date(val) > new Date(start);
      }, t('adminPromotions.invalidDateRange')),
    ),
    minOrderAmount: nonNegInt(),
    maxDiscount: nonNegInt(false),
    priority: nonNegInt(),
    isActive: v.boolean(),
  };

  const form = useAppForm({
    defaultValues: {
      name: promotion?.name ?? '',
      type: (promotion?.type ?? 'percent') as 'fixed' | 'percent',
      value: promotion?.value ?? 10,
      startsAt: toDateTimeLocal(promotion?.startsAt),
      endsAt: toDateTimeLocal(promotion?.endsAt),
      minOrderAmount: promotion?.minOrderAmount,
      maxDiscount: promotion?.maxDiscount ?? (null as number | null),
      priority: promotion?.priority ?? 0,
      isActive: promotion?.isActive ?? true,
    },
    onSubmit: async ({ value }) => {
      setHasConflict(false);
      const payload = {
        name: value.name.trim(),
        type: value.type,
        value: value.value,
        startsAt: toIsoOrNull(value.startsAt),
        endsAt: toIsoOrNull(value.endsAt),
        minOrderAmount: value.minOrderAmount ?? 0,
        maxDiscount: value.maxDiscount ?? null,
        priority: value.priority ?? 0,
        isActive: value.isActive,
      };

      try {
        if (promotion) {
          await updateMutation.mutateAsync({
            params: { path: { id: promotion.id } },
            body: { ...payload, expectedVersion: baseVersion },
          });
        } else {
          await createMutation.mutateAsync({ body: payload });
        }
        toast.success(t('adminPromotions.saved'));
        onClose();
      } catch (error) {
        if (error instanceof ApiSdkError && error.status === 409) {
          setHasConflict(true);
        }
        toast.error(getErrorMessage(error, t('adminPromotions.saveFailed')));
      }
    },
  });

  const detail = detailQuery.data?.data;
  useEffect(() => {
    if (!detail || form.state.isDirty) return;
    setBaseVersion(detail.version);
    setHasConflict(false);
    form.reset({
      name: detail.name,
      type: detail.type,
      value: detail.value,
      startsAt: toDateTimeLocal(detail.startsAt),
      endsAt: toDateTimeLocal(detail.endsAt),
      minOrderAmount: detail.minOrderAmount,
      maxDiscount: detail.maxDiscount ?? null,
      priority: detail.priority,
      isActive: detail.isActive,
    });
  }, [detail, form]);

  const handleReloadLatest = async () => {
    const res = await detailQuery.refetch();
    const latest = res.data?.data;
    if (!latest) return;
    setBaseVersion(latest.version);
    setHasConflict(false);
    form.reset({
      name: latest.name,
      type: latest.type,
      value: latest.value,
      startsAt: toDateTimeLocal(latest.startsAt),
      endsAt: toDateTimeLocal(latest.endsAt),
      minOrderAmount: latest.minOrderAmount,
      maxDiscount: latest.maxDiscount,
      priority: latest.priority,
      isActive: latest.isActive,
    });
  };

  const pending = createMutation.isPending || updateMutation.isPending;

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !pending) onClose();
      }}
      title={t(isEdit ? 'adminPromotions.edit' : 'adminPromotions.create')}
    >
      <Form form={form} schema={schema} className="grid gap-4">
        {hasConflict && (
          <ConflictAlert
            loading={detailQuery.isFetching}
            onReload={() => void handleReloadLatest()}
          />
        )}

        <FormField name="name" label={t('adminPromotions.name')} required>
          <Input disabled={pending} />
        </FormField>

        <FormGrid columns={2}>
          <FormField name="type" label={t('adminPromotions.type')} required>
            <Select
              searchable={false}
              clearable={false}
              disabled={pending}
              options={[
                { value: 'percent', label: t('adminPromotions.typePercent') },
                { value: 'fixed', label: t('adminPromotions.typeFixed') },
              ]}
            />
          </FormField>
          <FormField name="value" label={t('adminPromotions.value')} required>
            <NumberInput min={0} disabled={pending} />
          </FormField>
          <FormField name="minOrderAmount" label={t('adminPromotions.minOrderAmount')}>
            <NumberInput min={0} disabled={pending} />
          </FormField>
          <FormField name="maxDiscount" label={t('adminPromotions.maxDiscount')}>
            <NumberInput min={0} disabled={pending} />
          </FormField>
          <FormField name="priority" label={t('adminPromotions.priority')}>
            <NumberInput min={0} disabled={pending} />
          </FormField>
          <FormField name="isActive" label={t('adminPromotions.isActive')}>
            {(field) => (
              <div className="h-control-md flex items-center">
                <Switch
                  checked={field.state.value}
                  onCheckedChange={field.handleChange}
                  disabled={pending}
                />
              </div>
            )}
          </FormField>
        </FormGrid>
        <DateTimeCard disabled={pending} />
        <FormActions>
          <Button type="button" variant="secondary" disabled={pending} onClick={onClose}>
            {t('adminPromotions.cancel')}
          </Button>
          <Button type="submit" loading={pending}>
            {t('adminPromotions.save')}
          </Button>
        </FormActions>
      </Form>
    </Dialog>
  );
}
