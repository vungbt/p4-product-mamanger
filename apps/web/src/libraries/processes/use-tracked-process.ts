import { toast } from '@itclabs/react-ui/toast';
import { usePostProcessesIdCancel } from '@p4/api-sdk/react';
import { ApiSdkError, getErrorMessage } from '@p4/api-sdk/shared';
import { ProcessApiError, useProcess } from '@p4/processes/browser';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PROCESS_POLL_MS } from '@/constants/constants';
import { useRealtime } from '@/libraries/realtime';
import { canCancelProcess, processDownload } from './process-status';

const DOWNLOAD_EXTENSIONS: Record<string, string> = {
  'text/csv': 'csv',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
};

function saveBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Follows one import, export or upload batch through the shared socket, falling back to polling
 * while the socket is down. Import, export and upload screens call this with the process ID they
 * received; none of them tracks progress on its own.
 */
export default function useTrackedProcess(id: string | null) {
  const { t } = useTranslation();

  const { processApi, processEvents, subscribeResync, connected } = useRealtime();

  const tracked = useProcess({
    id,
    api: processApi,
    events: processEvents,
    pollInterval: connected ? PROCESS_POLL_MS.live : PROCESS_POLL_MS.offline,
  });

  const cancel = usePostProcessesIdCancel();

  const [downloading, setDownloading] = useState(false);

  const [expiredAt, setExpiredAt] = useState<string | null>(null);

  const { process, refresh, accept } = tracked;

  useEffect(() => subscribeResync(refresh), [subscribeResync, refresh]);

  const download = process ? processDownload(process) : 'none';
  // The API also expires files early (cleanup); a 404 on download hides the button too.
  const downloadState =
    download === 'available' && expiredAt === process?.id ? 'expired' : download;

  const cancelProcess = async () => {
    if (!process) return;

    try {
      const result = await cancel.mutateAsync({
        params: { path: { id: process.id } },
        body: { expectedVersion: process.version },
      });

      accept(result.data);
      toast.success(t('processes.cancelled'));
    } catch (error) {
      if (error instanceof ApiSdkError && error.status === 409) {
        refresh();
        toast.error(t('processes.cancelConflict'));
        return;
      }

      toast.error(getErrorMessage(error, t('processes.cancelFailed')));
    }
  };

  const downloadFile = async () => {
    if (!process || downloadState !== 'available') return;

    setDownloading(true);
    try {
      const blob = await processApi.download(process.id);
      const extension = DOWNLOAD_EXTENSIONS[blob.type.split(';')[0] ?? ''] ?? 'csv';

      saveBlob(blob, `export-${process.id.slice(0, 8)}.${extension}`);
    } catch (error) {
      if (error instanceof ProcessApiError && error.status === 404) {
        setExpiredAt(process.id);
        toast.error(t('processes.downloadExpired'));
        return;
      }

      toast.error(t('processes.downloadFailed'));
    } finally {
      setDownloading(false);
    }
  };

  return {
    ...tracked,
    live: connected,
    canCancel: process ? canCancelProcess(process) : false,
    cancelling: cancel.isPending,
    cancelProcess,
    downloadState,
    downloading,
    downloadFile,
  };
}
