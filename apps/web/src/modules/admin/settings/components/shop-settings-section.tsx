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
  useToast,
} from '@itclabs/react-ui';
import { useGetAdminSettingsShop, usePatchAdminSettingsShop } from '@p4/api-sdk/react';
import type { GetAdminSettingsShopResponse } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { type AppLocale, SUPPORTED_LOCALES } from '@/i18n';
import { useSyncedVersion } from '@/modules/admin/settings/hooks/use-synced-version';
import ConflictAlert from './conflict-alert';
import SectionLoadError from './section-load-error';
import { applySettingsFormError } from './utils';

type ShopSettings = GetAdminSettingsShopResponse['data'];

const TIMEZONES = Array.from(
  new Set([
    'Asia/Ho_Chi_Minh',
    'UTC',
    ...(typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : []),
  ]),
);
const TIMEZONE_OPTIONS = TIMEZONES.map((tz) => ({ value: tz, label: tz }));

export default function ShopSettingsSection() {
  const { t } = useTranslation();
  const queryShop = useGetAdminSettingsShop();
  const shopData = queryShop.data?.data;

  if (queryShop.isPending) {
    return (
      <Card title={t('adminSettings.shopTitle')}>
        <Skeleton className="h-48 w-full" />
      </Card>
    );
  }

  if (queryShop.isError || !shopData) {
    return (
      <SectionLoadError
        title={t('adminSettings.shopTitle')}
        onRetry={() => void queryShop.refetch()}
      />
    );
  }

  return (
    <ShopSettingsSectionForm
      shopData={shopData}
      isFetching={queryShop.isFetching}
      onRefetch={queryShop.refetch}
    />
  );
}
function ShopSettingsSectionForm({
  shopData,
  isFetching,
  onRefetch,
}: {
  shopData: ShopSettings;
  isFetching: boolean;
  onRefetch: () => Promise<{ data?: GetAdminSettingsShopResponse }>;
}) {
  const { t } = useTranslation();
  const initialLocale: AppLocale = shopData.defaultLocale === 'en' ? 'en' : 'vi';
  const mutationShop = usePatchAdminSettingsShop();
  const toast = useToast();
  const [submitError, setSubmitError] = useState<string>();

  const serverValues = {
    name: shopData.name,
    supportEmail: shopData.supportEmail,
    supportPhone: shopData.supportPhone,
    defaultLocale: (shopData.defaultLocale === 'en' ? 'en' : 'vi') as AppLocale,
    timezone: shopData.timezone,
  };

  const schema = {
    name: v.pipe(
      v.string(),
      v.trim(),
      v.minLength(1, t('adminSettings.requiredField')),
      v.maxLength(120, t('adminSettings.nameLength')),
    ),
    supportEmail: v.pipe(
      v.string(),
      v.trim(),
      v.minLength(1, t('adminSettings.requiredField')),
      v.email(t('adminSettings.email')),
    ),
    supportPhone: v.pipe(
      v.string(),
      v.trim(),
      v.minLength(1, t('adminSettings.requiredField')),
      v.maxLength(30, t('adminSettings.phoneLength')),
    ),
    defaultLocale: v.picklist(SUPPORTED_LOCALES),
    timezone: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
  };

  const form = useAppForm({
    defaultValues: {
      name: shopData.name,
      supportEmail: shopData.supportEmail,
      supportPhone: shopData.supportPhone,
      defaultLocale: initialLocale,
      timezone: shopData.timezone,
    },
    onSubmit: async ({ value }) => {
      setSubmitError(undefined);
      clearErrors(form);
      try {
        const res = await mutationShop.mutateAsync({
          body: {
            name: value.name.trim(),
            supportEmail: value.supportEmail.trim(),
            supportPhone: value.supportPhone.trim(),
            defaultLocale: value.defaultLocale,
            timezone: value.timezone,
            expectedVersion: baseVersion,
          },
        });
        markSaved(res.data.version, {
          name: res.data.name,
          supportEmail: res.data.supportEmail,
          supportPhone: res.data.supportPhone,
          defaultLocale: (res.data.defaultLocale === 'en' ? 'en' : 'vi') as AppLocale,
          timezone: res.data.timezone,
        });
        toast.success(t('adminSettings.shopSaved'));
      } catch (error) {
        setHasConflict(error);
        applySettingsFormError(form, error, t('adminSettings.shopSaveFailed'), setSubmitError, () =>
          setHasConflict(error),
        );
      }
    },
  });

  const [baseVersion, hasConflict, markSaved, setHasConflict] = useSyncedVersion(
    shopData.version,
    serverValues,
    form,
  );

  const handleReloadLatest = async () => {
    const res = await onRefetch();
    const latest = res.data?.data;
    if (!latest) return;
    markSaved(latest.version, {
      name: latest.name,
      supportEmail: latest.supportEmail,
      supportPhone: latest.supportPhone,
      defaultLocale: (latest.defaultLocale === 'en' ? 'en' : 'vi') as AppLocale,
      timezone: latest.timezone,
    });
  };
  return (
    <Form form={form} schema={schema}>
      <FormLayout size="full">
        <FormSection
          variant="card"
          title={t('adminSettings.shopTitle')}
          description={`${t('adminSettings.currency')}: ${shopData.currency} · ${t('adminSettings.versionLabel', { version: baseVersion })}`}
        >
          {submitError && <Alert tone="danger">{submitError}</Alert>}
          {hasConflict && (
            <ConflictAlert loading={isFetching} onReload={() => void handleReloadLatest()} />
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
                  label: value === 'vi' ? t('adminSettings.vi') : t('adminSettings.en'),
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
