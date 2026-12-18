import { Alert, Button, Card } from '@itclabs/react-ui';
import { useTranslation } from 'react-i18next';

type Props = {
  title: string;
  onRetry: () => void;
};

export default function SectionLoadError({ title, onRetry }: Props) {
  const { t } = useTranslation();

  return (
    <Card title={title}>
      <Alert
        tone="danger"
        action={
          <Button size="sm" variant="secondary" onClick={onRetry}>
            {t('adminSettings.retry')}
          </Button>
        }
      >
        {t('adminSettings.loadError')}
      </Alert>
    </Card>
  );
}
