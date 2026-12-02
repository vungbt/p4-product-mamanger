import {
  Alert,
  Button,
  Form,
  FormField,
  FormSubmit,
  InputPassword,
  useAppForm,
} from '@itclabs/react-ui';
import { toast } from '@itclabs/react-ui/toast';
import { useQueryClient } from '@p4/api-client';
import { useAuthPostResetPassword } from '@p4/api-sdk/react';
import { getErrorMessage } from '@p4/api-sdk/shared';
import { clearAuthSession } from '@p4/auth';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import * as v from 'valibot';
import { ROUTES } from '@/constants/constants';

export default function ResetPasswordPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const [submitError, setSubmitError] = useState<string>();

  const token = searchParams.get('token')?.trim() ?? '';
  const urlError = searchParams.get('error');
  const hasInvalidToken = !token || urlError === 'INVALID_TOKEN';

  const resetMutation = useAuthPostResetPassword();

  const schema = useMemo(
    () => ({
      newPassword: v.pipe(v.string(), v.minLength(6, t('auth.passwordMinLength'))),
      confirmPassword: v.pipe(v.string(), v.minLength(1, t('auth.confirmPasswordRequired'))),
    }),
    [t],
  );

  const form = useAppForm({
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
    onSubmit: async ({ value }) => {
      setSubmitError(undefined);
      if (value.newPassword !== value.confirmPassword) {
        setSubmitError(t('auth.passwordMismatch'));
        return;
      }

      try {
        await resetMutation.mutateAsync({
          body: {
            newPassword: value.newPassword,
            token,
          },
        });
        clearAuthSession();
        queryClient.clear();
        toast.success(t('auth.resetPasswordSuccess'));
        navigate(ROUTES.storefront.login, { replace: true });
      } catch (error) {
        setSubmitError(getErrorMessage(error, t('auth.resetPasswordFailed')));
      }
    },
  });

  return (
    <div className="mx-auto w-full max-w-md py-12">
      <div className="grid gap-6 rounded-panel border border-line bg-surface p-6 sm:p-8">
        <div className="grid gap-1.5">
          <h1 className="text-heading font-bold text-ink">{t('auth.resetPasswordTitle')}</h1>
          <p className="text-ui-sm text-muted">{t('auth.resetPasswordSubtitle')}</p>
        </div>

        {hasInvalidToken ? (
          <div className="grid gap-4">
            <Alert tone="danger">{t('auth.resetPasswordInvalidToken')}</Alert>
            <Link
              to={ROUTES.storefront.forgotPassword}
              className="inline-flex h-10 items-center justify-center rounded-control bg-ink px-4 text-ui-sm font-medium text-canvas transition-colors hover:bg-ink/90"
            >
              {t('auth.requestNewResetLink')}
            </Link>
          </div>
        ) : (
          <Form form={form} schema={schema} className="grid gap-4">
            {submitError ? <Alert tone="danger">{submitError}</Alert> : null}
            <FormField name="newPassword" label={t('auth.newPassword')} required className="mb-0">
              <InputPassword
                placeholder={t('auth.passwordPlaceholder')}
                autoComplete="new-password"
              />
            </FormField>
            <FormField
              name="confirmPassword"
              label={t('auth.confirmPassword')}
              required
              className="mb-0"
            >
              <InputPassword
                placeholder={t('auth.confirmPasswordPlaceholder')}
                autoComplete="new-password"
              />
            </FormField>
            <FormSubmit form={form}>
              {(isSubmitting) => (
                <Button type="submit" loading={isSubmitting} className="w-full">
                  {t('auth.resetPasswordSubmit')}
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
