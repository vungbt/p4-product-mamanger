import {
  Alert,
  Button,
  Card,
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
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';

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

  return <CommerceSettingsForm commerceData={commerceData} />;
}

function CommerceSettingsForm({ commerceData }: { commerceData: CommerceData }) {
  const { t } = useTranslation();
  const toast = useToast();
  const mutationCommerce = usePatchAdminSettingsCommerce();
  const [baseVersion, setBaseVersion] = useState(commerceData.version);

  useEffect(() => {
    setBaseVersion(commerceData.version);
  }, [commerceData.version]);

  const intRange = (min: number, max: number) =>
    v.pipe(
      v.union([v.string(), v.number(), v.null(), v.undefined()]),
      v.transform((val) => (val == null ? '' : String(val).trim())),
      v.minLength(1, t('adminSettings.requiredField')),
      v.check((val) => /^\d+$/.test(val), t('adminSettings.invalidNumber')),
      v.transform(Number),
      v.minValue(min, t('adminSettings.invalidNumber')),
      v.maxValue(max, t('adminSettings.invalidNumber')),
    );

  const schema = {
    quoteTtlSeconds: intRange(60, 3600),
    reservationTtlSeconds: intRange(60, 86400),
    returnWindowDays: intRange(1, 90),
  };

  const form = useAppForm({
    defaultValues: {
      quoteTtlSeconds: commerceData.quoteTtlSeconds,
      reservationTtlSeconds: commerceData.reservationTtlSeconds,
      returnWindowDays: commerceData.returnWindowDays,
    },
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
        setBaseVersion(res.data.version);
        toast.success(t('adminSettings.commerceSaved'));
      } catch (error) {
        toast.error(getErrorMessage(error, t('adminSettings.commerceSaveFailed')));
      }
    },
  });

  return (
    <Form form={form} schema={schema}>
      <FormLayout size="full">
        <FormSection
          variant="card"
          title={t('adminSettings.commerceTitle')}
          description={t('adminSettings.versionLabel', { version: baseVersion })}
        >
          <FormGrid columns={3}>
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
