import { keepPreviousData, useGetProducts, useGetProductsFacets } from '@p4/api-sdk/react';
import {
  type GetProductsFacetsInput,
  type GetProductsInput,
  getErrorMessage,
} from '@p4/api-sdk/shared';
import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { DEFAULT_PAGE_SIZE } from '@/constants/list';
import useQueryParam from '@/hooks/use-query-param';

type ProductsQuery = NonNullable<NonNullable<GetProductsInput['params']>['query']>;

type ProductsFacetsQuery = NonNullable<NonNullable<GetProductsFacetsInput['params']>['query']>;

export type ShopSortBy = NonNullable<ProductsQuery['sortBy']>;

export type ShopSortOrder = NonNullable<ProductsQuery['sortOrder']>;

const AVAILABILITY_VALUES = ['in_stock', 'out_of_stock'] as const satisfies readonly NonNullable<
  ProductsQuery['availability']
>[];

const SORT_BY_VALUES = [
  'name',
  'price',
  'stock',
  'createdAt',
] as const satisfies readonly ShopSortBy[];

const SORT_ORDER_VALUES = ['asc', 'desc'] as const satisfies readonly ShopSortOrder[];

const optionalPriceSchema = v.fallback(
  v.optional(
    v.pipe(
      v.string(),
      v.trim(),
      v.regex(/^\d+$/),
      v.transform(Number),
      v.safeInteger(),
      v.minValue(0),
    ),
  ),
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
    availability: v.fallback(v.optional(v.picklist(AVAILABILITY_VALUES)), undefined),
    minPrice: optionalPriceSchema,
    maxPrice: optionalPriceSchema,
    sortBy: v.optional(v.fallback(v.picklist(SORT_BY_VALUES), 'createdAt'), 'createdAt'),
    sortOrder: v.optional(v.fallback(v.picklist(SORT_ORDER_VALUES), 'desc'), 'desc'),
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

  const baseFacetQuery: ProductsFacetsQuery = {
    q: globalFilter || undefined,
    minPrice: params.minPrice,
    maxPrice: params.maxPrice,
  };

  const filterQuery: ProductsQuery = {
    q: globalFilter || undefined,
    categoryId: params.categoryId,
    color: params.color,
    size: params.size,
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
        } satisfies ProductsFacetsQuery,
      },
    },
    { placeholderData: keepPreviousData },
  );

  const colorFacetsQuery = useGetProductsFacets(
    {
      params: {
        query: {
          ...baseFacetQuery,
          size: params.size,
          categoryId: params.categoryId,
        } satisfies ProductsFacetsQuery,
      },
    },
    { placeholderData: keepPreviousData },
  );

  const sizeFacetsQuery = useGetProductsFacets(
    {
      params: {
        query: {
          ...baseFacetQuery,
          color: params.color,
          categoryId: params.categoryId,
        } satisfies ProductsFacetsQuery,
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

  const meta = productsQuery.data?.meta;

  useEffect(() => {
    if (!meta || productsQuery.isPlaceholderData) return;

    const totalPages = Math.max(1, meta.totalPages);

    if (params.page > totalPages) {
      setQuery({ page: totalPages }, { replace: true });
    }
  }, [meta, productsQuery.isPlaceholderData, params.page, setQuery]);

  const facets = useMemo(() => {
    const categoryData = categoryFacetsQuery.data?.data;
    const colorData = colorFacetsQuery.data?.data;
    const sizeData = sizeFacetsQuery.data?.data;
    if (!categoryData && !colorData && !sizeData) return undefined;

    return {
      categories: categoryData?.categories ?? [],
      colors: colorData?.colors ?? [],
      sizes: sizeData?.sizes ?? [],
      range: colorData?.range ?? categoryData?.range ?? sizeData?.range ?? null,
    };
  }, [categoryFacetsQuery.data, colorFacetsQuery.data, sizeFacetsQuery.data]);

  const invalidFilters = useMemo(() => {
    const colorData = colorFacetsQuery.data?.data;
    const sizeData = sizeFacetsQuery.data?.data;

    if (
      !colorData ||
      colorFacetsQuery.isPlaceholderData ||
      !sizeData ||
      sizeFacetsQuery.isPlaceholderData
    ) {
      return { color: false, size: false };
    }

    return {
      color: Boolean(params.color && !colorData.colors.some((item) => item.value === params.color)),
      size: Boolean(params.size && !sizeData.sizes.some((item) => item.value === params.size)),
    };
  }, [
    colorFacetsQuery.data,
    colorFacetsQuery.isPlaceholderData,
    params.color,
    sizeFacetsQuery.data,
    sizeFacetsQuery.isPlaceholderData,
    params.size,
  ]);

  const facetsError =
    categoryFacetsQuery.isError || colorFacetsQuery.isError || sizeFacetsQuery.isError
      ? getErrorMessage(
          categoryFacetsQuery.error ?? colorFacetsQuery.error ?? sizeFacetsQuery.error,
          t('storefront.shop.loadFailed'),
        )
      : undefined;

  const isClampingPage = Boolean(
    meta && !productsQuery.isPlaceholderData && params.page > Math.max(1, meta.totalPages),
  );

  const hasFilters = Boolean(
    globalFilter ||
      params.categoryId ||
      params.color ||
      params.size ||
      params.minPrice !== undefined ||
      params.maxPrice !== undefined,
  );

  const updateFilters = (next: Partial<v.InferOutput<typeof shopQuerySchema>>) => {
    setQuery({ ...next, page: 1 });
  };

  const retryFacets = () => {
    void categoryFacetsQuery.refetch();
    void colorFacetsQuery.refetch();
    void sizeFacetsQuery.refetch();
  };

  const clearAllFilters = () => {
    setQuery({
      q: undefined,
      categoryId: undefined,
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

  return {
    params,
    products: productsQuery.data?.data ?? [],
    meta: productsQuery.data?.meta,
    facets,
    invalidFilters,
    hasFilters,
    facetsError,
    retryFacets,
    loading: productsQuery.isPending || isClampingPage,
    refreshing: productsQuery.isFetching && !productsQuery.isPending,
    error: productsQuery.isError
      ? getErrorMessage(productsQuery.error, t('storefront.shop.loadFailed'))
      : undefined,
    refresh: () => {
      void productsQuery.refetch();
      void categoryFacetsQuery.refetch();
      void colorFacetsQuery.refetch();
      void sizeFacetsQuery.refetch();
    },
    updateFilters,
    changePage: (page: number) => setQuery({ page }),
    clearAllFilters,
    clearInvalidFilters,
  };
}
