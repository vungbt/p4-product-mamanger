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
  NumberInput,
  Skeleton,
  useAppForm,
  useToast,
} from '@itclabs/react-ui';
import { useGetAdminSettingsCommerce, usePatchAdminSettingsCommerce } from '@p4/api-sdk/react';
import { type GetAdminSettingsCommerceResponse, getErrorMessage } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSyncedVersion } from '@/modules/admin/settings/hooks/use-synced-version';
import ConflictAlert from './conflict-alert';
import SectionLoadError from './section-load-error';
import { applySettingsFormError, intField } from './utils';

type CommerceData = GetAdminSettingsCommerceResponse['data'];

export default function CommerceSettingsSection() {
  const { t } = useTranslation();
  const queryCommerce = useGetAdminSettingsCommerce();
  const commerceData = queryCommerce.data?.data;

  if (queryCommerce.isPending) {
    return (
      <Card title={t('adminSettings.commerceTitle')}>
        <Skeleton className="h-36 w-full" />
      </Card>
    );
  }

  if (queryCommerce.isError || !commerceData) {
    return (
      <SectionLoadError
        title={t('adminSettings.commerceTitle')}
        onRetry={() => void queryCommerce.refetch()}
      />
    );
  }

  return (
    <CommerceSettingsForm
      commerceData={commerceData}
      isFetching={queryCommerce.isFetching}
      onRefetch={() => queryCommerce.refetch()}
    />
  );
}

function CommerceSettingsForm({
  commerceData,
  isFetching,
  onRefetch,
}: {
  commerceData: CommerceData;
  isFetching: boolean;
  onRefetch: () => Promise<{ data?: { data?: CommerceData } }>;
}) {
  const { t } = useTranslation();
  const toast = useToast();
  const mutationCommerce = usePatchAdminSettingsCommerce();

  const [submitError, setSubmitError] = useState<string>();

  const serverValues = {
    quoteTtlSeconds: commerceData.quoteTtlSeconds,
    reservationTtlSeconds: commerceData.reservationTtlSeconds,
    returnWindowDays: commerceData.returnWindowDays,
  };

  const schema = {
    quoteTtlSeconds: intField(t, { min: 60, max: 3600 }),
    reservationTtlSeconds: intField(t, { min: 60, max: 86400 }),
    returnWindowDays: intField(t, { min: 1, max: 90 }),
  };

  const form = useAppForm({
    defaultValues: serverValues,
    onSubmit: async ({ value }) => {
      setSubmitError(undefined);
      clearErrors(form);
      try {
        const res = await mutationCommerce.mutateAsync({
          body: {
            quoteTtlSeconds: Number(value.quoteTtlSeconds),
            reservationTtlSeconds: Number(value.reservationTtlSeconds),
            returnWindowDays: Number(value.returnWindowDays),
            expectedVersion: baseVersion,
          },
        });
        markSaved(res.data.version, {
          quoteTtlSeconds: res.data.quoteTtlSeconds,
          reservationTtlSeconds: res.data.reservationTtlSeconds,
          returnWindowDays: res.data.returnWindowDays,
        });
        toast.success(t('adminSettings.commerceSaved'));
      } catch (error) {
        checkConflict(error);
        applySettingsFormError(
          form,
          error,
          t('adminSettings.commerceSaveFailed'),
          setSubmitError,
          () => checkConflict(error),
        );
        toast.error(getErrorMessage(error, t('adminSettings.commerceSaveFailed')));
      }
    },
  });

  const [baseVersion, hasConflict, markSaved, checkConflict] = useSyncedVersion(
    commerceData.version,
    serverValues,
    form,
  );

  const handleReloadLatest = async () => {
    const res = await onRefetch();
    const latest = res.data?.data;
    if (!latest) return;
    markSaved(latest.version, {
      quoteTtlSeconds: latest.quoteTtlSeconds,
      reservationTtlSeconds: latest.reservationTtlSeconds,
      returnWindowDays: latest.returnWindowDays,
    });
  };

  return (
    <Form form={form} schema={schema}>
      <FormLayout size="full">
        <FormSection
          variant="card"
          title={t('adminSettings.commerceTitle')}
          description={t('adminSettings.versionLabel', { version: baseVersion })}
        >
          {submitError && <Alert tone="danger">{submitError}</Alert>}
          {hasConflict && (
            <ConflictAlert loading={isFetching} onReload={() => void handleReloadLatest()} />
          )}
          <FormGrid columns={2}>
            <FormField name="quoteTtlSeconds" label={t('adminSettings.quoteTtlSeconds')} required>
              <NumberInput min={60} max={3600} />
            </FormField>
            <FormField
              name="reservationTtlSeconds"
              label={t('adminSettings.reservationTtlSeconds')}
              required
            >
              <NumberInput min={60} max={86400} />
            </FormField>
            <FormField name="returnWindowDays" label={t('adminSettings.returnWindowDays')} required>
              <NumberInput min={1} max={90} />
            </FormField>
          </FormGrid>

          <FormActions>
            <FormSubmit form={form}>
              {(isPending) => (
                <Button type="submit" loading={isPending}>
                  {t('adminSettings.commerceSave')}
                </Button>
              )}
            </FormSubmit>
          </FormActions>
        </FormSection>
      </FormLayout>
    </Form>
  );
}
