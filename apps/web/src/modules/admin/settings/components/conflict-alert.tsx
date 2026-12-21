import { Alert, Button } from '@itclabs/react-ui';
import { useTranslation } from 'react-i18next';

type Props = {
  loading: boolean;
  onReload: () => void;
};

export default function ConflictAlert({ loading, onReload }: Props) {
  const { t } = useTranslation();

  return (
    <Alert
      tone="warning"
      action={
        <Button type="button" size="sm" variant="secondary" loading={loading} onClick={onReload}>
          {t('adminSettings.reloadLatest')}
        </Button>
      }
    >
      {t('adminSettings.conflictWarning')}
    </Alert>
  );
}
