import {
  Alert,
  Button,
  Card,
  cn,
  EmptyState,
  OptionGroup,
  Pagination,
  Skeleton,
} from '@itclabs/react-ui';
import { ProductCard } from '@p4/blocks';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/constants';
import AppliedFilters from '@/modules/storefront/shop/components/applied-filters';
import FilterPanel from '@/modules/storefront/shop/components/filter-panel';
import FilterSheet from '@/modules/storefront/shop/components/filter-sheet';
import ShopToolbar from '@/modules/storefront/shop/components/shop-toolbar';
import useShopPage, { countFilters } from '@/modules/storefront/shop/hooks/use-shop-page';
import { facetOptions } from '@/utils/facet-options';

const PRODUCT_GRID = 'grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4';

function ShopSkeleton() {
  return (
    <div className={PRODUCT_GRID}>
      {['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'].map((key) => (
        <Skeleton key={key} className="aspect-3/4 w-full rounded-panel" />
      ))}
    </div>
  );
}

export default function ShopPage() {
  const { t } = useTranslation();

  const [filtersOpen, setFiltersOpen] = useState(false);

  const {
    params,
    filters,
    products,
    total,
    totalPages,
    facets,
    categories,
    hasFilters,
    loading,
    refreshing,
    error,
    facetsError,
    retryFacets,
    refresh,
    updateFilters,
    changeSort,
    changePage,
    clearAllFilters,
  } = useShopPage();

  const categoryChips = facetOptions(
    (facets?.categories ?? []).map((item) => ({
      value: item.id,
      label: item.name,
      count: item.count,
    })),
    filters.categoryId,
    {
      labelOf: (id) =>
        categories.find((category) => category.id === id)?.name ?? t('storefront.shop.category'),
    },
  );

  return (
    <div className="grid gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-heading font-bold text-ink">{t('storefront.shop.title')}</h1>
        <p className="text-ui-sm text-muted lg:hidden">
          {t('storefront.shop.resultCount', { count: total })}
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <aside className="hidden lg:sticky lg:top-4 lg:block">
          <Card title={t('storefront.shop.filters')}>
            <FilterPanel
              filters={filters}
              facets={facets}
              categories={categories}
              onChange={updateFilters}
            />
          </Card>
        </aside>

        <section className="grid min-w-0 gap-4" aria-label={t('storefront.shop.results')}>
          {categoryChips.length > 0 ? (
            <OptionGroup
              multiple
              label={t('storefront.shop.category')}
              variant="chip"
              size="sm"
              options={categoryChips}
              value={filters.categoryId ?? []}
              classNames={{
                root: 'lg:hidden',
                label: 'sr-only',
                group: 'flex-nowrap overflow-x-auto pb-1',
                option: 'shrink-0 whitespace-nowrap',
              }}
              onValueChange={(categoryId) => updateFilters({ categoryId })}
            />
          ) : null}

          <ShopToolbar
            total={total}
            sortBy={params.sortBy}
            sortOrder={params.sortOrder}
            page={params.page}
            totalPages={totalPages}
            filterCount={countFilters(filters)}
            onSortChange={changeSort}
            onPageChange={changePage}
            onOpenFilters={() => setFiltersOpen(true)}
          />

          <AppliedFilters
            filters={filters}
            q={params.q}
            categories={categories}
            onUpdate={updateFilters}
            onClearAll={clearAllFilters}
          />

          {facetsError ? (
            <Alert
              tone="warning"
              action={
                <Button size="sm" variant="secondary" onClick={retryFacets}>
                  {t('common.retry')}
                </Button>
              }
            >
              {facetsError}
            </Alert>
          ) : null}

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
            <EmptyState
              icon={hasFilters ? 'search' : 'store'}
              title={t(
                hasFilters ? 'storefront.shop.noMatchesTitle' : 'storefront.shop.emptyTitle',
              )}
              description={t(
                hasFilters
                  ? 'storefront.shop.noMatchesDescription'
                  : 'storefront.shop.emptyDescription',
              )}
              action={
                hasFilters ? (
                  <Button size="sm" variant="secondary" onClick={clearAllFilters}>
                    {t('storefront.shop.clearAll')}
                  </Button>
                ) : undefined
              }
            />
          ) : (
            <div className="grid gap-6">
              <div
                aria-busy={refreshing}
                className={cn(PRODUCT_GRID, 'transition-opacity', refreshing && 'opacity-60')}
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
                <Pagination
                  className="justify-center"
                  aria-label={t('storefront.shop.pagination')}
                  pageIndex={params.page - 1}
                  pageCount={totalPages}
                  onPageChange={(pageIndex) => changePage(pageIndex + 1)}
                />
              ) : null}
            </div>
          )}
        </section>
      </div>

      <FilterSheet
        open={filtersOpen}
        filters={filters}
        q={params.q}
        categories={categories}
        onOpenChange={setFiltersOpen}
        onApply={updateFilters}
      />
    </div>
  );
}
