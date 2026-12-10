import {
  Alert,
  Button,
  Card,
  clearErrors,
  Form,
  FormField,
  FormSubmit,
  Input,
  Skeleton,
  useAppForm,
} from '@itclabs/react-ui';
import { toast } from '@itclabs/react-ui/toast';
import { useGetAdminSettingsCommerce, usePatchAdminSettingsCommerce } from '@p4/api-sdk/react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { applySettingsFormError } from '@/modules/admin/settings/utils';

export default function CommerceSettingsSection() {
  const { t } = useTranslation();
  const queryCommerce = useGetAdminSettingsCommerce();
  const mutationCommerce = usePatchAdminSettingsCommerce();
  const commerce = queryCommerce.data?.data;

  const [submitError, setSubmitError] = useState<string>();
  const [hasConflict, setHasConflict] = useState(false);
  const hydratedRef = useRef(false);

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
      quoteTtlSeconds: '900',
      reservationTtlSeconds: '900',
      returnWindowDays: '7',
    },
    onSubmit: async ({ value }) => {
      if (!commerce) return;
      setSubmitError(undefined);
      setHasConflict(false);
      clearErrors(form);
      try {
        const res = await mutationCommerce.mutateAsync({
          body: {
            quoteTtlSeconds: Number(value.quoteTtlSeconds),
            reservationTtlSeconds: Number(value.reservationTtlSeconds),
            returnWindowDays: Number(value.returnWindowDays),
            expectedVersion: commerce.version,
          },
        });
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

  useEffect(() => {
    if (!commerce || hydratedRef.current) return;
    hydratedRef.current = true;
    form.reset({
      quoteTtlSeconds: String(commerce.quoteTtlSeconds),
      reservationTtlSeconds: String(commerce.reservationTtlSeconds),
      returnWindowDays: String(commerce.returnWindowDays),
    });
  }, [commerce, form]);

  const handleReloadLatest = async () => {
    hydratedRef.current = false;
    setHasConflict(false);
    setSubmitError(undefined);
    await queryCommerce.refetch();
  };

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
        <Alert tone="danger">
          <div className="flex items-center justify-between gap-4">
            <span>{t('adminSettings.loadError')}</span>
            <Button size="sm" variant="secondary" onClick={() => void queryCommerce.refetch()}>
              {t('adminSettings.retry')}
            </Button>
          </div>
        </Alert>
      </Card>
    );
  }

  return (
    <Card
      title={t('adminSettings.commerceTitle')}
      description={t('adminSettings.versionLabel', { version: commerce.version })}
    >
      <Form form={form} schema={schema} className="grid gap-4 md:grid-cols-3">
        {submitError && (
          <div className="md:col-span-3">
            <Alert tone="danger">{submitError}</Alert>
          </div>
        )}
        {hasConflict && (
          <div className="md:col-span-3">
            <Alert tone="warning">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>{t('adminSettings.conflictWarning')}</span>
                <Button size="sm" variant="secondary" onClick={() => void handleReloadLatest()}>
                  {t('adminSettings.reloadLatest')}
                </Button>
              </div>
            </Alert>
          </div>
        )}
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
        <div className="flex justify-end md:col-span-3">
          <FormSubmit form={form}>
            {(isPending) => (
              <Button type="submit" loading={isPending}>
                {t('adminSettings.commerceSave')}
              </Button>
            )}
          </FormSubmit>
        </div>
      </Form>
    </Card>
  );
}
