import {
  Alert,
  Button,
  clearErrors,
  Form,
  FormField,
  FormSubmit,
  Input,
  Skeleton,
  useAppForm,
} from '@itclabs/react-ui';
import { useQueryClient } from '@p4/api-client';
import { usePostMeEmailChangesConfirm } from '@p4/api-sdk/react';
import { getErrorMessage } from '@p4/api-sdk/shared';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import * as v from 'valibot';
import { ROUTES } from '@/constants/constants';

export default function EmailChangeConfirmPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const confirmMutation = usePostMeEmailChangesConfirm();
  const requestedTokenRef = useRef<string | null>(null);
  const [activeToken, setActiveToken] = useState('');

  const isAdmin = pathname.startsWith('/admin');
  const profileRoute = isAdmin ? ROUTES.admin.profile : ROUTES.storefront.profile;
  const loginRoute = isAdmin ? ROUTES.admin.login : ROUTES.storefront.login;

  const confirmToken = useCallback(
    (token: string) => {
      const trimmed = token.trim();
      if (!trimmed || requestedTokenRef.current === trimmed) return;
      requestedTokenRef.current = trimmed;
      setActiveToken(trimmed);
      confirmMutation.mutate(
        { body: { token: trimmed } },
        {
          onSuccess: () => {
            void queryClient.invalidateQueries();
          },
        },
      );
    },
    [confirmMutation, queryClient],
  );

  useEffect(() => {
    const urlToken = searchParams.get('token')?.trim() ?? '';
    if (!urlToken) return;
    navigate(pathname, { replace: true });
    confirmToken(urlToken);
  }, [searchParams, pathname, navigate, confirmToken]);

  const fields = useMemo(
    () => ({
      token: v.pipe(v.string(), v.trim(), v.minLength(1, t('account.emailChangeTokenRequired'))),
    }),
    [t],
  );

  const form = useAppForm({
    defaultValues: { token: '' },
    onSubmit: ({ value }) => {
      clearErrors(form);
      const parsed = v.parse(v.object(fields), value);
      requestedTokenRef.current = null;
      confirmToken(parsed.token);
    },
  });

  const showForm = !activeToken || confirmMutation.isError;

  return (
    <div className="mx-auto w-full max-w-md py-12">
      <div className="grid gap-6 rounded-panel border border-line bg-surface p-6 sm:p-8">
        <div className="grid gap-1.5">
          <h1 className="text-heading font-bold text-ink">{t('account.emailChangeConfirm')}</h1>
          <p className="text-ui-sm text-muted">{t('account.emailChangeConfirmSubtitle')}</p>
        </div>

        {activeToken && confirmMutation.isPending ? (
          <div className="grid gap-3" aria-busy="true">
            <Skeleton className="h-12 w-full rounded-control" />
            <p className="text-ui-sm text-muted">{t('account.emailChangeConfirming')}</p>
          </div>
        ) : confirmMutation.isError ? (
          <Alert tone="danger">
            {getErrorMessage(confirmMutation.error, t('account.emailChangeConfirmFailed'))}
          </Alert>
        ) : confirmMutation.isSuccess ? (
          <Alert tone="success">{t('account.emailChangeConfirmSuccess')}</Alert>
        ) : null}

        {showForm ? (
          <Form form={form} schema={fields} className="grid gap-4">
            <FormField
              name="token"
              label={t('account.emailChangeTokenLabel')}
              required
              className="mb-0"
            >
              <Input placeholder={t('account.emailChangeTokenPlaceholder')} autoComplete="off" />
            </FormField>

            <FormSubmit form={form}>
              {(isSubmitting) => (
                <Button type="submit" loading={isSubmitting || confirmMutation.isPending}>
                  {t('account.emailChangeSubmit')}
                </Button>
              )}
            </FormSubmit>
          </Form>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <Button href={profileRoute} className="flex-1">
            {t('account.backToProfile')}
          </Button>
          <Button href={loginRoute} variant="secondary" className="flex-1">
            {t('common.login')}
          </Button>
        </div>
      </div>
    </div>
  );
}
