import { Alert, Skeleton } from '@itclabs/react-ui';
import { useQueryClient } from '@p4/api-client';
import { usePostMeEmailChangesConfirm } from '@p4/api-sdk/react';
import { getErrorMessage } from '@p4/api-sdk/shared';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router-dom';
import { ROUTES } from '@/constants/constants';

export default function EmailChangeConfirmPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token')?.trim() ?? '';
  const hasTokenParam = searchParams.has('token');

  const confirmMutation = usePostMeEmailChangesConfirm();
  const requestedTokenRef = useRef<string | null>(null);

  useEffect(() => {
    if (!token || requestedTokenRef.current === token) return;
    requestedTokenRef.current = token;

    confirmMutation.mutate(
      { body: { token } },
      {
        onSuccess: () => {
          void queryClient.invalidateQueries();
        },
      },
    );
  }, [token, confirmMutation, queryClient]);

  return (
    <div className="mx-auto w-full max-w-md py-12">
      <div className="grid gap-6 rounded-panel border border-line bg-surface p-6 sm:p-8">
        <div className="grid gap-1.5 ">
          <h1 className="text-heading font-bold text-ink">{t('account.emailChangeConfirm')}</h1>
          <p className="text-ui-sm text-muted">{t('account.emailChangeConfirmSubtitle')}</p>
        </div>
        {!token ? (
          hasTokenParam ? (
            <Alert tone="warning">{t('account.emailChangeMissingToken')}</Alert>
          ) : null
        ) : confirmMutation.isPending || confirmMutation.isIdle ? (
          <div className="grid gap-3" aria-busy="true">
            <Skeleton className="h-12 w-full rounded-control" />
            <p className="text-ui-sm text-muted">{t('account.emailChangeConfirming')}</p>
          </div>
        ) : confirmMutation.isError ? (
          <Alert tone="danger">
            {getErrorMessage(confirmMutation.error, t('account.emailChangeConfirmFailed'))}
          </Alert>
        ) : (
          <Alert tone="success">{t('account.emailChangeConfirmSuccess')}</Alert>
        )}

        <div className="flex flex-wrap gap-3">
          <Link
            to={ROUTES.storefront.profile}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-control bg-brand-500 px-4 text-ui-sm font-medium text-canvas transition-colors hover:bg-brand-700"
          >
            {t('account.backToProfile')}
          </Link>
          <Link
            to={ROUTES.storefront.login}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-control border border-line bg-surface px-4 text-ui-sm font-medium text-ink transition-colors hover:bg-hover"
          >
            {t('common.login')}
          </Link>
        </div>
      </div>
    </div>
  );
}
