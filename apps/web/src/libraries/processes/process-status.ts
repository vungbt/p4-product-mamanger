import type { StatusOption, TagTone } from '@itclabs/react-ui';
import type { ProcessKind, ProcessSnapshot, ProcessState } from '@p4/processes/shared';
import { useTranslation } from 'react-i18next';

/** States the API still accepts `POST /processes/{id}/cancel` for. */
const CANCELLABLE: ProcessState[] = ['queued', 'running', 'awaiting_confirmation'];

export const PROCESS_STATE_TONES: Record<ProcessState, TagTone> = {
  queued: 'neutral',
  running: 'info',
  awaiting_confirmation: 'warning',
  completed: 'success',
  completed_with_errors: 'warning',
  failed: 'danger',
  cancelled: 'neutral',
};

export function useProcessStateOptions(): StatusOption<ProcessState>[] {
  const { t } = useTranslation();

  return [
    { value: 'queued', label: t('processes.state.queued'), tone: PROCESS_STATE_TONES.queued },
    { value: 'running', label: t('processes.state.running'), tone: PROCESS_STATE_TONES.running },
    {
      value: 'awaiting_confirmation',
      label: t('processes.state.awaiting_confirmation'),
      tone: PROCESS_STATE_TONES.awaiting_confirmation,
    },
    {
      value: 'completed',
      label: t('processes.state.completed'),
      tone: PROCESS_STATE_TONES.completed,
    },
    {
      value: 'completed_with_errors',
      label: t('processes.state.completed_with_errors'),
      tone: PROCESS_STATE_TONES.completed_with_errors,
    },
    { value: 'failed', label: t('processes.state.failed'), tone: PROCESS_STATE_TONES.failed },
    {
      value: 'cancelled',
      label: t('processes.state.cancelled'),
      tone: PROCESS_STATE_TONES.cancelled,
    },
  ];
}

export function useProcessKindLabels(): Record<ProcessKind, string> {
  const { t } = useTranslation();

  return {
    'data.import': t('processes.kind.import'),
    'data.export': t('processes.kind.export'),
    'media.batch': t('processes.kind.media'),
  };
}

export function canCancelProcess(process: Pick<ProcessSnapshot, 'state'>) {
  return CANCELLABLE.includes(process.state);
}

/**
 * Only a completed export has a file. `expired` hides the download button: the API answers 404
 * once `expiresAt` has passed.
 */
export function processDownload(
  process: Pick<ProcessSnapshot, 'kind' | 'state' | 'expiresAt'>,
  now = Date.now(),
): 'none' | 'available' | 'expired' {
  if (process.kind !== 'data.export' || process.state !== 'completed') return 'none';

  return Date.parse(process.expiresAt) > now ? 'available' : 'expired';
}
