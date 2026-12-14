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
import { useGetAdminCouponsId, usePostCoupons, usePutCouponsId } from '@p4/api-sdk/react';
import type { GetAdminCouponsIdResponse } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { applyPromotionFormError } from '@/modules/admin/promotions/utils';

type Coupon = GetAdminCouponsIdResponse['data'];

type Props = {
  coupon: Coupon | null;
  onClose: () => void;
};

export default function CouponDialog({ coupon, onClose }: Props) {
  const { t } = useTranslation();
  const isEdit = Boolean(coupon);

  const createMutation = usePostCoupons();
  const updateMutation = usePutCouponsId();
  const detailQuery = useGetAdminCouponsId(
    { params: { path: { id: coupon?.id ?? '' } } },
    { enabled: false },
  );

  const [submitError, setSubmitError] = useState<string>();
  const [hasConflict, setHasConflict] = useState(false);
  const [baseVersion, setBaseVersion] = useState(coupon?.version ?? 1);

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
    code: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminPromotions.requiredField'))),
    type: v.picklist(['fixed', 'percent']),
    value: nonNegInt,
    minOrderAmount: optNonNegInt,
    maxDiscount: optNonNegInt,
    usageLimit: optNonNegInt,
    perUserLimit: optNonNegInt,
    isActive: v.boolean(),
  };

  const form = useAppForm({
    defaultValues: {
      code: coupon?.code ?? '',
      type: (coupon?.type ?? 'percent') as 'fixed' | 'percent',
      value: coupon ? String(coupon.value) : '10',
      minOrderAmount: coupon ? String(coupon.minOrderAmount) : '0',
      maxDiscount: coupon?.maxDiscount != null ? String(coupon.maxDiscount) : '',
      usageLimit: coupon?.usageLimit != null ? String(coupon.usageLimit) : '',
      perUserLimit: coupon?.perUserLimit != null ? String(coupon.perUserLimit) : '',
      isActive: coupon?.isActive ?? true,
    },
    onSubmit: async ({ value }) => {
      setSubmitError(undefined);
      setHasConflict(false);
      clearErrors(form);

      const minOrderAmount = String(value.minOrderAmount ?? '').trim();
      const maxDiscount = String(value.maxDiscount ?? '').trim();
      const usageLimit = String(value.usageLimit ?? '').trim();
      const perUserLimit = String(value.perUserLimit ?? '').trim();

      const payload = {
        code: value.code.trim().toUpperCase(),
        type: value.type,
        value: Number(value.value),
        minOrderAmount: minOrderAmount ? Number(minOrderAmount) : undefined,
        maxDiscount: maxDiscount ? Number(maxDiscount) : undefined,
        usageLimit: usageLimit ? Number(usageLimit) : undefined,
        perUserLimit: perUserLimit ? Number(perUserLimit) : undefined,
        isActive: value.isActive,
      };

      try {
        if (coupon) {
          await updateMutation.mutateAsync({
            params: { path: { id: coupon.id } },
            body: {
              ...payload,
              expectedVersion: baseVersion,
            },
          });
        } else {
          await createMutation.mutateAsync({ body: payload });
        }
        toast.success(t('adminPromotions.couponSaved'));
        onClose();
      } catch (error) {
        applyPromotionFormError(
          form,
          error,
          t('adminPromotions.couponSaveFailed'),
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
    setBaseVersion(latest.version ?? 1);
    setHasConflict(false);
    setSubmitError(undefined);
    form.reset({
      code: latest.code,
      type: latest.type,
      value: String(latest.value),
      minOrderAmount: String(latest.minOrderAmount),
      maxDiscount: latest.maxDiscount != null ? String(latest.maxDiscount) : '',
      usageLimit: latest.usageLimit != null ? String(latest.usageLimit) : '',
      perUserLimit: latest.perUserLimit != null ? String(latest.perUserLimit) : '',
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
      title={t(isEdit ? 'adminPromotions.couponEdit' : 'adminPromotions.couponCreate')}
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

        <FormField name="code" label={t('adminPromotions.couponCode')} required>
          <Input disabled={pending} placeholder="SALE20" />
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
          <FormField name="usageLimit" label={t('adminPromotions.usageLimit')}>
            <Input type="number" min={0} disabled={pending} />
          </FormField>
          <FormField name="perUserLimit" label={t('adminPromotions.perUserLimit')}>
            <Input type="number" min={0} disabled={pending} />
          </FormField>
        </FormGrid>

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
