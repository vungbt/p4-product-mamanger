import { Alert, Button, cn, Drawer, EmptyState, Icon, Select, Skeleton } from '@itclabs/react-ui';
import { ProductCard } from '@p4/blocks';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/constants';
import ShopFilters from '@/modules/storefront/shop/components/shop-filters';
import useShopPage, {
  type ShopSortBy,
  type ShopSortOrder,
} from '@/modules/storefront/shop/hooks/use-shop-page';

type SortOption =
  | 'newest'
  | 'priceAsc'
  | 'priceDesc'
  | 'nameAsc'
  | 'nameDesc'
  | 'stockDesc'
  | 'stockAsc';

const SORT_MAP: Record<SortOption, { sortBy: ShopSortBy; sortOrder: ShopSortOrder }> = {
  newest: { sortBy: 'createdAt', sortOrder: 'desc' },
  priceAsc: { sortBy: 'price', sortOrder: 'asc' },
  priceDesc: { sortBy: 'price', sortOrder: 'desc' },
  nameAsc: { sortBy: 'name', sortOrder: 'asc' },
  nameDesc: { sortBy: 'name', sortOrder: 'desc' },
  stockDesc: { sortBy: 'stock', sortOrder: 'desc' },
  stockAsc: { sortBy: 'stock', sortOrder: 'asc' },
};

function getSortValue(sortBy: ShopSortBy, sortOrder: ShopSortOrder): SortOption {
  const options: SortOption[] = [
    'newest',
    'priceAsc',
    'priceDesc',
    'nameAsc',
    'nameDesc',
    'stockDesc',
    'stockAsc',
  ];
  const matched = options.find(
    (option) => SORT_MAP[option].sortBy === sortBy && SORT_MAP[option].sortOrder === sortOrder,
  );

  return matched ?? 'newest';
}

function ShopSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {['p1', 'p2', 'p3', 'p4', 'p5', 'p6'].map((key) => (
        <Skeleton key={key} className="aspect-3/4 w-full rounded-panel" />
      ))}
    </div>
  );
}

export default function ShopPage() {
  const { t } = useTranslation();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const {
    params,
    products,
    meta,
    facets,
    invalidFilters,
    hasFilters,
    loading,
    refreshing,
    error,
    facetsError,
    retryFacets,
    refresh,
    updateFilters,
    changePage,
    clearAllFilters,
    clearInvalidFilters,
  } = useShopPage();

  const sortValue = getSortValue(params.sortBy, params.sortOrder);

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'newest', label: t('storefront.shop.sortNewest') },
    { value: 'priceAsc', label: t('storefront.shop.sortPriceAsc') },
    { value: 'priceDesc', label: t('storefront.shop.sortPriceDesc') },
    { value: 'nameAsc', label: t('storefront.shop.sortNameAsc') },
    { value: 'nameDesc', label: t('storefront.shop.sortNameDesc') },
    { value: 'stockDesc', label: t('storefront.shop.sortStockDesc') },
    { value: 'stockAsc', label: t('storefront.shop.sortStockAsc') },
  ];

  const filterProps = {
    facets,
    categoryId: params.categoryId,
    color: params.color,
    size: params.size,
    availability: params.availability,
    minPrice: params.minPrice,
    maxPrice: params.maxPrice,
    hasFilters,
    facetsError,
    onRetryFacets: retryFacets,
    onUpdate: updateFilters,
    onClearAll: clearAllFilters,
  };

  const hasInvalidFilter = invalidFilters.color || invalidFilters.size;
  const currentPage = params.page;
  const totalPages = meta?.totalPages ?? 1;

  return (
    <div className="grid gap-6" aria-busy={loading || refreshing}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid gap-1">
          <h1 className="text-heading font-bold text-ink">{t('storefront.shop.title')}</h1>
          <p className="text-ui-sm text-muted">
            {t('storefront.shop.resultCount', { count: meta?.total ?? products.length })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            className="lg:hidden"
            onClick={() => setMobileFiltersOpen(true)}
          >
            <Icon name="filter" size={16} />
            {t('storefront.shop.filters')}
          </Button>
          <Select
            aria-label={t('storefront.shop.sortLabel')}
            rootClassName="w-full sm:w-48"
            size="sm"
            searchable={false}
            clearable={false}
            value={sortValue}
            options={sortOptions}
            onValueChange={(value) => {
              if (!value) return;

              const selected = sortOptions.find((option) => option.value === value);

              if (selected) updateFilters(SORT_MAP[selected.value]);
            }}
          />
        </div>
      </div>

      {hasInvalidFilter ? (
        <Alert
          tone="warning"
          action={
            <Button size="sm" variant="secondary" onClick={clearInvalidFilters}>
              {t('storefront.shop.clearInvalidFilters')}
            </Button>
          }
        >
          {t('storefront.shop.invalidFilterHint')}
        </Alert>
      ) : null}

      <div className="grid gap-8 lg:flex">
        <aside className="hidden lg:block lg:w-64 lg:shrink-0">
          <ShopFilters {...filterProps} />
        </aside>

        <div className="grid content-start gap-6 lg:min-w-0 lg:flex-1">
          {loading ? (
            <ShopSkeleton />
          ) : error ? (
            <Alert
              tone="danger"
              action={
                <Button size="sm" variant="secondary" onClick={refresh}>
                  {t('common.retry')}
                </Button>
              }
            >
              {error}
            </Alert>
          ) : products.length === 0 ? (
            hasFilters ? (
              <EmptyState
                icon="search"
                title={t('storefront.shop.noMatchesTitle')}
                description={t('storefront.shop.noMatchesDescription')}
                action={
                  <Button size="sm" variant="secondary" onClick={clearAllFilters}>
                    {t('storefront.shop.clearFilters')}
                  </Button>
                }
              />
            ) : (
              <EmptyState
                icon="store"
                title={t('storefront.shop.emptyTitle')}
                description={t('storefront.shop.emptyDescription')}
              />
            )
          ) : (
            <>
              <div
                className={cn(
                  'grid grid-cols-2 gap-4 transition-opacity md:grid-cols-3',
                  refreshing && 'opacity-60',
                )}
              >
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    className="min-w-0"
                    href={ROUTES.storefront.productDetail(product.slug)}
                    image={{
                      url: product.thumbnailUrl || product.thumbnail?.url || '',
                      alt: product.name,
                    }}
                    name={product.name}
                    category={product.category?.name}
                    price={product.price}
                    stock={product.stock}
                    hideActions
                  />
                ))}
              </div>

              {totalPages > 1 ? (
                <div className="flex items-center justify-between border-t border-line pt-4">
                  <span className="text-ui-sm text-muted">
                    {t('storefront.shop.pageOf', { page: currentPage, totalPages })}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={currentPage <= 1}
                      onClick={() => changePage(currentPage - 1)}
                    >
                      {t('storefront.shop.prevPage')}
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={currentPage >= totalPages}
                      onClick={() => changePage(currentPage + 1)}
                    >
                      {t('storefront.shop.nextPage')}
                    </Button>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>

      <Drawer
        open={mobileFiltersOpen}
        onOpenChange={setMobileFiltersOpen}
        side="left"
        title={t('storefront.shop.filters')}
      >
        <ShopFilters {...filterProps} />
      </Drawer>
    </div>
  );
}
