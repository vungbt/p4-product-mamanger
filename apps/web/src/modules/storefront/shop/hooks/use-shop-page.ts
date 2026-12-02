import { keepPreviousData, useGetProducts, useGetProductsFacets } from '@p4/api-sdk/react';
import { getErrorMessage, type operations } from '@p4/api-sdk/shared';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { DEFAULT_PAGE_SIZE } from '@/constants/list';
import useQueryParam from '@/hooks/use-query-param';

type ProductsQuery = NonNullable<operations['get_api_products']['parameters']['query']>;
export type ShopSortBy = NonNullable<ProductsQuery['sortBy']>;
export type ShopSortOrder = NonNullable<ProductsQuery['sortOrder']>;

const optionalPriceSchema = v.fallback(
  v.optional(v.pipe(v.string(), v.trim(), v.transform(Number), v.safeInteger(), v.minValue(0))),
  undefined,
);

const shopQuerySchema = v.pipe(
  v.object({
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
  }),
  v.transform((data) =>
    data.minPrice !== undefined && data.maxPrice !== undefined && data.minPrice > data.maxPrice
      ? { ...data, minPrice: undefined, maxPrice: undefined }
      : data,
  ),
);

export default function useShopPage() {
  const { t } = useTranslation();
  const [params, setQuery] = useQueryParam(shopQuerySchema);
  const globalFilter = params.q ?? '';

  const baseFacetQuery: ProductsQuery = {
    q: globalFilter || undefined,
    availability: params.availability,
    minPrice: params.minPrice,
    maxPrice: params.maxPrice,
  };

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

  const categoryFacetsQuery = useGetProductsFacets(
    {
      params: {
        query: {
          ...baseFacetQuery,
          size: params.size,
          color: params.color,
        },
      },
    },
    { placeholderData: keepPreviousData },
  );

  const variantFacetsQuery = useGetProductsFacets(
    {
      params: {
        query: {
          ...baseFacetQuery,
          categoryId: params.categoryId,
        },
      },
    },
    { placeholderData: keepPreviousData },
  );

  const productsQuery = useGetProducts(
    {
      params: { query: filterQuery },
    },
    { placeholderData: keepPreviousData },
  );

  const facets = useMemo(() => {
    const categoryData = categoryFacetsQuery.data?.data;
    const variantData = variantFacetsQuery.data?.data;
    if (!categoryData && !variantData) return undefined;
    return {
      categories: categoryData?.categories ?? [],
      colors: variantData?.colors ?? [],
      sizes: variantData?.sizes ?? [],
      range: variantData?.range ?? categoryData?.range ?? null,
    };
  }, [categoryFacetsQuery.data, variantFacetsQuery.data]);
  const invalidFilters = useMemo(() => {
    const variantData = variantFacetsQuery.data?.data;
    if (!variantData || variantFacetsQuery.isPlaceholderData) {
      return { color: false, size: false };
    }
    return {
      color: Boolean(
        params.color && !variantData.colors.some((item) => item.value === params.color),
      ),
      size: Boolean(params.size && !variantData.sizes.some((item) => item.value === params.size)),
    };
  }, [variantFacetsQuery.data, variantFacetsQuery.isPlaceholderData, params.color, params.size]);

  const updateFilters = (next: Partial<v.InferOutput<typeof shopQuerySchema>>) => {
    setQuery({ ...next, page: 1 });
  };

  const facetsError =
    categoryFacetsQuery.isError || variantFacetsQuery.isError
      ? getErrorMessage(
          categoryFacetsQuery.error ?? variantFacetsQuery.error,
          t('storefront.shop.loadFailed'),
        )
      : undefined;

  const retryFacets = () => {
    void categoryFacetsQuery.refetch();
    void variantFacetsQuery.refetch();
  };

  const clearAllFilters = () => {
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
    products: productsQuery.data?.data ?? [],
    meta: productsQuery.data?.meta,
    facets,
    invalidFilters,
    hasFilters,
    facetsError,
    retryFacets,
    loading: productsQuery.isPending,
    refreshing: productsQuery.isFetching && !productsQuery.isPending,
    error: productsQuery.isError
      ? getErrorMessage(productsQuery.error, t('storefront.shop.loadFailed'))
      : undefined,
    refresh: () => {
      void productsQuery.refetch();
      void categoryFacetsQuery.refetch();
      void variantFacetsQuery.refetch();
    },
    updateFilters,
    changePage: (page: number) => setQuery({ page }),
    clearAllFilters,
    clearInvalidFilters,
  };
}
