import {
  Alert,
  Avatar,
  Button,
  Card,
  clearErrors,
  Form,
  FormField,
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
import {
  useGetMePreferences,
  useGetMeProfile,
  usePatchMePreferences,
  usePatchMeProfile,
  usePostMeEmailChangeRequests,
  useTicketUpload,
} from '@p4/api-sdk/react';
import { ApiSdkError, getErrorMessage } from '@p4/api-sdk/shared';
import { UPLOAD_PURPOSES } from '@p4/shared';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';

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
  const patchProfile = usePatchMeProfile();
  const profile = profileQuery.data?.data;

  const [submitError, setSubmitError] = useState<string>();
  const [uploadError, setUploadError] = useState('');
  const hydratedRef = useRef(false);

  const avatarUpload = useTicketUpload({
    purpose: UPLOAD_PURPOSES[0],
    mode: 'single',
    failureMessage: t('account.avatarUploadFailed'),
  });

  const fields = useMemo(
    () => ({
      displayName: v.pipe(v.string(), v.trim(), v.minLength(1, t('account.displayNameRequired'))),
      phone: v.pipe(v.string(), v.trim()),
    }),
    [t],
  );

  const form = useAppForm({
    defaultValues: { displayName: '', phone: '' },
    onSubmit: async ({ value }) => {
      if (!profile || profile.version === undefined) return;
      setSubmitError(undefined);
      clearErrors(form);
      const parsed = v.parse(v.object(fields), value);
      const latestUpload = avatarUpload.items.at(-1)?.result;

      try {
        await patchProfile.mutateAsync({
          body: {
            expectedVersion: profile.version,
            displayName: parsed.displayName,
            phone: parsed.phone || undefined,
            avatarStorageId: latestUpload?.storageId,
          },
        });
        toast.success(t('account.profileSaved'));
      } catch (error) {
        applyFormError(form, error, t('account.profileSaveFailed'), setSubmitError, () => {
          void profileQuery.refetch();
        });
      }
    },
  });

  useEffect(() => {
    if (!profile || hydratedRef.current) return;
    form.reset({
      displayName: profile.displayName ?? '',
      phone: profile.phone ?? '',
    });
    hydratedRef.current = true;
  }, [profile, form]);

  const uploadItems: UploadGalleryItem[] = avatarUpload.items.map((item) => ({
    id: item.id,
    src: item.preview,
    alt: item.file.name,
    status: item.status === 'error' ? 'error' : item.status === 'completed' ? 'idle' : 'uploading',
    progress: item.progress,
    error: item.error,
  }));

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

  const previewAvatar = avatarUpload.items.at(-1)?.preview || profile.avatarUrl || undefined;

  return (
    <Card title={t('account.profileSection')}>
      <Form form={form} schema={fields} className="grid gap-4">
        {submitError ? <Alert tone="danger">{submitError}</Alert> : null}

        <div className="flex items-center gap-4">
          <Avatar src={previewAvatar} size="lg" alt={''} />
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

        <FormField name="displayName" label={t('account.displayName')} required className="mb-0">
          <Input placeholder={t('account.displayNamePlaceholder')} />
        </FormField>

        <FormField name="phone" label={t('account.phone')} className="mb-0">
          <Input placeholder={t('account.phonePlaceholder')} />
        </FormField>

        <FormSubmit form={form}>
          {(isSubmitting) => (
            <Button type="submit" loading={isSubmitting} disabled={avatarUpload.busy}>
              {t('account.saveProfile')}
            </Button>
          )}
        </FormSubmit>
      </Form>
    </Card>
  );
}

function PreferencesSection() {
  const { t, i18n } = useTranslation();
  const prefsQuery = useGetMePreferences();
  const patchPrefs = usePatchMePreferences();
  const prefs = prefsQuery.data?.data;

  const [submitError, setSubmitError] = useState<string>();
  const hydratedRef = useRef(false);

  const fields = useMemo(
    () => ({
      locale: v.picklist(['vi', 'en']),
      timezone: v.pipe(v.string(), v.trim(), v.minLength(1, t('account.timezoneRequired'))),
    }),
    [t],
  );

  const form = useAppForm({
    defaultValues: { locale: 'vi' as 'vi' | 'en', timezone: 'Asia/Ho_Chi_Minh' },
    onSubmit: async ({ value }) => {
      if (!prefs) return;
      setSubmitError(undefined);
      clearErrors(form);
      const parsed = v.parse(v.object(fields), value);

      try {
        await patchPrefs.mutateAsync({
          body: {
            expectedVersion: prefs.version,
            locale: parsed.locale,
            timezone: parsed.timezone,
          },
        });
        await i18n.changeLanguage(parsed.locale);
        toast.success(t('account.preferencesSaved'));
      } catch (error) {
        applyFormError(form, error, t('account.preferencesSaveFailed'), setSubmitError, () => {
          void prefsQuery.refetch();
        });
      }
    },
  });

  useEffect(() => {
    if (!prefs || hydratedRef.current) return;
    form.reset({
      locale: prefs.locale === 'en' ? 'en' : 'vi',
      timezone: prefs.timezone || 'Asia/Ho_Chi_Minh',
    });
    hydratedRef.current = true;
  }, [prefs, form]);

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
    <Card title={t('account.preferencesSection')}>
      <Form form={form} schema={fields} className="grid gap-4">
        {submitError ? <Alert tone="danger">{submitError}</Alert> : null}

        <FormField name="locale" label={t('account.locale')} required className="mb-0">
          <Select
            searchable={false}
            clearable={false}
            options={[
              { value: 'vi', label: 'Tiếng Việt' },
              { value: 'en', label: 'English' },
            ]}
          />
        </FormField>

        <FormField name="timezone" label={t('account.timezone')} required className="mb-0">
          <Select clearable={false} options={TIMEZONE_OPTIONS} />
        </FormField>

        <FormSubmit form={form}>
          {(isSubmitting) => (
            <Button type="submit" loading={isSubmitting}>
              {t('account.savePreferences')}
            </Button>
          )}
        </FormSubmit>
      </Form>
    </Card>
  );
}

function EmailChangeSection() {
  const { t } = useTranslation();
  const requestEmailChange = usePostMeEmailChangeRequests();
  const [submitError, setSubmitError] = useState<string>();
  const [requested, setRequested] = useState(false);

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
    <Card title={t('account.emailChangeSection')}>
      <Form form={form} schema={fields} className="grid gap-4">
        {requested ? <Alert tone="info">{t('account.emailChangeSentNeutral')}</Alert> : null}
        {submitError ? <Alert tone="danger">{submitError}</Alert> : null}

        <FormField
          name="currentPassword"
          label={t('auth.currentPassword')}
          required
          className="mb-0"
        >
          <InputPassword autoComplete="current-password" />
        </FormField>

        <FormField name="email" label={t('account.newEmail')} required className="mb-0">
          <Input type="email" placeholder={t('auth.emailPlaceholder')} autoComplete="email" />
        </FormField>

        <FormSubmit form={form}>
          {(isSubmitting) => (
            <Button type="submit" loading={isSubmitting}>
              {t('account.requestEmailChange')}
            </Button>
          )}
        </FormSubmit>
      </Form>
    </Card>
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
