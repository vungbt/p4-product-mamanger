import {
  Alert,
  Button,
  Card,
  clearErrors,
  Form,
  FormActions,
  FormField,
  FormGrid,
  FormLayout,
  FormSection,
  FormSubmit,
  Input,
  Select,
  Skeleton,
  useAppForm,
} from '@itclabs/react-ui';
import { toast } from '@itclabs/react-ui/toast';
import { useGetAdminSettingsShop, usePatchAdminSettingsShop } from '@p4/api-sdk/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { type AppLocale, SUPPORTED_LOCALES } from '@/i18n';
import { applySettingsFormError } from '@/modules/admin/settings/utils';

const TIMEZONE_OPTIONS = (
  typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : ['UTC']
).map((tz) => ({ value: tz, label: tz }));

type ShopData = NonNullable<ReturnType<typeof useGetAdminSettingsShop>['data']>['data'];

export default function ShopSettingsSection() {
  const { t } = useTranslation();
  const queryShop = useGetAdminSettingsShop();
  const shop = queryShop.data?.data;

  if (queryShop.isPending) {
    return (
      <Card title={t('adminSettings.shopTitle')}>
        <Skeleton className="h-48 w-full" />
      </Card>
    );
  }

  if (queryShop.isError || !shop) {
    return (
      <Card title={t('adminSettings.shopTitle')}>
        <Alert
          tone="danger"
          action={
            <Button size="sm" variant="secondary" onClick={() => void queryShop.refetch()}>
              {t('adminSettings.retry')}
            </Button>
          }
        >
          {t('adminSettings.loadError')}
        </Alert>
      </Card>
    );
  }

  return (
    <ShopSettingsForm
      shop={shop}
      isFetching={queryShop.isFetching}
      onRefetch={() => queryShop.refetch()}
    />
  );
}

function ShopSettingsForm({
  shop,
  isFetching,
  onRefetch,
}: {
  shop: ShopData;
  isFetching: boolean;
  onRefetch: () => Promise<{ data?: { data: ShopData } }>;
}) {
  const { t } = useTranslation();
  const mutationShop = usePatchAdminSettingsShop();

  const initialLocale: AppLocale = shop.defaultLocale === 'en' ? 'en' : 'vi';
  const [submitError, setSubmitError] = useState<string>();
  const [baseVersion, setBaseVersion] = useState(shop.version);
  const [hasConflict, setHasConflict] = useState(false);

  const schema = {
    name: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
    supportEmail: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
    supportPhone: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
    defaultLocale: v.picklist(SUPPORTED_LOCALES),
    timezone: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
  };

  const form = useAppForm({
    defaultValues: {
      name: shop.name,
      supportEmail: shop.supportEmail,
      supportPhone: shop.supportPhone,
      defaultLocale: initialLocale,
      timezone: shop.timezone,
    },
    onSubmit: async ({ value }) => {
      setSubmitError(undefined);
      setHasConflict(false);
      clearErrors(form);
      try {
        const res = await mutationShop.mutateAsync({
          body: {
            name: value.name.trim(),
            supportEmail: value.supportEmail.trim(),
            supportPhone: value.supportPhone.trim(),
            defaultLocale: value.defaultLocale,
            timezone: value.timezone,
            logoFileId: shop.logoFileId ?? undefined,
            expectedVersion: baseVersion,
          },
        });
        setBaseVersion(res.data.version);
        form.reset({
          name: res.data.name,
          supportEmail: res.data.supportEmail,
          supportPhone: res.data.supportPhone,
          defaultLocale: res.data.defaultLocale === 'en' ? 'en' : 'vi',
          timezone: res.data.timezone,
        });
        toast.success(t('adminSettings.shopSaved'));
      } catch (error) {
        applySettingsFormError(form, error, t('adminSettings.shopSaveFailed'), setSubmitError, () =>
          setHasConflict(true),
        );
      }
    },
  });

  const handleReloadLatest = async () => {
    const res = await onRefetch();
    const latest = res.data?.data;
    if (!latest) return;
    form.reset({
      name: latest.name,
      supportEmail: latest.supportEmail,
      supportPhone: latest.supportPhone,
      defaultLocale: latest.defaultLocale === 'en' ? 'en' : 'vi',
      timezone: latest.timezone,
    });
    setBaseVersion(latest.version);
    setHasConflict(false);
    setSubmitError(undefined);
  };

  return (
    <Form form={form} schema={schema}>
      <FormLayout size="full">
        <FormSection
          variant="card"
          title={t('adminSettings.shopTitle')}
          description={`${t('adminSettings.currency')}: ${shop.currency} · ${t('adminSettings.versionLabel', { version: baseVersion })}`}
        >
          {submitError && <Alert tone="danger">{submitError}</Alert>}
          {hasConflict && (
            <Alert
              tone="warning"
              action={
                <Button
                  size="sm"
                  variant="secondary"
                  loading={isFetching}
                  onClick={() => void handleReloadLatest()}
                >
                  {t('adminSettings.reloadLatest')}
                </Button>
              }
            >
              {t('adminSettings.conflictWarning')}
            </Alert>
          )}

          <FormGrid columns={2}>
            <FormField name="name" label={t('adminSettings.shopName')} required>
              <Input />
            </FormField>
            <FormField name="supportEmail" label={t('adminSettings.supportEmail')} required>
              <Input type="email" />
            </FormField>
            <FormField name="supportPhone" label={t('adminSettings.supportPhone')} required>
              <Input />
            </FormField>
            <FormField name="defaultLocale" label={t('adminSettings.defaultLocale')} required>
              <Select
                searchable={false}
                clearable={false}
                options={SUPPORTED_LOCALES.map((value) => ({
                  value,
                  label: value === 'vi' ? 'Tiếng Việt (vi)' : 'English (en)',
                }))}
              />
            </FormField>
            <FormField name="timezone" label={t('adminSettings.timezone')} required>
              <Select clearable={false} options={TIMEZONE_OPTIONS} />
            </FormField>
          </FormGrid>

          <FormActions>
            <FormSubmit form={form}>
              {(isSubmitting) => (
                <Button type="submit" loading={isSubmitting}>
                  {t('adminSettings.shopSave')}
                </Button>
              )}
            </FormSubmit>
          </FormActions>
        </FormSection>
      </FormLayout>
    </Form>
  );
}
