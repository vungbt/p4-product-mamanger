import {
  Alert,
  Button,
  clearErrors,
  Dialog,
  Form,
  FormActions,
  FormField,
  FormGrid,
  Input,
  Select,
  Switch,
  useAppForm,
} from '@itclabs/react-ui';
import { toast } from '@itclabs/react-ui/toast';
import {
  useGetAdminPromotionsId,
  usePatchAdminPromotionsId,
  usePostAdminPromotions,
} from '@p4/api-sdk/react';
import type { GetAdminPromotionsResponse } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { applyPromotionFormError } from '@/modules/admin/promotions/utils';

type Promotion = GetAdminPromotionsResponse['data'][number];

type Props = {
  promotion: Promotion | null;
  onClose: () => void;
};

export default function PromotionDialog({ promotion, onClose }: Props) {
  const { t } = useTranslation();
  const isEdit = Boolean(promotion);

  const createMutation = usePostAdminPromotions();
  const updateMutation = usePatchAdminPromotionsId();
  const detailQuery = useGetAdminPromotionsId(
    { params: { path: { id: promotion?.id ?? '' } } },
    { enabled: false },
  );

  const [submitError, setSubmitError] = useState<string>();
  const [hasConflict, setHasConflict] = useState(false);
  const [baseVersion, setBaseVersion] = useState(promotion?.version ?? 1);

  const nonNegInt = v.pipe(
    v.union([v.string(), v.number()]),
    v.transform((val) => String(val).trim()),
    v.minLength(1, t('adminPromotions.requiredField')),
    v.check((val) => /^\d+$/.test(val), t('adminPromotions.invalidNumber')),
  );

  const optNonNegInt = v.pipe(
    v.union([v.string(), v.number()]),
    v.transform((val) => String(val).trim()),
    v.check((val) => val === '' || /^\d+$/.test(val), t('adminPromotions.invalidNumber')),
  );

  const schema = {
    name: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminPromotions.requiredField'))),
    type: v.picklist(['fixed', 'percent']),
    value: nonNegInt,
    minOrderAmount: optNonNegInt,
    maxDiscount: optNonNegInt,
    priority: optNonNegInt,
    isActive: v.boolean(),
  };

  const form = useAppForm({
    defaultValues: {
      name: promotion?.name ?? '',
      type: (promotion?.type ?? 'percent') as 'fixed' | 'percent',
      value: promotion ? String(promotion.value) : '10',
      minOrderAmount: promotion ? String(promotion.minOrderAmount) : '0',
      maxDiscount: promotion?.maxDiscount != null ? String(promotion.maxDiscount) : '',
      priority: promotion ? String(promotion.priority) : '0',
      isActive: promotion?.isActive ?? true,
    },
    onSubmit: async ({ value }) => {
      setSubmitError(undefined);
      setHasConflict(false);
      clearErrors(form);

      const minOrderAmount = String(value.minOrderAmount ?? '').trim();
      const maxDiscount = String(value.maxDiscount ?? '').trim();
      const priority = String(value.priority ?? '').trim();

      const payload = {
        name: value.name.trim(),
        type: value.type,
        value: Number(value.value),
        minOrderAmount: minOrderAmount ? Number(minOrderAmount) : undefined,
        maxDiscount: maxDiscount ? Number(maxDiscount) : undefined,
        priority: priority ? Number(priority) : undefined,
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
        applyPromotionFormError(form, error, t('adminPromotions.saveFailed'), setSubmitError, () =>
          setHasConflict(true),
        );
      }
    },
  });

  const handleReloadLatest = async () => {
    const res = await detailQuery.refetch();
    const latest = res.data?.data;
    if (!latest) return;
    setBaseVersion(latest.version);
    setHasConflict(false);
    setSubmitError(undefined);
    form.reset({
      name: latest.name,
      type: latest.type,
      value: String(latest.value),
      minOrderAmount: String(latest.minOrderAmount),
      maxDiscount: latest.maxDiscount != null ? String(latest.maxDiscount) : '',
      priority: String(latest.priority),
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
                {t('adminPromotions.reloadLatest')}
              </Button>
            }
          >
            {t('adminPromotions.conflictWarning')}
          </Alert>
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
            <Input type="number" min={0} disabled={pending} />
          </FormField>
          <FormField name="minOrderAmount" label={t('adminPromotions.minOrderAmount')}>
            <Input type="number" min={0} disabled={pending} />
          </FormField>
          <FormField name="maxDiscount" label={t('adminPromotions.maxDiscount')}>
            <Input type="number" min={0} disabled={pending} />
          </FormField>
          <FormField name="priority" label={t('adminPromotions.priority')}>
            <Input type="number" min={0} disabled={pending} />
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
