import {
  Alert,
  Button,
  Form,
  FormField,
  FormSubmit,
  Input,
  Skeleton,
  useAppForm,
} from '@itclabs/react-ui';
import { toast } from '@itclabs/react-ui/toast';
import { useAuthGetVerifyEmail, useAuthPostSendVerificationEmail } from '@p4/api-sdk/react';
import { getErrorMessage } from '@p4/api-sdk/shared';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router-dom';
import * as v from 'valibot';
import { ROUTES } from '@/constants/constants';

export default function VerifyEmailScreen() {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token')?.trim() ?? '';
  const hasTokenParam = searchParams.has('token');
  const urlError = searchParams.get('error')?.trim();
  const verified = searchParams.get('verified') === '1';

  const [resendError, setResendError] = useState<string>();
  const [resent, setResent] = useState(false);

  const verifyQuery = useAuthGetVerifyEmail(
    { params: { query: { token } } },
    { enabled: Boolean(token) && !urlError && !verified, retry: false },
  );
  const resendMutation = useAuthPostSendVerificationEmail();

  const fields = useMemo(
    () => ({
      email: v.pipe(v.string(), v.trim(), v.email(t('auth.emailInvalid'))),
    }),
    [t],
  );
  const form = useAppForm({
    defaultValues: { email: '' },
    onSubmit: async ({ value }) => {
      setResendError(undefined);
      setResent(false);
      const email = v.parse(fields.email, value.email);
      try {
        await resendMutation.mutateAsync({
          body: {
            email,
            callbackURL: `${window.location.origin}${ROUTES.storefront.verifyEmail}?verified=1`,
          },
        });
        setResent(true);
        toast.success(t('auth.verificationResent'));
      } catch (error) {
        setResendError(getErrorMessage(error, t('auth.verificationResendFailed')));
      }
    },
  });
  const needsResend = Boolean(urlError) || (!verified && (!token || verifyQuery.isError));

  return (
    <div className="mx-auto w-full max-w-md py-12">
      <div className="grid gap-6 rounded-panel border border-line bg-surface p-6 sm:p-8">
        <div className="grid gap-1.5">
          <h1 className="text-heading font-bold text-ink">{t('auth.verifyEmailTitle')}</h1>
          <p className="text-ui-sm text-muted">{t('auth.verifyEmailSubtitle')}</p>
        </div>
        {urlError ? (
          <Alert tone="danger">{t('auth.verifyEmailFailed')}</Alert>
        ) : verified ? (
          <div className="grid gap-4">
            <Alert tone="success">{t('auth.verifyEmailSuccess')}</Alert>
            <div className="flex flex-wrap gap-3">
              <Link
                to={ROUTES.storefront.login}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-control bg-ink px-4 text-ui-sm font-medium text-canvas transition-colors hover:bg-ink/90"
              >
                {t('common.login')}
              </Link>
              <Link
                to={ROUTES.storefront.shop}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-control border border-line bg-surface px-4 text-ui-sm font-medium text-ink transition-colors hover:bg-hover"
              >
                {t('auth.backToShop')}
              </Link>
            </div>
          </div>
        ) : !token ? (
          hasTokenParam ? (
            <Alert tone="warning">{t('auth.verifyEmailMissingToken')}</Alert>
          ) : null
        ) : verifyQuery.isPending ? (
          <div className="grid gap-3" aria-busy="true">
            <Skeleton className="h-12 w-full rounded-control" />
            <p className="text-ui-sm text-muted">{t('auth.verifyEmailVerifying')}</p>
          </div>
        ) : verifyQuery.isError ? (
          <Alert tone="danger">
            {getErrorMessage(verifyQuery.error, t('auth.verifyEmailFailed'))}
          </Alert>
        ) : (
          <div className="grid gap-4">
            <Alert tone="success">{t('auth.verifyEmailSuccess')}</Alert>
            <div className="flex flex-wrap gap-3">
              <Link
                to={ROUTES.storefront.login}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-control bg-ink px-4 text-ui-sm font-medium text-canvas transition-colors hover:bg-ink/90"
              >
                {t('common.login')}
              </Link>
              <Link
                to={ROUTES.storefront.shop}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-control border border-line bg-surface px-4 text-ui-sm font-medium text-ink transition-colors hover:bg-hover"
              >
                {t('auth.backToShop')}
              </Link>
            </div>
          </div>
        )}
        {needsResend ? (
          <div className="grid gap-4 border-t border-line pt-4">
            {resent ? (
              <Alert tone="info">{t('auth.verificationResentNeutral')}</Alert>
            ) : (
              <Form form={form} schema={fields} className="grid gap-4">
                {resendError ? <Alert tone="danger">{resendError}</Alert> : null}
                <FormField name="email" label={t('auth.email')} required className="mb-0">
                  <Input
                    type="email"
                    icon="mail"
                    placeholder={t('auth.emailPlaceholder')}
                    autoComplete="email"
                  />
                </FormField>
                <FormSubmit form={form}>
                  {(isSubmitting) => (
                    <Button type="submit" loading={isSubmitting} className="w-full">
                      {t('auth.resendVerification')}
                    </Button>
                  )}
                </FormSubmit>
              </Form>
            )}

            <Link
              to={ROUTES.storefront.login}
              className="text-center text-ui-sm font-medium text-accent hover:text-brand-800"
            >
              {t('common.login')}
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
