import { Card, FormField, FormGrid, Input } from '@itclabs/react-ui';
import { useTranslation } from 'react-i18next';

export function toDateTimeLocal(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function toIsoOrNull(local?: string): string | null {
  return local ? new Date(local).toISOString() : null;
}

type Props = {
  disabled?: boolean;
};

export function DateTimeCard({ disabled }: Props) {
  const { t } = useTranslation();

  return (
    <Card title={t('adminPromotions.schedule')}>
      <FormGrid columns={2}>
        <FormField name="startsAt" label={t('adminPromotions.startsAt')}>
          <Input type="datetime-local" disabled={disabled} />
        </FormField>
        <FormField name="endsAt" label={t('adminPromotions.endsAt')}>
          <Input type="datetime-local" disabled={disabled} />
        </FormField>
      </FormGrid>
    </Card>
  );
}
