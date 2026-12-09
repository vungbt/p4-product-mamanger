import { Alert, Button, Form, FormField, FormSubmit, Input, useAppForm } from '@itclabs/react-ui';
import { useAuthPostRequestPasswordReset } from '@p4/api-sdk/react';
import { getErrorMessage } from '@p4/api-sdk/shared';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import * as v from 'valibot';
import { ROUTES } from '@/constants/constants';

export default function ForgotPasswordPage() {
  const { t } = useTranslation();
  const [resendError, setResendError] = useState<string>();
  const [submitted, setSubmitted] = useState(false);

  const requestResetMutation = useAuthPostRequestPasswordReset();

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
      const email = v.parse(fields.email, value.email);
      try {
        await requestResetMutation.mutateAsync({
          body: {
            email,
            redirectTo: `${window.location.origin}${ROUTES.storefront.resetPassword}`,
          },
        });
        setSubmitted(true);
      } catch (error) {
        setResendError(getErrorMessage(error, t('auth.forgotPasswordFailed')));
      }
    },
  });

  return (
    <div className="mx-auto w-full max-w-md py-12">
      <div className="grid gap-6 rounded-panel border border-line bg-surface p-6 sm:p-8">
        <div className="grid gap-1.5">
          <h1 className="text-heading font-bold text-ink">{t('auth.forgotPasswordTitle')}</h1>
          <p className="text-ui-sm text-muted">{t('auth.forgotPasswordSubtitle')}</p>
        </div>

        {submitted ? (
          <Alert tone="info">{t('auth.forgotPasswordSentNeutral')}</Alert>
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
                  {t('auth.sendResetLink')}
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
    </div>
  );
}
