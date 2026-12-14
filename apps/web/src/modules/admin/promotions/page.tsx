import {
  Alert,
  Badge,
  Button,
  type ColumnDef,
  DataTable,
  Icon,
  IconButton,
  Input,
  Select,
  type SortingState,
} from '@itclabs/react-ui';
import { toast } from '@itclabs/react-ui/toast';
import { useCanAccess } from '@p4/ability/browser';
import {
  keepPreviousData,
  useGetAdminPromotions,
  usePatchAdminPromotionsId,
} from '@p4/api-sdk/react';
import { type GetAdminPromotionsIdResponse, getErrorMessage } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PAGE_SIZE_OPTIONS } from '@/constants/list';
import PromotionDialog from './components/promotion-dialog';
import { formatDiscountValue } from './utils';

type Promotion = GetAdminPromotionsIdResponse['data'];

export default function AdminPromotionsPage() {
  const { t } = useTranslation();
  const canWrite = useCanAccess('write', 'Promotion');

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'true' | 'false'>('all');
  const [sorting, setSorting] = useState<SortingState>([]);
  const [editing, setEditing] = useState<Promotion | null | 'new'>(null);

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
          q: search.trim() || undefined,
          isActive: activeFilter === 'all' ? undefined : activeFilter,
          sortBy,
          sortOrder: sortBy ? (sort?.desc ? 'desc' : 'asc') : undefined,
        },
      },
    },
    { placeholderData: keepPreviousData },
  );

  const toggleMutation = usePatchAdminPromotionsId();

  const handleToggleActive = async (item: Promotion) => {
    try {
      await toggleMutation.mutateAsync({
        params: { path: { id: item.id } },
        body: {
          name: item.name,
          type: item.type,
          value: item.value,
          minOrderAmount: item.minOrderAmount,
          maxDiscount: item.maxDiscount ?? undefined,
          priority: item.priority,
          isActive: !item.isActive,
          expectedVersion: item.version,
        },
      });
      toast.success(t('adminPromotions.saved'));
    } catch (error) {
      toast.error(getErrorMessage(error, t('adminPromotions.saveFailed')));
    }
  };

  const rows = query.data?.data ?? [];
  const total = query.data?.meta.total ?? 0;

  const columns: ColumnDef<Promotion, unknown>[] = [
    { accessorKey: 'name', header: t('adminPromotions.name'), enableHiding: false },
    {
      accessorKey: 'value',
      header: t('adminPromotions.value'),
      enableSorting: false,
      cell: ({ row }) => formatDiscountValue(row.original.type, row.original.value),
    },
    {
      accessorKey: 'minOrderAmount',
      header: t('adminPromotions.minOrderAmount'),
      enableSorting: false,
      cell: ({ row }) => `${row.original.minOrderAmount.toLocaleString('vi-VN')}đ`,
    },
    { accessorKey: 'priority', header: t('adminPromotions.priority') },
    {
      accessorKey: 'isActive',
      header: t('adminPromotions.isActive'),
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
            <Button
              size="sm"
              variant="secondary"
              disabled={toggleMutation.isPending}
              onClick={() => void handleToggleActive(row.original)}
            >
              {t(row.original.isActive ? 'adminPromotions.disable' : 'adminPromotions.enable')}
            </Button>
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
              setSearch(e.target.value);
              setPage(1);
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
