import {
  Alert,
  Button,
  Card,
  clearErrors,
  Form,
  FormField,
  FormSubmit,
  Input,
  Select,
  Skeleton,
  useAppForm,
} from '@itclabs/react-ui';
import { toast } from '@itclabs/react-ui/toast';
import { useGetAdminSettingsShop, usePatchAdminSettingsShop } from '@p4/api-sdk/react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { applySettingsFormError } from '@/modules/admin/settings/utils';

const TIMEZONE_OPTIONS = (
  typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : ['UTC']
).map((tz) => ({ value: tz, label: tz }));

export default function ShopSettingSection() {
  const { t } = useTranslation();
  const queryShop = useGetAdminSettingsShop();
  const mutationShop = usePatchAdminSettingsShop();
  const shop = queryShop.data?.data;

  const [submitError, setSubmitError] = useState<string>();
  const [hasConflict, setHasConflict] = useState(false);
  const hydratedRef = useRef(false);

  const schema = {
    name: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
    supportEmail: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
    supportPhone: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
    defaultLocale: v.picklist(['vi', 'en']),
    timezone: v.pipe(v.string(), v.trim(), v.minLength(1, t('adminSettings.requiredField'))),
  };

  const form = useAppForm({
    defaultValues: {
      name: '',
      supportEmail: '',
      supportPhone: '',
      defaultLocale: 'vi' as 'vi' | 'en',
      timezone: 'Asia/Ho_Chi_Minh',
    },
    onSubmit: async ({ value }) => {
      if (!shop) return;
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
            expectedVersion: shop.version,
          },
        });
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

  useEffect(() => {
    if (!shop || hydratedRef.current) return;
    hydratedRef.current = true;
    form.reset({
      name: shop.name,
      supportEmail: shop.supportEmail,
      supportPhone: shop.supportPhone,
      defaultLocale: shop.defaultLocale === 'en' ? 'en' : 'vi',
      timezone: shop.timezone,
    });
  }, [shop, form]);

  const handleReloadLatest = async () => {
    hydratedRef.current = false;
    setHasConflict(false);
    setSubmitError(undefined);
    await queryShop.refetch();
  };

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
        <Alert tone="danger">
          <div className="flex items-center justify-between gap-4">
            <span>{t('adminSettings.loadError')}</span>
            <Button size="sm" variant="secondary" onClick={() => void queryShop.refetch()}>
              {t('adminSettings.retry')}
            </Button>
          </div>
        </Alert>
      </Card>
    );
  }

  return (
    <Card
      title={t('adminSettings.shopTitle')}
      description={`${t('adminSettings.currency')}:${shop.currency}.${t('adminSettings.versionLabel', { version: shop.version })}`}
    >
      <Form form={form} schema={schema} className="grid gap-4 md:grid-cols-2">
        {submitError && (
          <div className="md:col-span-2">
            <Alert tone="danger">{submitError}</Alert>
          </div>
        )}
        {hasConflict && (
          <div className="md:col-span-2">
            <Alert tone="warning">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>{t('adminSettings.conflictWarning')}</span>
                <Button size="sm" variant="secondary" onClick={() => void handleReloadLatest()}>
                  {t('adminSettings.reloadLatest')}
                </Button>
              </div>
            </Alert>
          </div>
        )}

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
            options={[
              { value: 'vi', label: 'Tiếng Việt (vi)' },
              { value: 'en', label: 'English (en)' },
            ]}
          />
        </FormField>
        <FormField
          name="timezone"
          label={t('adminSettings.timezone')}
          required
          className="md:col-span-2"
        >
          <Select options={TIMEZONE_OPTIONS} />
        </FormField>
        <div className="flex justify-end md:col-span-2">
          <FormSubmit form={form}>
            {(isSubmitting) => (
              <Button type="submit" loading={isSubmitting}>
                {t('adminSettings.shopSave')}
              </Button>
            )}
          </FormSubmit>
        </div>
      </Form>
    </Card>
  );
}
