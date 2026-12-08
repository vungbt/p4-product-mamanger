import { Button, Icon, IconButton, Select } from '@itclabs/react-ui';
import { useTranslation } from 'react-i18next';
import type { ShopSortBy, ShopSortOrder } from '@/modules/storefront/shop/hooks/use-shop-page';

const SORT_OPTIONS: {
  value: string;
  labelKey: string;
  sortBy: ShopSortBy;
  sortOrder: ShopSortOrder;
}[] = [
  {
    value: 'newest',
    labelKey: 'storefront.shop.sortNewest',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },
  {
    value: 'priceAsc',
    labelKey: 'storefront.shop.sortPriceAsc',
    sortBy: 'price',
    sortOrder: 'asc',
  },
  {
    value: 'priceDesc',
    labelKey: 'storefront.shop.sortPriceDesc',
    sortBy: 'price',
    sortOrder: 'desc',
  },
  { value: 'nameAsc', labelKey: 'storefront.shop.sortNameAsc', sortBy: 'name', sortOrder: 'asc' },
  {
    value: 'nameDesc',
    labelKey: 'storefront.shop.sortNameDesc',
    sortBy: 'name',
    sortOrder: 'desc',
  },
  {
    value: 'stockDesc',
    labelKey: 'storefront.shop.sortStockDesc',
    sortBy: 'stock',
    sortOrder: 'desc',
  },
  {
    value: 'stockAsc',
    labelKey: 'storefront.shop.sortStockAsc',
    sortBy: 'stock',
    sortOrder: 'asc',
  },
];

type ShopToolbarProps = {
  total: number;
  sortBy: ShopSortBy;
  sortOrder: ShopSortOrder;
  page: number;
  totalPages: number;
  filterCount: number;
  onSortChange: (sortBy: ShopSortBy, sortOrder: ShopSortOrder) => void;
  onPageChange: (page: number) => void;
  onOpenFilters: () => void;
};

/**
 * Above the grid. Desktop: result count, sort and a compact "1/16 ‹ ›" pager (Shopee style).
 * Mobile: a sticky "Lọc (n) | Sắp xếp" bar so filters stay one tap away while scrolling.
 */
export default function ShopToolbar({
  total,
  sortBy,
  sortOrder,
  page,
  totalPages,
  filterCount,
  onSortChange,
  onPageChange,
  onOpenFilters,
}: ShopToolbarProps) {
  const { t } = useTranslation();

  const sortValue =
    SORT_OPTIONS.find((option) => option.sortBy === sortBy && option.sortOrder === sortOrder)
      ?.value ?? 'newest';

  const changeSort = (value: string | null) => {
    const selected = SORT_OPTIONS.find((option) => option.value === value);

    if (selected) onSortChange(selected.sortBy, selected.sortOrder);
  };

  return (
    <div className="sticky top-0 z-10 -mx-4 flex items-center gap-2 border-b border-line bg-canvas px-4 py-2 lg:static lg:mx-0 lg:rounded-panel lg:border lg:bg-surface lg:px-4">
      <Button size="sm" variant="secondary" className="lg:hidden" onClick={onOpenFilters}>
        <Icon name="filter" size={16} />
        {filterCount
          ? t('storefront.shop.filtersWithCount', { count: filterCount })
          : t('storefront.shop.filters')}
      </Button>

      <p className="hidden text-ui-sm text-muted lg:block">
        {t('storefront.shop.resultCount', { count: total })}
      </p>

      <Select
        aria-label={t('storefront.shop.sortLabel')}
        rootClassName="ml-auto w-44"
        size="sm"
        searchable={false}
        clearable={false}
        value={sortValue}
        options={SORT_OPTIONS.map((option) => ({ value: option.value, label: t(option.labelKey) }))}
        onValueChange={changeSort}
      />

      {totalPages > 1 ? (
        <div className="hidden items-center gap-1 lg:flex">
          <span className="px-1 text-ui-sm tabular-nums text-muted">
            {page}/{totalPages}
          </span>
          <IconButton
            size="sm"
            variant="secondary"
            icon="chevronLeft"
            label={t('storefront.shop.previousPage')}
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          />
          <IconButton
            size="sm"
            variant="secondary"
            icon="chevronRight"
            label={t('storefront.shop.nextPage')}
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
          />
        </div>
      ) : null}
    </div>
  );
}
