import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '@/constants/constants';
import ProcessCard from '@/libraries/processes/process-card';
import { DetailPage } from '@/modules/admin/layout/detail-page';
import ProcessItems from './components/process-items';

export default function AdminProcessDetailPage() {
  const { t } = useTranslation();

  const { id = '' } = useParams();

  const navigate = useNavigate();

  return (
    <DetailPage
      title={t('processes.detailTitle')}
      meta={<span className="font-mono">{id.slice(0, 8)}</span>}
      back={{
        label: t('processes.backToList'),
        onClick: () => navigate(ROUTES.admin.processes),
      }}
    >
      <ProcessCard id={id} />
      <ProcessItems id={id} />
    </DetailPage>
  );
}
