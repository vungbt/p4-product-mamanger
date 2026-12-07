import {
  keepPreviousData,
  useCategories,
  useStorefrontProductFacets,
  useStorefrontProducts,
} from '@p4/api-sdk/react';
import {
  getErrorMessage,
  type StorefrontProductFacetsQuery,
  type StorefrontProductListQuery,
} from '@p4/api-sdk/shared';
import { PRODUCT_AVAILABILITY_VALUES, PRODUCT_SORT_FIELDS, SORT_ORDERS } from '@p4/shared';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import {
  OPTIONS_PAGE_SIZE,
  STOREFRONT_PAGE_SIZE,
  STOREFRONT_PAGE_SIZE_OPTIONS,
} from '@/constants/list';
import useQueryParam from '@/hooks/use-query-param';
import { queryListSchema } from '@/utils/query-schema';

export type ShopSortBy = NonNullable<StorefrontProductListQuery['sortBy']>;

export type ShopSortOrder = NonNullable<StorefrontProductListQuery['sortOrder']>;

type ShopAvailability = NonNullable<StorefrontProductListQuery['availability']>;

/** Filters the shopper controls; keys and value types come from the facets contract. */
export type ShopFilters = Pick<
  StorefrontProductFacetsQuery,
  'categoryId' | 'size' | 'color' | 'availability' | 'minPrice' | 'maxPrice' | 'minRating'
>;

export const EMPTY_FILTERS = {
  categoryId: undefined,
  size: undefined,
  color: undefined,
  availability: undefined,
  minPrice: undefined,
  maxPrice: undefined,
  minRating: undefined,
} satisfies Record<keyof ShopFilters, undefined>;

/** Rating thresholds offered in the filter ("from N stars"). */
export const RATING_OPTIONS = [4, 3] as const;

const optionalPriceSchema = v.fallback(
  v.optional(v.pipe(v.string(), v.trim(), v.regex(/^\d+$/), v.transform(Number), v.safeInteger())),
  undefined,
);

const attributeSchema = v.pipe(v.string(), v.trim(), v.minLength(1), v.maxLength(80));

// Runtime enums come from @p4/shared; `satisfies` fails the build when the API contract drops a value.
const shopQuerySchema = v.pipe(
  v.object({
    page: v.optional(
      v.fallback(
        v.pipe(
          v.string(),
          v.transform(Number),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(
            Math.floor(Number.MAX_SAFE_INTEGER / Math.max(...STOREFRONT_PAGE_SIZE_OPTIONS)),
          ),
        ),
        1,
      ),
      '1',
    ),
    pageSize: v.optional(
      v.fallback(
        v.pipe(
          v.string(),
          v.transform(Number),
          v.check((value) => STOREFRONT_PAGE_SIZE_OPTIONS.some((size) => size === value)),
        ),
        STOREFRONT_PAGE_SIZE,
      ),
      String(STOREFRONT_PAGE_SIZE),
    ),
    q: v.optional(v.fallback(v.pipe(v.string(), v.trim(), v.maxLength(255)), '')),
    categoryId: queryListSchema(v.pipe(v.string(), v.uuid())),
    size: queryListSchema(attributeSchema),
    color: queryListSchema(attributeSchema),
    availability: v.fallback(
      v.optional(v.picklist(PRODUCT_AVAILABILITY_VALUES satisfies readonly ShopAvailability[])),
      undefined,
    ),
    minPrice: optionalPriceSchema,
    maxPrice: optionalPriceSchema,
    minRating: v.fallback(
      v.optional(
        v.pipe(
          v.string(),
          v.transform(Number),
          v.check((value) => RATING_OPTIONS.some((rating) => rating === value)),
        ),
      ),
      undefined,
    ),
    sortBy: v.optional(
      v.fallback(v.picklist(PRODUCT_SORT_FIELDS satisfies readonly ShopSortBy[]), 'createdAt'),
      'createdAt',
    ),
    sortOrder: v.optional(
      v.fallback(v.picklist(SORT_ORDERS satisfies readonly ShopSortOrder[]), 'desc'),
      'desc',
    ),
  }),
  v.transform((data) =>
    data.minPrice !== undefined && data.maxPrice !== undefined && data.minPrice > data.maxPrice
      ? { ...data, minPrice: undefined, maxPrice: undefined }
      : data,
  ),
);

export type ShopParams = v.InferOutput<typeof shopQuerySchema>;

/** Number of applied filter values, as shown on the mobile "Lọc (n)" button. */
export function countFilters(filters: ShopFilters) {
  return [
    filters.categoryId?.length ?? 0,
    filters.size?.length ?? 0,
    filters.color?.length ?? 0,
    filters.availability ? 1 : 0,
    filters.minPrice !== undefined || filters.maxPrice !== undefined ? 1 : 0,
    filters.minRating !== undefined ? 1 : 0,
  ].reduce((sum, count) => sum + count, 0);
}

export default function useShopPage() {
  const { t } = useTranslation();

  const [params, setQuery] = useQueryParam(shopQuerySchema);

  const filters: ShopFilters = {
    categoryId: params.categoryId,
    size: params.size,
    color: params.color,
    availability: params.availability,
    minPrice: params.minPrice,
    maxPrice: params.maxPrice,
    minRating: params.minRating,
  };

  const facetQuery: StorefrontProductFacetsQuery = { ...filters, q: params.q || undefined };

  const productsQuery = useStorefrontProducts(
    {
      ...facetQuery,
      sortBy: params.sortBy,
      sortOrder: params.sortOrder,
      page: params.page,
      pageSize: params.pageSize,
    },
    { placeholderData: keepPreviousData },
  );

  // Each facet group ignores its own filter, so one request feeds every filter control.
  const facetsQuery = useStorefrontProductFacets(facetQuery, {
    placeholderData: keepPreviousData,
  });

  // Names for selected categories even when the current filters leave them without products.
  const categoriesQuery = useCategories({ pageSize: OPTIONS_PAGE_SIZE });

  const meta = productsQuery.data?.meta;
  const totalPages = Math.max(1, meta?.totalPages ?? 1);
  const settled = Boolean(meta) && !productsQuery.isPlaceholderData;
  const isClampingPage = settled && params.page > totalPages;

  useEffect(() => {
    if (isClampingPage) setQuery({ page: totalPages }, { replace: true });
  }, [isClampingPage, totalPages, setQuery]);

  const activeFilterCount = countFilters(filters) + (params.q ? 1 : 0);

  const updateFilters = (patch: ShopFilters & { q?: string }) => setQuery({ ...patch, page: 1 });

  const changeSort = (sortBy: ShopSortBy, sortOrder: ShopSortOrder) =>
    setQuery({ sortBy, sortOrder, page: 1 });

  const changePage = (page: number) => setQuery({ page });

  const clearAllFilters = () => updateFilters({ ...EMPTY_FILTERS, q: undefined });

  const refresh = () => {
    void productsQuery.refetch();
    void facetsQuery.refetch();
  };

  return {
    params,
    filters,
    products: productsQuery.data?.data ?? [],
    total: meta?.total ?? 0,
    totalPages,
    facets: facetsQuery.data?.data,
    categories: categoriesQuery.data?.data ?? [],
    activeFilterCount,
    hasFilters: activeFilterCount > 0,
    loading: productsQuery.isPending || isClampingPage,
    refreshing: productsQuery.isFetching && !productsQuery.isPending,
    error: productsQuery.isError
      ? getErrorMessage(productsQuery.error, t('storefront.shop.loadFailed'))
      : undefined,
    facetsError: facetsQuery.isError
      ? getErrorMessage(facetsQuery.error, t('storefront.shop.loadFailed'))
      : undefined,
    retryFacets: () => {
      void facetsQuery.refetch();
    },
    refresh,
    updateFilters,
    changeSort,
    changePage,
    clearAllFilters,
  };
}
