import {
  Badge,
  Button,
  type ColumnDef,
  DataTable,
  formatCurrency,
  Icon,
  IconButton,
  Input,
  Select,
  type SortingState,
  useDebouncedCallback,
} from '@itclabs/react-ui';
import { toast } from '@itclabs/react-ui/toast';
import { useCanAccess } from '@p4/ability/browser';
import {
  keepPreviousData,
  useDeleteCouponsId,
  useGetAdminSettingsShop,
  useGetCoupons,
} from '@p4/api-sdk/react';
import { type GetCouponsQuery, type GetCouponsResponse, getErrorMessage } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/constants';
import { PAGE_SIZE_OPTIONS, SEARCH_DEBOUNCE_MS } from '@/constants/list';
import { useConfirm } from '@/libraries/confirm';
import CouponDialog from './components/coupon-dialog';

type Coupon = GetCouponsResponse['data'][number];

type CouponSortBy = NonNullable<GetCouponsQuery['sortBy']>;
const COUPON_SORT_FIELDS: readonly CouponSortBy[] = ['code', 'usedCount', 'createdAt'];

export default function AdminCouponsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const confirm = useConfirm();
  const canWrite = useCanAccess('write', 'Promotion');
  const shopQuery = useGetAdminSettingsShop();
  const currency = shopQuery.data?.data.currency ?? 'VND';

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'true' | 'false'>('all');
  const [sorting, setSorting] = useState<SortingState>([]);
  const [editing, setEditing] = useState<Coupon | null | 'new'>(null);

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setAppliedSearch(value);
    setPage(1);
  }, SEARCH_DEBOUNCE_MS);

  const sort = sorting[0];
  const sortBy = COUPON_SORT_FIELDS.find((field) => field === sort?.id);
  const query = useGetCoupons(
    {
      params: {
        query: {
          page,
          pageSize,
          q: appliedSearch.trim() || undefined,
          isActive: activeFilter === 'all' ? undefined : activeFilter,
          sortBy,
          sortOrder: sortBy ? (sort?.desc ? 'desc' : 'asc') : undefined,
        },
      },
    },
    { placeholderData: keepPreviousData },
  );

  const deleteMutation = useDeleteCouponsId();

  const handleDelete = (item: Coupon) => {
    void confirm({
      title: t('adminPromotions.couponDelete'),
      description: t('adminPromotions.couponDeleteConfirm', { code: item.code }),
      tone: 'danger',
      confirmLabel: t('adminPromotions.couponDelete'),
      onConfirm: async () => {
        try {
          await deleteMutation.mutateAsync({ params: { path: { id: item.id } } });
          toast.success(t('adminPromotions.couponDeleted'));
        } catch (error) {
          toast.error(getErrorMessage(error, t('adminPromotions.couponDeleteFailed')));
        }
      },
    });
  };

  const rows = query.data?.data ?? [];
  const total = query.data?.meta?.total ?? rows.length;

  const columns: ColumnDef<Coupon, unknown>[] = [
    {
      accessorKey: 'code',
      header: t('adminPromotions.couponCode'),
      enableHiding: false,
      cell: ({ row }) => (
        <button
          type="button"
          className="font-mono font-semibold text-accent hover:underline"
          onClick={() => navigate(ROUTES.admin['coupon-detail'](row.original.id))}
        >
          {row.original.code}
        </button>
      ),
    },
    {
      accessorKey: 'value',
      header: t('adminPromotions.value'),
      cell: ({ row }) =>
        row.original.type === 'percent'
          ? `${row.original.value}%`
          : formatCurrency(row.original.value, currency),
    },
    {
      accessorKey: 'usedCount',
      header: t('adminPromotions.couponQuota'),
      cell: ({ row }) =>
        `${row.original.usedCount} / ${row.original.usageLimit ?? t('adminPromotions.unlimited')}`,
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
      cell: ({ row }) => (
        <div className="flex justify-end gap-1">
          <IconButton
            icon="view"
            variant="ghost"
            size="sm"
            label={`${t('adminPromotions.couponDetailTitle')}: ${row.original.code}`}
            onClick={() => navigate(ROUTES.admin['coupon-detail'](row.original.id))}
          />
          {canWrite && (
            <>
              <IconButton
                icon="edit"
                variant="ghost"
                size="sm"
                label={`${t('adminPromotions.couponEdit')}: ${row.original.code}`}
                onClick={() => setEditing(row.original)}
              />
              <IconButton
                icon="delete"
                variant="ghost"
                size="sm"
                className="text-danger-700"
                label={`${t('adminPromotions.couponDelete')}: ${row.original.code}`}
                onClick={() => handleDelete(row.original)}
                disabled={!row.original.isActive}
              />
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-heading-lg font-semibold">{t('adminPromotions.couponsTitle')}</h1>
          <p className="text-ui-sm text-muted mt-1">{t('adminPromotions.couponsSubtitle')}</p>
        </div>
        {canWrite && (
          <Button onClick={() => setEditing('new')}>
            <Icon name="plus" />
            {t('adminPromotions.couponAdd')}
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="w-full max-w-sm">
          <Input
            value={search}
            placeholder={t('adminPromotions.couponSearch')}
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

      <DataTable<Coupon>
        mode="server"
        rows={rows}
        rowId={(row) => row.id}
        caption={t('adminPromotions.couponsTitle')}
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
        emptyText={t('adminPromotions.couponEmpty')}
      />

      {editing !== null && (
        <CouponDialog
          coupon={editing === 'new' ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
