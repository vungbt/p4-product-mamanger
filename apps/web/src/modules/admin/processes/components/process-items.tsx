import {
  type ColumnDef,
  DataTable,
  IconButton,
  Input,
  Tag,
  type TagTone,
  Tooltip,
} from '@itclabs/react-ui';
import type { GetProcessesIdItemsResponse } from '@p4/api-sdk/shared';
import { useTranslation } from 'react-i18next';
import { PAGE_SIZE_OPTIONS } from '@/constants/list';
import { DetailSection } from '@/modules/admin/layout/detail-page';
import useProcessItems from '@/modules/admin/processes/hooks/use-process-items';

type ProcessItem = GetProcessesIdItemsResponse['data'][number];

const ITEM_STATES: Record<ProcessItem['state'], { tone: TagTone; label: string }> = {
  valid: { tone: 'info', label: 'processes.itemState.valid' },
  invalid: { tone: 'danger', label: 'processes.itemState.invalid' },
  applied: { tone: 'success', label: 'processes.itemState.applied' },
  failed: { tone: 'danger', label: 'processes.itemState.failed' },
};

/** Row-level results and errors of one process, paged and searched on the server. */
export default function ProcessItems({ id }: { id: string }) {
  const { t } = useTranslation();

  const {
    rows,
    rowCount,
    state,
    search,
    hasAppliedFilters,
    loading,
    error,
    changeTableState,
    changeSearch,
    clearSearch,
    retry,
  } = useProcessItems(id);

  const columns: ColumnDef<ProcessItem, unknown>[] = [
    {
      accessorKey: 'index',
      header: t('processes.itemIndex'),
      enableHiding: false,
      cell: ({ row }) => <span className="tabular-nums">{row.original.index}</span>,
    },
    {
      accessorKey: 'state',
      header: t('processes.stateLabel'),
      cell: ({ row }) => {
        const itemState = ITEM_STATES[row.original.state];

        return (
          <Tag size="sm" tone={itemState.tone}>
            {t(itemState.label)}
          </Tag>
        );
      },
    },
    {
      id: 'issues',
      header: t('processes.issues'),
      enableSorting: false,
      cell: ({ row }) =>
        row.original.issues.length ? (
          <ul className="grid gap-1 text-ui-sm text-danger-700">
            {row.original.issues.map((issue) => (
              <li key={`${issue.code}-${issue.field ?? ''}-${issue.fileName ?? ''}`}>
                {issue.field && <span className="font-medium">{issue.field}: </span>}
                {issue.fileName && <span className="font-medium">{issue.fileName}: </span>}
                {issue.message}
              </li>
            ))}
          </ul>
        ) : (
          <span className="text-muted">—</span>
        ),
    },
    {
      id: 'data',
      header: t('processes.itemData'),
      enableSorting: false,
      cell: ({ row }) => {
        const text = JSON.stringify(row.original.data);

        return (
          <span className="block max-w-sm truncate font-mono text-ui-xs text-muted" title={text}>
            {text}
          </span>
        );
      },
    },
  ];

  return (
    <DetailSection title={t('processes.items')} description={t('processes.itemsHint')} flush>
      <div className="flex flex-wrap items-center gap-3 border-y border-line p-3">
        <Input
          aria-label={t('processes.searchItems')}
          placeholder={t('processes.searchItems')}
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
      </div>
      <DataTable
        className="rounded-none border-0 shadow-none"
        classNames={{ thead: 'bg-table-header text-ink', row: 'border-line', cell: 'align-top' }}
        mode="server"
        rowCount={rowCount}
        rows={rows}
        loading={loading}
        error={error}
        onRetry={retry}
        emptyText={hasAppliedFilters ? t('processes.noMatches') : t('processes.itemsEmpty')}
        columns={columns}
        rowId={(row) => String(row.index)}
        caption={t('processes.items')}
        state={state}
        onStateChange={changeTableState}
        pageSizeOptions={PAGE_SIZE_OPTIONS}
      />
    </DetailSection>
  );
}
