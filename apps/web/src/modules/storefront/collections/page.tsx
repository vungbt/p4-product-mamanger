import {
  Alert,
  Button,
  cn,
  EmptyState,
  Icon,
  Input,
  Select,
  Skeleton,
  UiImage,
  useDebouncedCallback,
} from '@itclabs/react-ui';
import { keepPreviousData, useGetCollections } from '@p4/api-sdk/react';
import { getErrorMessage } from '@p4/api-sdk/shared';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import * as v from 'valibot';
import { ROUTES } from '@/constants/constants';
import { SEARCH_DEBOUNCE_MS } from '@/constants/list';
import useQueryParam from '@/hooks/use-query-param';

type SortOption = 'newest' | 'oldest';

const SORT_PARAMS: Record<SortOption, { sortBy: 'createdAt'; sortOrder: 'asc' | 'desc' }> = {
  newest: { sortBy: 'createdAt', sortOrder: 'desc' },
  oldest: { sortBy: 'createdAt', sortOrder: 'asc' },
};

const collectionQuerySchema = v.object({
  q: v.optional(v.fallback(v.pipe(v.string(), v.trim(), v.maxLength(255)), '')),
  sort: v.optional(v.fallback(v.picklist(['newest', 'oldest']), 'newest'), 'newest'),
});

function CollectionsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {['c1', 'c2', 'c3', 'c4', 'c5', 'c6'].map((key) => (
        <div key={key} className="grid gap-3 rounded-panel border border-line bg-surface p-4">
          <Skeleton className="aspect-[16/9] w-full rounded-panel" />
          <Skeleton className="h-6 w-2/3" />
          <Skeleton className="h-4 w-1/3" />
        </div>
      ))}
    </div>
  );
}

export default function CollectionsPage() {
  const { t } = useTranslation();
  const [params, setQuery] = useQueryParam(collectionQuerySchema);
  const globalFilter = params.q ?? '';
  const sort = params.sort;
  const [search, setSearch] = useState(globalFilter);

  const applySearch = (value: string) => {
    setQuery({ q: value.trim() || undefined }, { replace: true });
  };

  const debouncedSearch = useDebouncedCallback(applySearch, SEARCH_DEBOUNCE_MS);

  useEffect(() => {
    debouncedSearch.cancel();
    setSearch(globalFilter);
  }, [globalFilter, debouncedSearch]);

  const changeSearch = (value: string) => {
    setSearch(value);

    if (value.trim()) debouncedSearch(value);
    else {
      debouncedSearch.cancel();
      applySearch('');
    }
  };

  const clearSearch = () => {
    debouncedSearch.cancel();
    setSearch('');
    applySearch('');
  };

  const { sortBy, sortOrder } = SORT_PARAMS[sort];
  const collectionsQuery = useGetCollections(
    {
      params: {
        query: {
          q: globalFilter || undefined,
          sortBy,
          sortOrder,
        },
      },
    },
    {
      placeholderData: keepPreviousData,
    },
  );

  const collections = useMemo(() => {
    const raw = collectionsQuery.data?.data ?? [];
    return raw.flatMap((entry) => {
      if (!('products' in entry) || !Array.isArray(entry.products)) return [];
      const activeProducts = entry.products.filter((product) => product.status === 'active');
      return activeProducts.length > 0 ? [{ ...entry, products: activeProducts }] : [];
    });
  }, [collectionsQuery.data]);

  const isRefreshing = collectionsQuery.isFetching && !collectionsQuery.isPending;
  const hasSearch = Boolean(globalFilter);

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'newest', label: t('storefront.collections.sortNewest') },
    { value: 'oldest', label: t('storefront.collections.sortOldest') },
  ];

  return (
    <div className="grid gap-6" aria-busy={collectionsQuery.isFetching}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid gap-1">
          <h1 className="text-heading font-bold text-ink">{t('storefront.collections.title')}</h1>
          <p className="text-ui-sm text-muted">{t('storefront.collections.subtitle')}</p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Input
            value={search}
            onChange={(event) => changeSearch(event.target.value)}
            placeholder={t('storefront.collections.searchPlaceholder')}
            aria-label={t('storefront.collections.searchPlaceholder')}
            className="w-full sm:w-64"
          />
          <Select
            aria-label={t('storefront.collections.title')}
            rootClassName="w-full sm:w-44"
            size="sm"
            searchable={false}
            clearable={false}
            value={sort}
            options={sortOptions}
            onValueChange={(value) => {
              if (value) setQuery({ sort: value as SortOption }, { replace: true });
            }}
          />
        </div>
      </div>

      {collectionsQuery.isPending ? (
        <CollectionsSkeleton />
      ) : collectionsQuery.isError ? (
        <Alert
          tone="danger"
          action={
            <Button size="sm" variant="secondary" onClick={() => void collectionsQuery.refetch()}>
              {t('common.retry')}
            </Button>
          }
        >
          {getErrorMessage(collectionsQuery.error, t('storefront.collections.loadFailed'))}
        </Alert>
      ) : collections.length === 0 ? (
        hasSearch ? (
          <EmptyState
            icon="search"
            title={t('storefront.collections.noMatchesTitle')}
            description={t('storefront.collections.noMatchesDescription')}
            action={
              <Button size="sm" variant="secondary" onClick={clearSearch}>
                {t('storefront.collections.clearSearch')}
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon="store"
            title={t('storefront.collections.emptyTitle')}
            description={t('storefront.collections.emptyDescription')}
            action={
              <Link to={ROUTES.storefront.shop}>
                <Button size="sm" variant="primary">
                  {t('storefront.home.shopNow')}
                  <Icon name="arrowRight" size={20} />
                </Button>
              </Link>
            }
          />
        )
      ) : (
        <div
          className={cn(
            'grid grid-cols-1 gap-4 transition-opacity sm:grid-cols-2 lg:grid-cols-3',
            isRefreshing && 'opacity-60',
          )}
        >
          {collections.map((collection) => {
            const cover = collection.products[0];
            const coverUrl = cover?.thumbnailUrl || cover?.thumbnail?.url || '';

            return (
              <Link
                key={collection.id}
                to={ROUTES.storefront.collectionDetail(collection.slug)}
                className="group grid gap-3 rounded-panel border border-line bg-surface p-4 transition-colors hover:border-ink/30"
              >
                <div className="overflow-hidden rounded-panel bg-canvas">
                  <UiImage
                    src={coverUrl}
                    alt={collection.title}
                    className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="grid gap-1">
                  <h2 className="text-body font-semibold text-ink">{collection.title}</h2>
                  <p className="text-ui-sm text-muted">
                    {t('storefront.collections.productCount', {
                      count: collection.products.length,
                    })}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
