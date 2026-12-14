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
  Input,
  Skeleton,
  useAppForm,
} from '@itclabs/react-ui';
import { toast } from '@itclabs/react-ui/toast';
import { useGetAdminSettingsCommerce, usePatchAdminSettingsCommerce } from '@p4/api-sdk/react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { applySettingsFormError } from '@/modules/admin/settings/utils';

type CommerceData = NonNullable<ReturnType<typeof useGetAdminSettingsCommerce>['data']>['data'];

export default function CommerceSettingsSection() {
  const { t } = useTranslation();
  const queryCommerce = useGetAdminSettingsCommerce();
  const commerce = queryCommerce.data?.data;

  if (queryCommerce.isPending) {
    return (
      <Card title={t('adminSettings.commerceTitle')}>
        <Skeleton className="h-36 w-full" />
      </Card>
    );
  }

  if (queryCommerce.isError || !commerce) {
    return (
      <Card title={t('adminSettings.commerceTitle')}>
        <Alert
          tone="danger"
          action={
            <Button size="sm" variant="secondary" onClick={() => void queryCommerce.refetch()}>
              {t('adminSettings.retry')}
            </Button>
          }
        >
          {t('adminSettings.loadError')}
        </Alert>
      </Card>
    );
  }

  return (
    <CommerceSettingsForm
      commerce={commerce}
      isFetching={queryCommerce.isFetching}
      onRefetch={() => queryCommerce.refetch()}
    />
  );
}

function CommerceSettingsForm({
  commerce,
  isFetching,
  onRefetch,
}: {
  commerce: CommerceData;
  isFetching: boolean;
  onRefetch: () => Promise<{ data?: { data: CommerceData } }>;
}) {
  const { t } = useTranslation();
  const mutationCommerce = usePatchAdminSettingsCommerce();

  const [submitError, setSubmitError] = useState<string>();
  const [baseVersion, setBaseVersion] = useState(commerce.version);
  const [hasConflict, setHasConflict] = useState(false);

  const nonNegInt = v.pipe(
    v.string(),
    v.trim(),
    v.minLength(1, t('adminSettings.requiredField')),
    v.check((val) => /^\d+$/.test(val), t('adminSettings.invalidNumber')),
  );

  const schema = {
    quoteTtlSeconds: nonNegInt,
    reservationTtlSeconds: nonNegInt,
    returnWindowDays: nonNegInt,
  };

  const form = useAppForm({
    defaultValues: {
      quoteTtlSeconds: String(commerce.quoteTtlSeconds),
      reservationTtlSeconds: String(commerce.reservationTtlSeconds),
      returnWindowDays: String(commerce.returnWindowDays),
    },
    onSubmit: async ({ value }) => {
      setSubmitError(undefined);
      setHasConflict(false);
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
        setBaseVersion(res.data.version);
        form.reset({
          quoteTtlSeconds: String(res.data.quoteTtlSeconds),
          reservationTtlSeconds: String(res.data.reservationTtlSeconds),
          returnWindowDays: String(res.data.returnWindowDays),
        });
        toast.success(t('adminSettings.commerceSaved'));
      } catch (error) {
        applySettingsFormError(
          form,
          error,
          t('adminSettings.commerceSaveFailed'),
          setSubmitError,
          () => setHasConflict(true),
        );
      }
    },
  });

  const handleReloadLatest = async () => {
    const res = await onRefetch();
    const latest = res.data?.data;
    if (!latest) return;
    form.reset({
      quoteTtlSeconds: String(latest.quoteTtlSeconds),
      reservationTtlSeconds: String(latest.reservationTtlSeconds),
      returnWindowDays: String(latest.returnWindowDays),
    });
    setBaseVersion(latest.version);
    setHasConflict(false);
    setSubmitError(undefined);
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
            <Alert
              tone="warning"
              action={
                <Button
                  size="sm"
                  variant="secondary"
                  loading={isFetching}
                  onClick={() => void handleReloadLatest()}
                >
                  {t('adminSettings.reloadLatest')}
                </Button>
              }
            >
              {t('adminSettings.conflictWarning')}
            </Alert>
          )}

          <FormGrid columns={3}>
            <FormField name="quoteTtlSeconds" label={t('adminSettings.quoteTtlSeconds')} required>
              <Input type="number" min={0} />
            </FormField>
            <FormField
              name="reservationTtlSeconds"
              label={t('adminSettings.reservationTtlSeconds')}
              required
            >
              <Input type="number" min={0} />
            </FormField>
            <FormField name="returnWindowDays" label={t('adminSettings.returnWindowDays')} required>
              <Input type="number" min={0} />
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
