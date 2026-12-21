import {
  Badge,
  Button,
  type ColumnDef,
  DataTable,
  DateFormat,
  formatCurrency,
  IconButton,
  Input,
  Select,
  type SortingState,
  useDebouncedCallback,
  useFormatters,
} from '@itclabs/react-ui';
import { keepPreviousData, useGetAdminSettingsShop, useGetOrders } from '@p4/api-sdk/react';
import type { GetOrdersQuery, GetOrdersResponse } from '@p4/api-sdk/shared';
import type { OrderStatus, PaymentStatus, ShipmentStatus } from '@p4/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PAGE_SIZE_OPTIONS, ROUTES, SEARCH_DEBOUNCE_MS } from '@/constants/constants';

type Order = GetOrdersResponse['data'][number];

export default function AdminOrdersPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { formatDate } = useFormatters();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const shopQuery = useGetAdminSettingsShop();
  const currency = shopQuery.data?.data.currency ?? 'VND';

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [status, setStatus] = useState<OrderStatus>();
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>();
  const [shipmentStatus, setShipmentStatus] = useState<ShipmentStatus>();
  const [sorting, setSorting] = useState<SortingState>([]);

  const debouncedSearch = useDebouncedCallback((val: string) => {
    setAppliedSearch(val);
    setPage(1);
  }, SEARCH_DEBOUNCE_MS);

  const sort = sorting[0];
  const sortBy = sort?.id as GetOrdersQuery['sortBy'];

  const queryOrder = useGetOrders(
    {
      params: {
        query: {
          page,
          pageSize,
          q: appliedSearch || undefined,
          status,
          paymentStatus,
          shipmentStatus,
          sortBy,
          sortOrder: sortBy ? (sort?.desc ? 'desc' : 'asc') : undefined,
        },
      },
    },
    { placeholderData: keepPreviousData },
  );

  const handReset = () => {
    debouncedSearch.cancel();
    setSearch('');
    setAppliedSearch('');
    setPaymentStatus(undefined);
    setPaymentStatus(undefined);
    setShipmentStatus(undefined);
    setSorting([]);
    setPage(1);
  };

  const columns: ColumnDef<Order, unknown>[] = [
    {
      accessorKey: 'id',
      header: t('adminOrders.orderId'),
      cell: ({ row }) => (
        <Button
          type="button"
          className="font-mono font-semibold text-accent hover:underline"
          onClick={() => navigate(ROUTES.admin['order-detail'](row.original.id))}
        >
          {row.original.id.slice(0, 8)}
        </Button>
      ),
    },
    {
      accessorKey: 'useEmail',
      header: t('adminOrders.customer'),
    },
    {
      accessorKey: 'status',
      header: t('adminOrders.status'),
      cell: ({ row }) => {
        const current = row.original.lifecycleStatus ?? row.original.status;
        return (
          <Badge
            tone={
              current === 'completed' ? 'success' : current === 'cancelled' ? 'danger' : 'neutral'
            }
          >
            {t(`adminOrders.orderStatus.${current}`)}
          </Badge>
        );
      },
    },
    {
      id: 'paymentStatus',
      header: t('adminOrders.paymentStatus'),
      enableSorting: false,
      cell: ({ row }) => {
        const current = row.original.payment?.status;
        if (!current) return '-';
        return (
          <Badge
            tone={current === 'paid' ? 'success' : current === 'failed' ? 'danger' : 'neutral'}
          >
            {t(`adminOrders.paymentStatuses.${current}`)}
          </Badge>
        );
      },
    },
    {
      id: 'shipmentStatus',
      header: t('adminOrders.shipmentStatus'),
      enableSorting: false,
      cell: ({ row }) => {
        const current = row.original.shipment?.status;
        if (!current) return '-';
        return (
          <Badge
            tone={
              current === 'delivered' ? 'success' : current === 'cancelled' ? 'danger' : 'neutral'
            }
          >
            {t(`adminOrders.shipmentStatuses.${current}`)}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'total',
      header: t('adminOrders.total'),
      cell: ({ row }) => formatCurrency(row.original.total, row.original.currency ?? currency),
    },
    {
      accessorKey: 'createdAt',
      header: t('adminOrders.createdAt'),
      cell: ({ row }) => formatDate(row.original.createdAt, DateFormat.DMY_TIME, { timeZone }),
    },
    {
      id: 'actions',
      header: t('adminOrders.actions'),
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <div className="flex justify-end">
          <IconButton
            icon="view"
            variant="ghost"
            size="sm"
            label={`${t('adminOrders.viewDetail')}: ${row.original.id.slice(0, 8)}`}
            onClick={() => navigate(ROUTES.admin['order-detail'](row.original.id))}
          />
        </div>
      ),
    },
  ];
  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-full max-w-sm">
          <Input
            value={search}
            placeholder={t('adminOrders.search')}
            onChange={(e) => {
              const val = e.target.value;
              setSearch(val);
              if (val.trim()) debouncedSearch(val.trim());
              else {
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

        <div className="min-w-44">
          <Select
            searchable={false}
            clearable={false}
            value={status ?? 'all'}
            options={[
              { value: 'all', label: t('adminOrders.allStatuses') },
              { value: 'pending', label: t('adminOrders.orderStatus.pending') },
              { value: 'paid', label: t('adminOrders.orderStatus.paid') },
              { value: 'shipping', label: t('adminOrders.orderStatus.shipping') },
              { value: 'completed', label: t('adminOrders.orderStatus.completed') },
              { value: 'cancelled', label: t('adminOrders.orderStatus.cancelled') },
            ]}
            onValueChange={(val) => {
              setStatus(val === 'all' ? undefined : (val as OrderStatus));
              setPage(1);
            }}
          />
        </div>

        <div className="min-w-44">
          <Select
            searchable={false}
            clearable={false}
            value={paymentStatus ?? 'all'}
            options={[
              { value: 'all', label: t('adminOrders.allPayments') },
              { value: 'pending', label: t('adminOrders.paymentStatuses.pending') },
              { value: 'paid', label: t('adminOrders.paymentStatuses.paid') },
              { value: 'failed', label: t('adminOrders.paymentStatuses.failed') },
            ]}
            onValueChange={(val) => {
              setPaymentStatus(val === 'all' ? undefined : (val as PaymentStatus));
              setPage(1);
            }}
          />
        </div>

        <div className="w-44">
          <Select
            searchable={false}
            clearable={false}
            value={shipmentStatus ?? 'all'}
            options={[
              { value: 'all', label: t('adminOrders.allShipments') },
              { value: 'pending', label: t('adminOrders.shipmentStatuses.pending') },
              { value: 'shipped', label: t('adminOrders.shipmentStatuses.shipped') },
              { value: 'delivered', label: t('adminOrders.shipmentStatuses.delivered') },
              { value: 'cancelled', label: t('adminOrders.shipmentStatuses.cancelled') },
            ]}
            onValueChange={(val) => {
              setShipmentStatus(val === 'all' ? undefined : (val as ShipmentStatus));
              setPage(1);
            }}
          />
        </div>

        <Button type="button" variant="secondary" onClick={handReset}>
          {t('adminOrders.reset')}
        </Button>
      </div>
      <DataTable<Order>
        mode="server"
        rows={queryOrder.data?.data ?? []}
        rowId={(row) => row.id}
        caption={t('adminOrders.title')}
        columns={columns}
        rowCount={queryOrder.data?.meta.total ?? 0}
        state={{ pagination: { pageIndex: page - 1, pageSize }, sorting }}
        onStateChange={(next) => {
          setPage(next.pagination.pageIndex + 1);
          setPageSize(next.pagination.pageSize);
          setSorting(next.sorting);
        }}
        pageSizeOptions={PAGE_SIZE_OPTIONS}
        loading={queryOrder.isLoading}
        error={queryOrder.isError ? t('adminOrders.loadError') : undefined}
        onRetry={() => void queryOrder.refetch()}
        emptyText={t('adminOrders.empty')}
      />
    </div>
  );
}
