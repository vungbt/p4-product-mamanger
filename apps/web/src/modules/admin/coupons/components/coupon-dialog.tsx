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
import { useGetAdminCouponsId, usePostCoupons, usePutCouponsId } from '@p4/api-sdk/react';
import { ApiSdkError, type GetAdminCouponsIdResponse, getErrorMessage } from '@p4/api-sdk/shared';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import {
  DateTimeCard,
  toDateTimeLocal,
  toIsoOrNull,
} from '@/modules/admin/promotions/components/date-time';
import ConflictAlert from '@/modules/admin/settings/components/conflict-alert';

type Coupon = GetAdminCouponsIdResponse['data'];

type Props = {
  coupon: Coupon | null;
  onClose: () => void;
};

export default function CouponDialog({ coupon, onClose }: Props) {
  const { t } = useTranslation();
  const isEdit = Boolean(coupon);
  const toast = useToast();

  const createMutation = usePostCoupons();
  const updateMutation = usePutCouponsId();
  const detailQuery = useGetAdminCouponsId(
    { params: { path: { id: coupon?.id ?? '' } } },
    { enabled: isEdit },
  );

  const [hasConflict, setHasConflict] = useState(false);
  const [baseVersion, setBaseVersion] = useState(coupon?.version ?? 1);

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
    code: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminPromotions.requiredField'))),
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
    usageLimit: nonNegInt(),
    perUserLimit: nonNegInt(),
    isActive: v.boolean(),
  };

  const form = useAppForm({
    defaultValues: {
      code: coupon?.code ?? '',
      type: (coupon?.type ?? 'percent') as 'fixed' | 'percent',
      value: coupon?.value ?? 10,
      minOrderAmount: coupon?.minOrderAmount,
      maxDiscount: coupon?.maxDiscount,
      usageLimit: coupon?.usageLimit,
      perUserLimit: coupon?.perUserLimit,
      isActive: coupon?.isActive ?? true,
      startsAt: toDateTimeLocal(coupon?.startsAt),
      endsAt: toDateTimeLocal(coupon?.endsAt),
    },
    onSubmit: async ({ value }) => {
      const payload = {
        code: value.code.trim().toUpperCase(),
        type: value.type,
        value: value.value,
        minOrderAmount: value.minOrderAmount ?? 0,
        maxDiscount: value.maxDiscount ?? null,
        usageLimit: value.usageLimit,
        perUserLimit: value.perUserLimit,
        isActive: value.isActive,
        startsAt: toIsoOrNull(value.startsAt),
        endsAt: toIsoOrNull(value.endsAt),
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
        if (error instanceof ApiSdkError && error.status === 409) {
          setHasConflict(true);
        }
        toast.error(getErrorMessage(error, t('adminPromotions.couponSaveFailed')));
      }
    },
  });

  const detail = detailQuery.data?.data;
  useEffect(() => {
    if (!detail || form.state.isDirty) return;
    setBaseVersion(detail.version ?? 1);
    setHasConflict(false);
    form.reset({
      code: detail.code,
      type: detail.type,
      value: detail.value,
      minOrderAmount: detail.minOrderAmount,
      maxDiscount: detail.maxDiscount ?? null,
      usageLimit: detail.usageLimit,
      perUserLimit: detail.perUserLimit,
      isActive: detail.isActive,
      startsAt: toDateTimeLocal(detail.startsAt),
      endsAt: toDateTimeLocal(detail.endsAt),
    });
  }, [detail, form]);

  const handleReloadLatest = async () => {
    const res = await detailQuery.refetch();
    const latest = res.data?.data;
    if (!latest) return;
    setBaseVersion(latest.version ?? 1);
    setHasConflict(false);
    form.reset({
      code: latest.code,
      type: latest.type,
      value: latest.value,
      minOrderAmount: latest.minOrderAmount,
      maxDiscount: latest.maxDiscount ?? (null as number | null),
      usageLimit: latest.usageLimit,
      perUserLimit: latest.perUserLimit,
      isActive: latest.isActive,
      startsAt: toDateTimeLocal(latest.startsAt),
      endsAt: toDateTimeLocal(latest.endsAt),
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
        {hasConflict && (
          <ConflictAlert
            loading={detailQuery.isFetching}
            onReload={() => void handleReloadLatest()}
          />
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
            <NumberInput min={0} disabled={pending} />
          </FormField>
          <FormField name="minOrderAmount" label={t('adminPromotions.minOrderAmount')}>
            <NumberInput min={0} disabled={pending} />
          </FormField>
          <FormField name="maxDiscount" label={t('adminPromotions.maxDiscount')}>
            <NumberInput min={0} disabled={pending} />
          </FormField>
          <FormField name="usageLimit" label={t('adminPromotions.usageLimit')}>
            <NumberInput min={0} disabled={pending} />
          </FormField>
          <FormField name="perUserLimit" label={t('adminPromotions.perUserLimit')}>
            <NumberInput min={0} disabled={pending} />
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
