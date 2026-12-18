import {
  Button,
  clearErrors,
  Form,
  FormActions,
  FormField,
  FormGrid,
  FormLayout,
  FormSection,
  FormSubmit,
  NumberInput,
  useAppForm,
  useToast,
} from '@itclabs/react-ui';
import { useGetAdminSettingsCommerce, usePatchAdminSettingsCommerce } from '@p4/api-sdk/react';
import { getErrorMessage } from '@p4/api-sdk/shared';
import { useTranslation } from 'react-i18next';
import { useSyncedVersion } from '@/modules/admin/settings/hooks/use-synced-version';
import ConflictAlert from './conflict-alert';
import { intField } from './utils';

export default function CommerceSettingsSection() {
  const { t } = useTranslation();
  const toast = useToast();
  const queryCommerce = useGetAdminSettingsCommerce();
  const commerceData = queryCommerce.data?.data;
  const mutationCommerce = usePatchAdminSettingsCommerce();

  const serverValues = {
    quoteTtlSeconds: commerceData?.quoteTtlSeconds ?? 0,
    reservationTtlSeconds: commerceData?.reservationTtlSeconds ?? 0,
    returnWindowDays: commerceData?.returnWindowDays ?? 0,
  };

  const schema = {
    quoteTtlSeconds: intField(t, { min: 60, max: 3600 }),
    reservationTtlSeconds: intField(t, { min: 60, max: 86400 }),
    returnWindowDays: intField(t, { min: 1, max: 90 }),
  };

  const form = useAppForm({
    defaultValues: serverValues,
    onSubmit: async ({ value }) => {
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
        toast.error(getErrorMessage(error, t('adminSettings.commerceSaveFailed')));
        clearErrors(form);
      }
    },
  });

  const [baseVersion, hasConflict, markSaved, checkConflict] = useSyncedVersion(
    commerceData?.version ?? 0,
    serverValues,
    form,
  );

  const handleReloadLatest = async () => {
    const res = await queryCommerce.refetch();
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
          {hasConflict && (
            <ConflictAlert
              loading={queryCommerce.isFetching}
              onReload={() => void handleReloadLatest()}
            />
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
