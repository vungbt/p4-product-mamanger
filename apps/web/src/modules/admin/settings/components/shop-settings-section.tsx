import {
  Alert,
  Button,
  Card,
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
import { type GetAdminSettingsShopResponse, getErrorMessage } from '@p4/api-sdk/shared';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { type AppLocale, SUPPORTED_LOCALES } from '@/i18n';

type ShopSettings = GetAdminSettingsShopResponse['data'];

const TIMEZONE_OPTIONS = (
  typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : ['UTC']
).map((tz) => ({ value: tz, label: tz }));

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

  return <ShopSettingsSectionForm shopData={shopData} />;
}
function ShopSettingsSectionForm({ shopData }: { shopData: ShopSettings }) {
  const { t } = useTranslation();
  const initialLocale: AppLocale = shopData.defaultLocale === 'en' ? 'en' : 'vi';
  const [baseVersion, setBaseVersion] = useState(shopData.version);
  const mutationShop = usePatchAdminSettingsShop();
  const toast = useToast();

  useEffect(() => {
    setBaseVersion(shopData.version);
  }, [shopData.version]);

  const schema = {
    name: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
    supportEmail: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
    supportPhone: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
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
      try {
        const res = await mutationShop.mutateAsync({
          body: {
            name: value.name.trim(),
            supportEmail: value.supportEmail.trim(),
            supportPhone: value.supportPhone.trim(),
            defaultLocale: value.defaultLocale,
            timezone: value.timezone,
            logoFileId: shopData.logoFileId ?? undefined,
            expectedVersion: baseVersion,
          },
        });
        setBaseVersion(res.data.version);
        toast.success(t('adminSettings.shopSaved'));
      } catch (error) {
        toast.error(getErrorMessage(error, t('adminSettings.shopSaveFailed')));
      }
    },
  });

  return (
    <Form form={form} schema={schema}>
      <FormLayout size="full">
        <FormSection
          variant="card"
          title={t('adminSettings.shopTitle')}
          description={`${t('adminSettings.currency')}: ${shopData.currency} · ${t('adminSettings.versionLabel', { version: baseVersion })}`}
        >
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
