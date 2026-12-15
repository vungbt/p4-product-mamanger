import {
  Badge,
  Button,
  Card,
  type ColumnDef,
  type CurrencyCode,
  DataTable,
  Icon,
  IconButton,
  Input,
  useDebouncedCallback,
  useFormatters,
} from '@itclabs/react-ui';
import {
  keepPreviousData,
  useGetAdminSettingsShop,
  useGetAdminShippingMethods,
} from '@p4/api-sdk/react';
import type { GetAdminShippingMethodsResponse } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PAGE_SIZE_OPTIONS, SEARCH_DEBOUNCE_MS } from '@/constants/list';
import ShippingMethodDialog from './shipping-method-dialog';

type ShippingMethod = GetAdminShippingMethodsResponse['data'][number];

export default function ShippingMethodsSection() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [editing, setEditing] = useState<
    { mode: 'create' } | { mode: 'edit'; method: ShippingMethod } | null
  >(null);
  const { formatCurrency } = useFormatters();
  const shopQuery = useGetAdminSettingsShop();
  const currency = (shopQuery.data?.data.currency ?? 'VND') as CurrencyCode;

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setAppliedSearch(value);
    setPage(1);
  }, SEARCH_DEBOUNCE_MS);

  const query = useGetAdminShippingMethods(
    { params: { query: { page, pageSize, q: appliedSearch || undefined } } },
    { placeholderData: keepPreviousData },
  );

  const rows = query.data?.data ?? [];
  const total = query.data?.meta.total ?? 0;

  const columns: ColumnDef<ShippingMethod, unknown>[] = [
    { accessorKey: 'name', header: t('adminSettings.shippingName'), enableHiding: false },
    {
      accessorKey: 'fee',
      header: t('adminSettings.shippingFee'),
      cell: ({ row }) => formatCurrency(row.original.fee, currency),
    },
    {
      accessorKey: 'freeAbove',
      header: t('adminSettings.shippingFreeAbove'),
      cell: ({ row }) =>
        row.original.freeAbove != null ? formatCurrency(row.original.freeAbove, currency) : '—',
    },
    {
      accessorKey: 'cities',
      header: t('adminSettings.shippingCities'),
      cell: ({ row }) => {
        const cities = row.original.cities;
        return !cities.length || (cities.length === 1 && cities[0] === '*')
          ? t('adminSettings.shippingNationwide')
          : cities.join(', ');
      },
    },
    {
      accessorKey: 'codEnabled',
      header: t('adminSettings.shippingCod'),
      cell: ({ row }) => (
        <Badge tone={row.original.codEnabled ? 'success' : 'neutral'}>
          {row.original.codEnabled ? 'COD' : '—'}
        </Badge>
      ),
    },
    {
      accessorKey: 'active',
      header: t('adminSettings.shippingActive'),
      cell: ({ row }) => (
        <Badge tone={row.original.active ? 'success' : 'neutral'}>
          {t(
            row.original.active ? 'adminSettings.shippingActive' : 'adminSettings.shippingInactive',
          )}
        </Badge>
      ),
    },
    {
      id: 'actions',
      header: t('adminSettings.shippingActions'),
      enableSorting: false,
      enableHiding: false,
      cell: ({ row }) => (
        <div className="flex justify-end">
          <IconButton
            icon="edit"
            variant="ghost"
            size="sm"
            label={`${t('adminSettings.shippingEdit')}: ${row.original.name}`}
            onClick={() => setEditing({ mode: 'edit', method: row.original })}
          />
        </div>
      ),
    },
  ];

  return (
    <Card
      title={t('adminSettings.shippingTitle')}
      action={
        <Button onClick={() => setEditing({ mode: 'create' })}>
          <Icon name="plus" />
          {t('adminSettings.shippingAdd')}
        </Button>
      }
    >
      <div className="mb-4 max-w-sm">
        <Input
          value={search}
          placeholder={t('adminSettings.shippingSearch')}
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

      <DataTable<ShippingMethod>
        mode="server"
        rows={rows}
        rowId={(row) => row.id}
        caption={t('adminSettings.shippingTitle')}
        columns={columns}
        rowCount={total}
        state={{ pagination: { pageIndex: page - 1, pageSize }, sorting: [] }}
        onStateChange={(next) => {
          setPage(next.pagination.pageIndex + 1);
          setPageSize(next.pagination.pageSize);
        }}
        pageSizeOptions={PAGE_SIZE_OPTIONS}
        loading={query.isLoading}
        error={query.isError ? t('adminSettings.loadError') : undefined}
        onRetry={() => void query.refetch()}
        emptyText={t('adminSettings.shippingEmpty')}
      />

      {editing !== null && (
        <ShippingMethodDialog
          method={editing.mode === 'create' ? null : editing.method}
          onClose={() => setEditing(null)}
        />
      )}
    </Card>
  );
}
