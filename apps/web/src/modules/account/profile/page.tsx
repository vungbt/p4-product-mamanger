import {
  Alert,
  Avatar,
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
  InputPassword,
  Select,
  Skeleton,
  setErrors,
  UploadField,
  type UploadGalleryItem,
  useAppForm,
} from '@itclabs/react-ui';
import { toast } from '@itclabs/react-ui/toast';
import { refreshAuthSession } from '@p4/api-client';
import {
  useGetMePreferences,
  useGetMeProfile,
  usePatchMePreferences,
  usePatchMeProfile,
  usePostMeEmailChangeRequests,
  useTicketUpload,
} from '@p4/api-sdk/react';
import { ApiSdkError, getErrorMessage } from '@p4/api-sdk/shared';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import * as v from 'valibot';
import { ROUTES } from '@/constants/constants';
import { type AppLocale, SUPPORTED_LOCALES, setAppLocale } from '@/i18n';

const AVATAR_ACCEPT = 'image/png, image/jpg, image/jpeg, image/webp';

const TIMEZONE_OPTIONS = (
  typeof Intl.supportedValuesOf === 'function' ? Intl.supportedValuesOf('timeZone') : ['UTC']
).map((tz) => ({ value: tz, label: tz }));

function applyFormError(
  form: Parameters<typeof setErrors>[0],
  error: unknown,
  fallback: string,
  setSubmitError: (message?: string) => void,
  onConflict?: () => void,
) {
  const unmatched =
    error instanceof ApiSdkError ? setErrors(form, error.fieldErrors).unmatched : [];

  if (error instanceof ApiSdkError && error.status === 409) {
    onConflict?.();
  }

  if (
    !(error instanceof ApiSdkError) ||
    !Object.keys(error.fieldErrors).length ||
    unmatched.length
  ) {
    setSubmitError(getErrorMessage(error, fallback));
  }
}

function ProfileSection() {
  const { t } = useTranslation();
  const profileQuery = useGetMeProfile();
  const profile = profileQuery.data?.data;

  if (profileQuery.isPending) {
    return (
      <Card title={t('account.profileSection')}>
        <Skeleton className="h-36 w-full rounded-control" />
      </Card>
    );
  }

  if (profileQuery.isError || !profile) {
    return (
      <Card title={t('account.profileSection')}>
        <Alert
          tone="danger"
          action={
            <Button size="sm" variant="secondary" onClick={() => void profileQuery.refetch()}>
              {t('common.retry')}
            </Button>
          }
        >
          {getErrorMessage(profileQuery.error, t('account.profileLoadFailed'))}
        </Alert>
      </Card>
    );
  }

  return (
    <ProfileForm
      profile={profile}
      isFetching={profileQuery.isFetching}
      onRefetch={() => profileQuery.refetch()}
    />
  );
}

type ProfileData = NonNullable<ReturnType<typeof useGetMeProfile>['data']>['data'];

function ProfileForm({
  profile,
  isFetching,
  onRefetch,
}: {
  profile: ProfileData;
  isFetching: boolean;
  onRefetch: () => Promise<{ data?: { data: ProfileData } }>;
}) {
  const { t } = useTranslation();
  const patchProfile = usePatchMeProfile();

  const [submitError, setSubmitError] = useState<string>();
  const [uploadError, setUploadError] = useState('');
  const [baseVersion, setBaseVersion] = useState<number | null>(profile.version ?? null);
  const [hasConflict, setHasConflict] = useState(false);

  const avatarUpload = useTicketUpload({
    purpose: 'avatar',
    mode: 'single',
    failureMessage: t('account.avatarUploadFailed'),
  });

  const hasSavedPhone = Boolean(profile.phone);

  const fields = useMemo(
    () => ({
      displayName: v.pipe(v.string(), v.trim(), v.minLength(1, t('account.displayNameRequired'))),
      phone: hasSavedPhone
        ? v.pipe(
            v.string(),
            v.trim(),
            v.minLength(1, t('account.phoneRequired')),
            v.maxLength(30, t('account.phoneMaxLength')),
          )
        : v.pipe(v.string(), v.trim(), v.maxLength(30, t('account.phoneMaxLength'))),
    }),
    [t, hasSavedPhone],
  );

  const form = useAppForm({
    defaultValues: {
      displayName: profile.displayName ?? '',
      phone: profile.phone ?? '',
    },
    onSubmit: async ({ value }) => {
      if (baseVersion === null) return;
      setSubmitError(undefined);
      setHasConflict(false);
      clearErrors(form);
      const parsed = v.parse(v.object(fields), value);
      const latestUpload = avatarUpload.items.at(-1)?.result;

      try {
        const res = await patchProfile.mutateAsync({
          body: {
            expectedVersion: baseVersion,
            displayName: parsed.displayName,
            phone: parsed.phone || undefined,
            avatarStorageId: latestUpload?.storageId,
          },
        });
        if (res.data.version !== undefined) {
          setBaseVersion(res.data.version);
        }
        await refreshAuthSession();
        toast.success(t('account.profileSaved'));
      } catch (error) {
        applyFormError(form, error, t('account.profileSaveFailed'), setSubmitError, () => {
          setHasConflict(true);
        });
      }
    },
  });

  const handleReloadLatestProfile = async () => {
    const res = await onRefetch();
    const latest = res.data?.data;
    if (!latest) return;
    form.reset({
      displayName: latest.displayName ?? '',
      phone: latest.phone ?? '',
    });
    setBaseVersion(latest.version ?? null);
    setHasConflict(false);
    setSubmitError(undefined);
  };

  const uploadItems: UploadGalleryItem[] = avatarUpload.items.map((item) => ({
    id: item.id,
    src: item.preview,
    alt: item.file.name,
    status: item.status === 'error' ? 'error' : item.status === 'completed' ? 'idle' : 'uploading',
    progress: item.progress,
    error: item.error,
  }));

  const previewAvatar = avatarUpload.items.at(-1)?.preview || profile.avatarUrl || undefined;

  return (
    <Form form={form} schema={fields}>
      <FormLayout size="full">
        <FormSection variant="card" title={t('account.profileSection')}>
          {submitError ? <Alert tone="danger">{submitError}</Alert> : null}
          {hasConflict ? (
            <Alert
              tone="warning"
              action={
                <Button
                  size="sm"
                  variant="secondary"
                  loading={isFetching}
                  onClick={() => void handleReloadLatestProfile()}
                >
                  {t('account.reloadLatest')}
                </Button>
              }
            >
              {t('account.conflictWarning')}
            </Alert>
          ) : null}

          <div className="flex items-center gap-4">
            <Avatar src={previewAvatar} size="lg" alt="" />
            <div className="flex gap-2">
              <UploadField
                variant="gallery"
                label={t('account.avatar')}
                items={uploadItems}
                accept={AVATAR_ACCEPT}
                maxFiles={1}
                onValueChange={(files) => {
                  setUploadError('');
                  avatarUpload.add(files);
                }}
                onReject={setUploadError}
                onItemRemove={(id) => avatarUpload.remove(id)}
                onItemRetry={(id) => {
                  const item = avatarUpload.items.find((entry) => entry.id === id);
                  if (item) void avatarUpload.retry(item);
                }}
              />
              {uploadError ? <Alert tone="danger">{uploadError}</Alert> : null}
            </div>
          </div>

          <FormGrid columns={1}>
            <FormField name="displayName" label={t('account.displayName')} required>
              <Input placeholder={t('account.displayNamePlaceholder')} />
            </FormField>

            <FormField name="phone" label={t('account.phone')} required={hasSavedPhone}>
              <Input placeholder={t('account.phonePlaceholder')} />
            </FormField>
          </FormGrid>

          <FormActions>
            <FormSubmit form={form}>
              {(isSubmitting) => (
                <Button type="submit" loading={isSubmitting} disabled={avatarUpload.busy}>
                  {t('account.saveProfile')}
                </Button>
              )}
            </FormSubmit>
          </FormActions>
        </FormSection>
      </FormLayout>
    </Form>
  );
}

function PreferencesSection() {
  const { t } = useTranslation();
  const prefsQuery = useGetMePreferences();
  const prefs = prefsQuery.data?.data;

  if (prefsQuery.isPending) {
    return (
      <Card title={t('account.preferencesSection')}>
        <Skeleton className="h-28 w-full rounded-control" />
      </Card>
    );
  }

  if (prefsQuery.isError || !prefs) {
    return (
      <Card title={t('account.preferencesSection')}>
        <Alert
          tone="danger"
          action={
            <Button size="sm" variant="secondary" onClick={() => void prefsQuery.refetch()}>
              {t('common.retry')}
            </Button>
          }
        >
          {getErrorMessage(prefsQuery.error, t('account.preferencesLoadFailed'))}
        </Alert>
      </Card>
    );
  }

  return (
    <PreferencesForm
      prefs={prefs}
      isFetching={prefsQuery.isFetching}
      onRefetch={() => prefsQuery.refetch()}
    />
  );
}

type PreferencesData = NonNullable<ReturnType<typeof useGetMePreferences>['data']>['data'];

function PreferencesForm({
  prefs,
  isFetching,
  onRefetch,
}: {
  prefs: PreferencesData;
  isFetching: boolean;
  onRefetch: () => Promise<{ data?: { data: PreferencesData } }>;
}) {
  const { t } = useTranslation();
  const patchPrefs = usePatchMePreferences();

  const initialLocale: AppLocale = prefs.locale === 'en' ? 'en' : 'vi';
  const [submitError, setSubmitError] = useState<string>();
  const [baseVersion, setBaseVersion] = useState(prefs.version);
  const [hasConflict, setHasConflict] = useState(false);
  const lastLocaleRef = useRef<AppLocale>(initialLocale);

  const fields = useMemo(
    () => ({
      locale: v.picklist(SUPPORTED_LOCALES),
      timezone: v.pipe(v.string(), v.trim(), v.minLength(1, t('account.timezoneRequired'))),
    }),
    [t],
  );

  const form = useAppForm({
    defaultValues: { locale: initialLocale, timezone: prefs.timezone },
    onSubmit: async ({ value }) => {
      setSubmitError(undefined);
      setHasConflict(false);
      clearErrors(form);
      const parsed = v.parse(v.object(fields), value);

      try {
        const res = await patchPrefs.mutateAsync({
          body: {
            expectedVersion: baseVersion,
            locale: parsed.locale,
            timezone: parsed.timezone,
          },
        });
        setBaseVersion(res.data.version);
        lastLocaleRef.current = parsed.locale;
        setAppLocale(parsed.locale);
        toast.success(t('account.preferencesSaved'));
      } catch (error) {
        applyFormError(form, error, t('account.preferencesSaveFailed'), setSubmitError, () => {
          setHasConflict(true);
        });
      }
    },
  });

  useEffect(() => {
    const nextLocale: AppLocale = prefs.locale === 'en' ? 'en' : 'vi';
    if (lastLocaleRef.current !== nextLocale) {
      form.setFieldValue('locale', nextLocale);
      setBaseVersion(prefs.version);
      lastLocaleRef.current = nextLocale;
    }
  }, [prefs.locale, prefs.version, form]);

  const handleReloadLatestPrefs = async () => {
    const res = await onRefetch();
    const latest = res.data?.data;
    if (!latest) return;
    const nextLocale: AppLocale = latest.locale === 'en' ? 'en' : 'vi';
    form.reset({
      locale: nextLocale,
      timezone: latest.timezone,
    });
    setBaseVersion(latest.version);
    lastLocaleRef.current = nextLocale;
    setAppLocale(nextLocale);
    setHasConflict(false);
    setSubmitError(undefined);
  };

  return (
    <Form form={form} schema={fields}>
      <FormLayout size="full">
        <FormSection variant="card" title={t('account.preferencesSection')}>
          {submitError ? <Alert tone="danger">{submitError}</Alert> : null}
          {hasConflict ? (
            <Alert
              tone="warning"
              action={
                <Button
                  size="sm"
                  variant="secondary"
                  loading={isFetching}
                  onClick={() => void handleReloadLatestPrefs()}
                >
                  {t('account.reloadLatest')}
                </Button>
              }
            >
              {t('account.conflictWarning')}
            </Alert>
          ) : null}

          <FormGrid columns={1}>
            <FormField name="locale" label={t('account.locale')} required>
              <Select
                searchable={false}
                clearable={false}
                options={SUPPORTED_LOCALES.map((value) => ({
                  value,
                  label: value === 'vi' ? 'Tiếng Việt' : 'English',
                }))}
              />
            </FormField>

            <FormField name="timezone" label={t('account.timezone')} required>
              <Select clearable={false} options={TIMEZONE_OPTIONS} />
            </FormField>
          </FormGrid>

          <FormActions>
            <FormSubmit form={form}>
              {(isSubmitting) => (
                <Button type="submit" loading={isSubmitting}>
                  {t('account.savePreferences')}
                </Button>
              )}
            </FormSubmit>
          </FormActions>
        </FormSection>
      </FormLayout>
    </Form>
  );
}

function EmailChangeSection() {
  const { t } = useTranslation();
  const requestEmailChange = usePostMeEmailChangeRequests();
  const [submitError, setSubmitError] = useState<string>();
  const [requested, setRequested] = useState(false);

  const { pathname } = useLocation();
  const confirmRoute = pathname.startsWith('/admin')
    ? ROUTES.admin['email-change']
    : ROUTES.storefront.emailChange;

  const fields = useMemo(
    () => ({
      currentPassword: v.pipe(v.string(), v.minLength(1, t('auth.currentPasswordRequired'))),
      email: v.pipe(v.string(), v.trim(), v.email(t('auth.emailInvalid'))),
    }),
    [t],
  );

  const form = useAppForm({
    defaultValues: { currentPassword: '', email: '' },
    onSubmit: async ({ value }) => {
      setSubmitError(undefined);
      setRequested(false);
      clearErrors(form);
      const parsed = v.parse(v.object(fields), value);

      try {
        await requestEmailChange.mutateAsync({
          body: { currentPassword: parsed.currentPassword, email: parsed.email },
        });
        setRequested(true);
        form.reset();
      } catch (error) {
        applyFormError(form, error, t('account.emailChangeRequestFailed'), setSubmitError);
      }
    },
  });

  return (
    <Form form={form} schema={fields}>
      <FormLayout size="full">
        <FormSection variant="card" title={t('account.emailChangeSection')}>
          {requested ? (
            <Alert
              tone="info"
              action={
                <Link to={confirmRoute} className="text-ui-sm font-medium underline">
                  {t('account.emailChangeGoConfirm')}
                </Link>
              }
            >
              {t('account.emailChangeSentNeutral')}
            </Alert>
          ) : null}
          {submitError ? <Alert tone="danger">{submitError}</Alert> : null}

          <FormGrid columns={1}>
            <FormField name="currentPassword" label={t('auth.currentPassword')} required>
              <InputPassword
                autoComplete="current-password"
                placeholder={t('auth.currentPasswordRequired')}
              />
            </FormField>

            <FormField name="email" label={t('account.newEmail')} required>
              <Input type="email" placeholder={t('auth.emailPlaceholder')} autoComplete="email" />
            </FormField>
          </FormGrid>

          <FormActions>
            <FormSubmit form={form}>
              {(isSubmitting) => (
                <Button type="submit" loading={isSubmitting}>
                  {t('account.requestEmailChange')}
                </Button>
              )}
            </FormSubmit>
          </FormActions>
        </FormSection>
      </FormLayout>
    </Form>
  );
}

export default function AccountProfilePage() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto grid w-full max-w-3xl gap-6 py-8">
      <h1 className="text-heading font-bold text-ink">{t('account.profileTitle')}</h1>
      <ProfileSection />
      <PreferencesSection />
      <EmailChangeSection />
    </div>
  );
}
