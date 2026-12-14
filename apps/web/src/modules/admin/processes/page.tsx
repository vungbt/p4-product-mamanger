import {
  type ColumnDef,
  DataTable,
  IconButton,
  Input,
  Progress,
  StatusTag,
  Tag,
  Tooltip,
  useFormatters,
} from '@itclabs/react-ui';
import { DateFormat } from '@itclabs/react-ui/format';
import type { ProcessSnapshot } from '@p4/processes/browser';
import { useTranslation } from 'react-i18next';
import { PAGE_SIZE_OPTIONS } from '@/constants/list';
import {
  processDownload,
  useProcessKindLabels,
  useProcessStateOptions,
} from '@/libraries/processes/process-status';
import useProcessPage from './hooks/use-process-page';

export default function AdminProcessesPage() {
  const { t } = useTranslation();

  const { formatDate, formatNumber } = useFormatters();

  const kindLabels = useProcessKindLabels();

  const stateOptions = useProcessStateOptions();

  const {
    rows,
    rowCount,
    state,
    search,
    hasFilters,
    hasAppliedFilters,
    loading,
    refreshing,
    error,
    changeTableState,
    changeSearch,
    clearSearch,
    resetOrRefresh,
    openDetails,
    retry,
  } = useProcessPage();

  const columns: ColumnDef<ProcessSnapshot, unknown>[] = [
    {
      accessorKey: 'kind',
      header: t('processes.kindLabel'),
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <span className="font-medium text-ink">{kindLabels[row.original.kind]}</span>
      ),
    },
    {
      accessorKey: 'state',
      header: t('processes.stateLabel'),
      enableSorting: false,
      cell: ({ row }) => <StatusTag value={row.original.state} options={stateOptions} />,
    },
    {
      accessorKey: 'progress',
      header: t('processes.progress'),
      enableSorting: false,
      cell: ({ row }) => (
        <div className="grid min-w-40 gap-1">
          <Progress
            size="sm"
            aria-label={t('processes.progress')}
            value={row.original.state === 'queued' ? null : row.original.progress}
            max={100}
          />
          <span className="text-ui-xs text-muted tabular-nums">
            {formatNumber(row.original.processed)} / {formatNumber(row.original.total)}
            {row.original.failed > 0 &&
              ` · ${t('processes.failedCount', { count: row.original.failed })}`}
          </span>
        </div>
      ),
    },
    {
      id: 'file',
      header: t('processes.file'),
      enableSorting: false,
      cell: ({ row }) => {
        const download = processDownload(row.original);

        if (download === 'none') return <span className="text-muted">—</span>;

        return (
          <Tag size="sm" tone={download === 'available' ? 'success' : 'neutral'}>
            {t(download === 'available' ? 'processes.fileReady' : 'processes.fileExpired')}
          </Tag>
        );
      },
    },
    {
      accessorKey: 'createdAt',
      header: t('processes.createdAt'),
      cell: ({ row }) => formatDate(row.original.createdAt, DateFormat.DMY_TIME),
    },
    {
      id: 'actions',
      header: t('processes.actions'),
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <div className="flex items-center justify-end">
          <Tooltip content={t('processes.details')}>
            <IconButton
              icon="view"
              variant="ghost"
              size="sm"
              className="bg-info-50 text-info-700 hover:bg-info-50 hover:text-info-700"
              label={`${t('processes.details')}: ${kindLabels[row.original.kind]}`}
              onClick={() => openDetails(row.original.id)}
            />
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <div className="grid gap-4">
      <p className="text-ui-sm text-muted">{t('processes.intro')}</p>
      <div className="overflow-hidden rounded-panel border border-line bg-surface shadow-panel">
        <div className="flex flex-wrap items-center gap-3 border-b border-line p-3">
          <Input
            aria-label={t('processes.search')}
            placeholder={t('processes.search')}
            icon="search"
            size="sm"
            rootClassName="w-full sm:w-72"
            value={search}
            onChange={(event) => changeSearch(event.target.value)}
            endAddon={
              search ? (
                <Tooltip content={t('processes.clearSearch')}>
                  <IconButton
                    icon="close"
                    variant="ghost"
                    size="sm"
                    label={t('processes.clearSearch')}
                    className="size-5 rounded p-0.5 text-muted hover:bg-hover-strong hover:text-ink [&_svg]:stroke-[1.5]"
                    iconClassName="size-4"
                    onClick={clearSearch}
                  />
                </Tooltip>
              ) : undefined
            }
          />
          <Tooltip content={t(hasFilters ? 'processes.clearFilters' : 'processes.refresh')}>
            <IconButton
              icon="refresh"
              variant="secondary"
              size="sm"
              label={t(hasFilters ? 'processes.clearFilters' : 'processes.refresh')}
              loading={refreshing && !hasFilters}
              onClick={resetOrRefresh}
            />
          </Tooltip>
        </div>
        <DataTable
          className="rounded-none border-0 shadow-none"
          classNames={{
            thead: 'bg-table-header text-ink',
            row: 'border-line',
            cell: 'align-middle',
          }}
          mode="server"
          rowCount={rowCount}
          rows={rows}
          loading={loading}
          error={error}
          onRetry={retry}
          emptyText={hasAppliedFilters ? t('processes.noMatches') : t('processes.empty')}
          columns={columns}
          rowId={(row) => row.id}
          caption={t('menu.admin-processes')}
          state={state}
          onStateChange={changeTableState}
          pageSizeOptions={PAGE_SIZE_OPTIONS}
        />
      </div>
    </div>
  );
}
