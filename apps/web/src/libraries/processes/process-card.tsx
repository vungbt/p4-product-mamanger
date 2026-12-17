import {
  Alert,
  Button,
  Card,
  DescriptionList,
  EmptyState,
  Icon,
  Progress,
  type ProgressTone,
  Skeleton,
  StatusTag,
  Tag,
  useFormatters,
} from '@itclabs/react-ui';
import { DateFormat } from '@itclabs/react-ui/format';
import { ProcessApiError } from '@p4/processes/browser';
import type { ProcessState } from '@p4/processes/shared';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useConfirm } from '@/libraries/confirm';
import { useProcessKindLabels, useProcessStateOptions } from './process-status';
import useTrackedProcess from './use-tracked-process';

const PROGRESS_TONES: Record<ProcessState, ProgressTone> = {
  queued: 'brand',
  running: 'brand',
  awaiting_confirmation: 'warning',
  completed: 'success',
  completed_with_errors: 'warning',
  failed: 'danger',
  cancelled: 'warning',
};

/**
 * Live progress of one import, export or upload batch, with cancel and download. Screens that
 * start a process render this with the returned ID instead of tracking it themselves.
 */
export default function ProcessCard({ id, action }: { id: string; action?: ReactNode }) {
  const { t } = useTranslation();

  const confirm = useConfirm();

  const { formatDate, formatNumber } = useFormatters();

  const kindLabels = useProcessKindLabels();

  const stateOptions = useProcessStateOptions();

  const {
    process,
    error,
    refresh,
    live,
    canCancel,
    cancelling,
    cancelProcess,
    downloadState,
    downloading,
    downloadFile,
  } = useTrackedProcess(id);

  if (!process && error) {
    const notFound = error instanceof ProcessApiError && error.status === 404;

    return (
      <EmptyState
        variant={notFound ? 'not-found' : 'error'}
        headingLevel={2}
        title={t(notFound ? 'processes.notFound' : 'processes.loadFailed')}
        action={
          notFound ? undefined : (
            <Button variant="secondary" onClick={refresh}>
              <Icon name="refresh" />
              {t('processes.retry')}
            </Button>
          )
        }
      />
    );
  }

  if (!process) {
    return (
      <Card title={<Skeleton className="h-7 w-40" />} aria-busy="true">
        <Skeleton className="h-24 w-full" />
      </Card>
    );
  }

  const openCancel = () =>
    void confirm({
      title: t('processes.cancel'),
      description: t('processes.cancelConfirm'),
      tone: 'danger',
      confirmLabel: t('processes.cancel'),
      onConfirm: cancelProcess,
    });

  return (
    <Card
      title={
        <span className="flex flex-wrap items-center gap-2">
          {kindLabels[process.kind]}
          <StatusTag value={process.state} options={stateOptions} />
        </span>
      }
      description={
        <Tag size="sm" tone={live ? 'success' : 'neutral'} icon={live ? 'wifi' : 'refresh'}>
          {t(live ? 'processes.live' : 'processes.polling')}
        </Tag>
      }
      action={
        <div className="flex flex-wrap gap-2">
          {canCancel && (
            <Button variant="danger" size="sm" loading={cancelling} onClick={openCancel}>
              <Icon name="close" />
              {t('processes.cancel')}
            </Button>
          )}
          {downloadState === 'available' && (
            <Button size="sm" loading={downloading} onClick={() => void downloadFile()}>
              <Icon name="download" />
              {t('processes.download')}
            </Button>
          )}
          {action}
        </div>
      }
    >
      <div className="grid gap-4">
        <Progress
          label={t('processes.progress')}
          value={process.state === 'queued' ? null : process.progress}
          max={100}
          showValue
          tone={PROGRESS_TONES[process.state]}
          striped={process.state === 'running'}
        />
        {process.errorCode && (
          <Alert tone="danger" variant="inline" title={t('processes.failedTitle')}>
            {t('processes.errorCode', { code: process.errorCode })}
          </Alert>
        )}
        {downloadState === 'expired' && (
          <Alert tone="warning" variant="inline" title={t('processes.expiredTitle')}>
            {t('processes.expiredHint', {
              date: formatDate(process.expiresAt, DateFormat.DMY_TIME),
            })}
          </Alert>
        )}
        <DescriptionList
          columns={2}
          items={[
            {
              id: 'processed',
              label: t('processes.processed'),
              value: `${formatNumber(process.processed)} / ${formatNumber(process.total)}`,
            },
            {
              id: 'succeeded',
              label: t('processes.succeeded'),
              value: formatNumber(process.succeeded),
            },
            { id: 'failed', label: t('processes.failed'), value: formatNumber(process.failed) },
            {
              id: 'version',
              label: t('processes.version'),
              value: formatNumber(process.version),
            },
            {
              id: 'createdAt',
              label: t('processes.createdAt'),
              value: formatDate(process.createdAt, DateFormat.DMY_TIME),
            },
            {
              id: 'expiresAt',
              label: t('processes.expiresAt'),
              value: formatDate(process.expiresAt, DateFormat.DMY_TIME),
            },
          ]}
        />
      </div>
    </Card>
  );
}
