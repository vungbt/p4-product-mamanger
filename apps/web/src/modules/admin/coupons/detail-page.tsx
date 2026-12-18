import {
  Alert,
  Badge,
  Button,
  Card,
  type ColumnDef,
  DataTable,
  DateFormat,
  formatCurrency,
  Skeleton,
  type SortingState,
  useFormatters,
} from '@itclabs/react-ui';
import {
  keepPreviousData,
  useGetAdminCouponsId,
  useGetAdminCouponsIdRedemptions,
  useGetAdminSettingsShop,
} from '@p4/api-sdk/react';
import { type GetAdminCouponsIdRedemptionsResponse, getErrorMessage } from '@p4/api-sdk/shared';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '@/constants/constants';
import { PAGE_SIZE_OPTIONS } from '@/constants/list';
import { DetailPage } from '@/modules/admin/layout/detail-page';

type Redemption = GetAdminCouponsIdRedemptionsResponse['data'][number];

const STATUS_KEYS: Record<Redemption['status'], string> = {
  committed: 'adminPromotions.statusCommitted',
  reserved: 'adminPromotions.statusReserved',
  released: 'adminPromotions.statusReleased',
};

export default function AdminCouponDetailPage() {
  const { t } = useTranslation();
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const shopQuery = useGetAdminSettingsShop();
  const currency = shopQuery.data?.data.currency ?? 'VND';
  const { formatDate } = useFormatters();
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sorting, setSorting] = useState<SortingState>([]);

  const detailQuery = useGetAdminCouponsId({ params: { path: { id } } }, { enabled: Boolean(id) });

  const sort = sorting[0];
  const sortBy = sort?.id === 'createdAt' || sort?.id === 'amount' ? sort.id : undefined;

  const redemptionsQuery = useGetAdminCouponsIdRedemptions(
    {
      params: {
        path: { id },
        query: {
          page,
          pageSize,
          sortBy,
          sortOrder: sortBy ? (sort?.desc ? 'desc' : 'asc') : undefined,
        },
      },
    },
    { enabled: Boolean(id), placeholderData: keepPreviousData },
  );

  const coupon = detailQuery.data?.data;
  const rows = redemptionsQuery.data?.data ?? [];
  const total = redemptionsQuery.data?.meta.total ?? 0;

  const columns: ColumnDef<Redemption, unknown>[] = [
    {
      accessorKey: 'orderId',
      header: t('adminPromotions.redemptionOrder'),
      enableSorting: false,
      cell: ({ row }) => <span className="font-mono">{row.original.orderId.slice(0, 8)}</span>,
    },
    {
      accessorKey: 'userId',
      header: t('adminPromotions.redemptionUser'),
      enableSorting: false,
      cell: ({ row }) => <span className="font-mono">{row.original.userId.slice(0, 8)}</span>,
    },
    {
      accessorKey: 'amount',
      header: t('adminPromotions.redemptionAmount'),
      cell: ({ row }) => formatCurrency(row.original.amount, currency),
    },
    {
      accessorKey: 'status',
      header: t('adminPromotions.redemptionStatus'),
      enableSorting: false,
      cell: ({ row }) => (
        <Badge tone={row.original.status === 'committed' ? 'success' : 'neutral'}>
          {t(STATUS_KEYS[row.original.status])}
        </Badge>
      ),
    },
    {
      accessorKey: 'createdAt',
      header: t('adminPromotions.redemptionTime'),
      cell: ({ row }) => formatDate(row.original.createdAt, DateFormat.DMY_TIME, { timeZone }),
    },
  ];

  return (
    <DetailPage
      title={coupon?.code ?? t('adminPromotions.couponDetailTitle')}
      meta={<span className="font-mono">{id.slice(0, 8)}</span>}
      back={{
        label: t('adminPromotions.backToCoupons'),
        onClick: () => navigate(ROUTES.admin.coupons),
      }}
    >
      {detailQuery.isPending ? (
        <Skeleton className="h-32 w-full" />
      ) : detailQuery.isError || !coupon ? (
        <Alert
          tone="danger"
          action={
            <Button size="sm" variant="secondary" onClick={() => void detailQuery.refetch()}>
              {t('adminPromotions.retry')}
            </Button>
          }
        >
          {getErrorMessage(detailQuery.error, t('adminPromotions.loadError'))}
        </Alert>
      ) : (
        <Card title={coupon.code}>
          <div className="grid gap-3 sm:grid-cols-4">
            <div>
              <p className="text-ui-sm text-muted">{t('adminPromotions.value')}</p>
              <p className="font-semibold">
                {coupon.type === 'percent'
                  ? `${coupon.value}%`
                  : formatCurrency(coupon.value, currency)}
              </p>
            </div>
            <div>
              <p className="text-ui-sm text-muted">{t('adminPromotions.couponQuota')}</p>
              <p className="font-semibold">
                {coupon.usedCount} / {coupon.usageLimit ?? t('adminPromotions.unlimited')}
              </p>
            </div>
            <div>
              <p className="text-ui-sm text-muted">{t('adminPromotions.perUserLimit')}</p>
              <p className="font-semibold">
                {coupon.perUserLimit ?? t('adminPromotions.unlimited')}
              </p>
            </div>
            <div>
              <p className="text-ui-sm text-muted">{t('adminPromotions.status')}</p>
              <Badge tone={coupon.isActive ? 'success' : 'neutral'}>
                {t(coupon.isActive ? 'adminPromotions.active' : 'adminPromotions.inactive')}
              </Badge>
            </div>
            <div>
              <p className="text-ui-sm text-muted">{t('adminPromotions.startsAt')}</p>
              <p className="font-semibold">
                {coupon.startsAt
                  ? formatDate(coupon.startsAt, DateFormat.DMY_TIME, { timeZone })
                  : '-'}
              </p>
            </div>
            <div>
              <p className="text-ui-sm text-muted">{t('adminPromotions.endsAt')}</p>
              <p className="font-semibold">
                {coupon.endsAt ? formatDate(coupon.endsAt, DateFormat.DMY_TIME, { timeZone }) : '-'}
              </p>
            </div>
          </div>
        </Card>
      )}

      <Card title={t('adminPromotions.redemptionsTitle')}>
        <DataTable<Redemption>
          mode="server"
          rows={rows}
          rowId={(row) => row.id}
          caption={t('adminPromotions.redemptionsTitle')}
          columns={columns}
          rowCount={total}
          state={{ pagination: { pageIndex: page - 1, pageSize }, sorting }}
          onStateChange={(next) => {
            setPage(next.pagination.pageIndex + 1);
            setPageSize(next.pagination.pageSize);
            setSorting(next.sorting);
          }}
          pageSizeOptions={PAGE_SIZE_OPTIONS}
          loading={redemptionsQuery.isLoading}
          error={redemptionsQuery.isError ? t('adminPromotions.loadError') : undefined}
          onRetry={() => void redemptionsQuery.refetch()}
          emptyText={t('adminPromotions.redemptionsEmpty')}
        />
      </Card>
    </DetailPage>
  );
}
