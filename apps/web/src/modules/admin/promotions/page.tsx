import {
  Alert,
  Badge,
  Button,
  type ColumnDef,
  DataTable,
  DateFormat,
  formatCurrency,
  Icon,
  IconButton,
  Input,
  Select,
  type SortingState,
  useDebouncedCallback,
  useFormatters,
} from '@itclabs/react-ui';
import { useCanAccess } from '@p4/ability/browser';
import {
  keepPreviousData,
  useGetAdminPromotions,
  useGetAdminSettingsShop,
} from '@p4/api-sdk/react';
import type { GetAdminPromotionsIdResponse } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PAGE_SIZE_OPTIONS, SEARCH_DEBOUNCE_MS } from '@/constants/list';
import PromotionDialog from './components/promotion-dialog';

type Promotion = GetAdminPromotionsIdResponse['data'];

export default function AdminPromotionsPage() {
  const { t } = useTranslation();
  const { formatDate } = useFormatters();
  const canWrite = useCanAccess('write', 'Promotion');

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'true' | 'false'>('all');
  const [sorting, setSorting] = useState<SortingState>([]);
  const [editing, setEditing] = useState<Promotion | null | 'new'>(null);
  const shopQuery = useGetAdminSettingsShop();
  const currency = shopQuery.data?.data.currency ?? 'VND';

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setAppliedSearch(value);
    setPage(1);
  }, SEARCH_DEBOUNCE_MS);

  const sort = sorting[0];
  const sortBy =
    sort?.id === 'name' || sort?.id === 'priority' || sort?.id === 'createdAt'
      ? sort.id
      : undefined;

  const query = useGetAdminPromotions(
    {
      params: {
        query: {
          page,
          pageSize,
          q: appliedSearch || undefined,
          isActive: activeFilter === 'all' ? undefined : activeFilter,
          sortBy,
          sortOrder: sortBy ? (sort?.desc ? 'desc' : 'asc') : undefined,
        },
      },
    },
    { placeholderData: keepPreviousData },
  );

  const rows = query.data?.data ?? [];
  const total = query.data?.meta.total ?? 0;

  const columns: ColumnDef<Promotion, unknown>[] = [
    { accessorKey: 'name', header: t('adminPromotions.name'), enableHiding: false },
    {
      accessorKey: 'value',
      header: t('adminPromotions.value'),
      enableSorting: false,
      cell: ({ row }) =>
        row.original.type === 'percent'
          ? `${row.original.value}%`
          : formatCurrency(row.original.value, currency),
    },
    {
      accessorKey: 'minOrderAmount',
      header: t('adminPromotions.minOrderAmount'),
      enableSorting: false,
      cell: ({ row }) => formatCurrency(row.original.minOrderAmount, currency),
    },
    {
      accessorKey: 'maxDiscount',
      header: t('adminPromotions.maxDiscount'),
      enableSorting: false,
      cell: ({ row }) =>
        row.original.maxDiscount != null
          ? formatCurrency(row.original?.maxDiscount ?? 0, currency)
          : '-',
    },
    { accessorKey: 'priority', header: t('adminPromotions.priority') },
    {
      accessorKey: 'schedule',
      header: t('adminPromotions.schedule'),
      enableSorting: false,
      cell: ({ row }) => {
        const { startsAt, endsAt } = row.original;
        if (!startsAt && !endsAt) return '-';
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const start = startsAt ? formatDate(startsAt, DateFormat.DMY_TIME, { timeZone }) : '...';
        const end = endsAt ? formatDate(endsAt, DateFormat.DMY_TIME, { timeZone }) : '...';
        return (
          <div className="flex flex-col">
            <span>{start}</span>
            <span>{end}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'status',
      header: t('adminPromotions.status'),
      enableSorting: false,
      cell: ({ row }) => (
        <Badge tone={row.original.isActive ? 'success' : 'neutral'}>
          {t(row.original.isActive ? 'adminPromotions.active' : 'adminPromotions.inactive')}
        </Badge>
      ),
    },
    {
      id: 'actions',
      header: t('adminPromotions.actions'),
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) =>
        canWrite ? (
          <div className="flex justify-end gap-1">
            <IconButton
              icon="edit"
              variant="ghost"
              size="sm"
              label={`${t('adminPromotions.edit')}: ${row.original.name}`}
              onClick={() => setEditing(row.original)}
            />
          </div>
        ) : null,
    },
  ];

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-heading-lg font-semibold">{t('adminPromotions.title')}</h1>
          <p className="text-ui-sm text-muted mt-1">{t('adminPromotions.subtitle')}</p>
        </div>
        {canWrite && (
          <Button onClick={() => setEditing('new')}>
            <Icon name="plus" />
            {t('adminPromotions.add')}
          </Button>
        )}
      </div>

      <Alert tone="info">{t('adminPromotions.singleOfferRule')}</Alert>

      <div className="flex flex-wrap items-center gap-3">
        <div className="w-full max-w-sm">
          <Input
            value={search}
            placeholder={t('adminPromotions.search')}
            onChange={(e) => {
              const value = e.target.value;
              setSearch(value);
              if (value.trim()) {
                debouncedSearch(value.trim());
              } else {
                debouncedSearch.cancel();
                setAppliedSearch('');
                setPage(1);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                debouncedSearch.cancel();
                setAppliedSearch(search.trim());
                setPage(1);
              }
            }}
          />
        </div>
        <div className="w-48">
          <Select
            searchable={false}
            clearable={false}
            value={activeFilter}
            options={[
              { value: 'all', label: t('adminPromotions.allStatus') },
              { value: 'true', label: t('adminPromotions.active') },
              { value: 'false', label: t('adminPromotions.inactive') },
            ]}
            onValueChange={(val) => {
              setActiveFilter((val as 'all' | 'true' | 'false') || 'all');
              setPage(1);
            }}
          />
        </div>
      </div>

      <DataTable<Promotion>
        mode="server"
        rows={rows}
        rowId={(row) => row.id}
        caption={t('adminPromotions.title')}
        columns={columns}
        rowCount={total}
        state={{ pagination: { pageIndex: page - 1, pageSize }, sorting }}
        onStateChange={(next) => {
          setPage(next.pagination.pageIndex + 1);
          setPageSize(next.pagination.pageSize);
          setSorting(next.sorting);
        }}
        pageSizeOptions={PAGE_SIZE_OPTIONS}
        loading={query.isLoading}
        error={query.isError ? t('adminPromotions.loadError') : undefined}
        onRetry={() => void query.refetch()}
        emptyText={t('adminPromotions.empty')}
      />

      {editing !== null && (
        <PromotionDialog
          promotion={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
