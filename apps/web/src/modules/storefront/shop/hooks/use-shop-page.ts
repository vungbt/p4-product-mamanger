import { useDebouncedCallback } from '@itclabs/react-ui';
import { keepPreviousData, useGetProducts, useGetProductsFacets } from '@p4/api-sdk/react';
import { getErrorMessage, type operations } from '@p4/api-sdk/shared';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { DEFAULT_PAGE_SIZE, SEARCH_DEBOUNCE_MS } from '@/constants/list';
import useQueryParam from '@/hooks/use-query-param';

type ProductsQuery = NonNullable<operations['get_api_products']['parameters']['query']>;
export type ShopSortBy = NonNullable<ProductsQuery['sortBy']>;
export type ShopSortOrder = NonNullable<ProductsQuery['sortOrder']>;

const optionalPriceSchema = v.fallback(
  v.optional(v.pipe(v.string(), v.trim(), v.transform(Number), v.safeInteger(), v.minValue(0))),
  undefined,
);

const shopQuerySchema = v.object({
  page: v.optional(
    v.fallback(v.pipe(v.string(), v.transform(Number), v.safeInteger(), v.minValue(1)), 1),
    '1',
  ),
  pageSize: v.optional(
    v.fallback(
      v.pipe(v.string(), v.transform(Number), v.safeInteger(), v.minValue(1), v.maxValue(100)),
      DEFAULT_PAGE_SIZE,
    ),
    String(DEFAULT_PAGE_SIZE),
  ),
  q: v.optional(v.fallback(v.pipe(v.string(), v.trim(), v.maxLength(255)), '')),
  categoryId: v.fallback(v.optional(v.pipe(v.string(), v.uuid())), undefined),
  color: v.fallback(v.optional(v.pipe(v.string(), v.trim(), v.minLength(1))), undefined),
  size: v.fallback(v.optional(v.pipe(v.string(), v.trim(), v.minLength(1))), undefined),
  availability: v.fallback(v.optional(v.picklist(['in_stock', 'out_of_stock'])), undefined),
  minPrice: optionalPriceSchema,
  maxPrice: optionalPriceSchema,
  sortBy: v.optional(
    v.fallback(v.picklist(['name', 'price', 'stock', 'createdAt']), 'createdAt'),
    'createdAt',
  ),
  sortOrder: v.optional(v.fallback(v.picklist(['asc', 'desc']), 'desc'), 'desc'),
});

export default function useShopPage() {
  const { t } = useTranslation();
  const [params, setQuery] = useQueryParam(shopQuerySchema);
  const globalFilter = params.q ?? '';
  const [search, setSearch] = useState(globalFilter);
  const applySearch = (value: string) => {
    setQuery({ q: value.trim() || undefined, page: 1 }, { replace: true });
  };

  const debouncedSearch = useDebouncedCallback(applySearch, SEARCH_DEBOUNCE_MS);

  useEffect(() => {
    debouncedSearch.cancel();
    setSearch(globalFilter);
  }, [globalFilter, debouncedSearch]);

  const filterQuery: ProductsQuery = {
    q: globalFilter || undefined,
    categoryId: params.categoryId,
    color: params.color,
    size: params.size,
    availability: params.availability,
    minPrice: params.minPrice,
    maxPrice: params.maxPrice,
    sortBy: params.sortBy,
    sortOrder: params.sortOrder,
    page: params.page,
    pageSize: params.pageSize,
  };

  const ProductsQuery = useGetProducts(
    {
      params: { query: filterQuery },
    },
    { placeholderData: keepPreviousData },
  );

  const facetsQuery = useGetProductsFacets(
    { params: { query: filterQuery } },
    { placeholderData: keepPreviousData },
  );

  const facets = facetsQuery.data?.data;

  const invalidFilters = useMemo(() => {
    if (!facets || facetsQuery.isPlaceholderData) {
      return { color: false, size: false };
    }
    return {
      color: Boolean(params.color && !facets.colors.some((item) => item.value === params.color)),
      size: Boolean(params.size && !facets.sizes.some((item) => item.value === params.size)),
    };
  }, [facets, facetsQuery.isPlaceholderData, params.color, params.size]);

  const updateFilters = (next: Partial<v.InferOutput<typeof shopQuerySchema>>) => {
    setQuery({ ...next, page: 1 });
  };

  const clearAllFilters = () => {
    debouncedSearch.cancel();
    setSearch('');
    setQuery({
      q: undefined,
      categoryId: undefined,
      availability: undefined,
      color: undefined,
      size: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      page: 1,
    });
  };

  const clearInvalidFilters = () => {
    setQuery({
      color: invalidFilters.color ? undefined : params.color,
      size: invalidFilters.size ? undefined : params.size,
      page: 1,
    });
  };

  const hasFilters = Boolean(
    globalFilter ||
      params.categoryId ||
      params.color ||
      params.size ||
      params.availability ||
      params.minPrice !== undefined ||
      params.maxPrice !== undefined,
  );

  return {
    params,
    search,
    products: ProductsQuery.data?.data ?? [],
    meta: ProductsQuery.data?.meta,
    facets,
    invalidFilters,
    hasFilters,
    loading: ProductsQuery.isPending,
    refreshing: ProductsQuery.isFetching && !ProductsQuery.isPending,
    error: ProductsQuery.isError
      ? getErrorMessage(ProductsQuery.error, t('storefront.shop.loadFailed'))
      : undefined,
    refresh: () => {
      void ProductsQuery.refetch();
      void facetsQuery.refetch();
    },
    updateFilters,
    changePage: (page: number) => setQuery({ page }),
    clearAllFilters,
    clearInvalidFilters,
  };
}
