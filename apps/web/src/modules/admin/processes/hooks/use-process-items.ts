import { type DataTableState, useDebouncedCallback } from '@itclabs/react-ui';
import { useGetProcessesIdItems } from '@p4/api-sdk/react';
import { ApiSdkError, type GetProcessesIdItemsQuery, getErrorMessage } from '@p4/api-sdk/shared';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import { PROCESS_ITEMS_RELOAD_MS } from '@/constants/constants';
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS, SEARCH_DEBOUNCE_MS } from '@/constants/list';
import useQueryParam from '@/hooks/use-query-param';
import { useRealtime } from '@/libraries/realtime';

const sortFields: NonNullable<GetProcessesIdItemsQuery['sortBy']>[] = [
  'index',
  'state',
  'createdAt',
];

const itemQuerySchema = v.object({
  page: v.optional(
    v.fallback(
      v.pipe(
        v.string(),
        v.transform(Number),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(Math.floor(Number.MAX_SAFE_INTEGER / Math.max(...PAGE_SIZE_OPTIONS))),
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
        v.check((value) => PAGE_SIZE_OPTIONS.some((size) => size === value)),
      ),
      DEFAULT_PAGE_SIZE,
    ),
    String(DEFAULT_PAGE_SIZE),
  ),
  q: v.optional(v.fallback(v.pipe(v.string(), v.trim()), '')),
  sortBy: v.optional(v.fallback(v.picklist(sortFields), 'index'), 'index'),
  sortOrder: v.optional(v.fallback(v.picklist(['asc', 'desc']), 'asc'), 'asc'),
});

/** Items of one process with their row errors; reloads when the process reports progress. */
export default function useProcessItems(id: string) {
  const { t } = useTranslation();

  const { processEvents, subscribeResync } = useRealtime();

  const [params, setQuery] = useQueryParam(itemQuerySchema);

  const { page, pageSize, sortBy, sortOrder } = params;
  const globalFilter = params.q ?? '';

  const [search, setSearch] = useState(globalFilter);

  const query = useGetProcessesIdItems({
    params: {
      path: { id },
      query: { page, pageSize, q: globalFilter || undefined, sortBy, sortOrder },
    },
  });

  const { refetch, isFetching } = query;

  // Progress events can arrive per row; reload the page once they settle.
  const reload = useDebouncedCallback(() => void refetch(), PROCESS_ITEMS_RELOAD_MS);

  useEffect(
    () =>
      processEvents.subscribe((next) => {
        if (next.id === id) reload();
      }),
    [processEvents, id, reload],
  );

  useEffect(() => subscribeResync(() => void refetch()), [subscribeResync, refetch]);

  const state: DataTableState = {
    sorting: [{ id: sortBy, desc: sortOrder === 'desc' }],
    pagination: { pageIndex: page - 1, pageSize },
    globalFilter,
    columnFilters: [],
  };

  const changeTableState = (next: DataTableState) => {
    const sorting = next.sorting[0];
    const nextSortBy = sortFields.find((field) => field === sorting?.id) ?? 'index';
    const nextOrder = sorting?.desc ? 'desc' : 'asc';

    if (
      nextSortBy === sortBy &&
      nextOrder === sortOrder &&
      next.pagination.pageIndex === state.pagination.pageIndex &&
      next.pagination.pageSize === pageSize
    )
      return;

    const resetPage =
      next.pagination.pageSize !== pageSize || nextSortBy !== sortBy || nextOrder !== sortOrder;

    setQuery({
      page: resetPage ? 1 : next.pagination.pageIndex + 1,
      pageSize: next.pagination.pageSize,
      sortBy: nextSortBy,
      sortOrder: nextOrder,
    });
  };

  const applySearch = (value: string) => setQuery({ q: value, page: 1 }, { replace: true });

  const debouncedSearch = useDebouncedCallback(applySearch, SEARCH_DEBOUNCE_MS);

  useEffect(() => {
    debouncedSearch.cancel();
    setSearch(globalFilter);
  }, [globalFilter, debouncedSearch]);

  const changeSearch = (value: string) => {
    setSearch(value);
    if (value.trim()) debouncedSearch(value.trim());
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

  const notFound = query.error instanceof ApiSdkError && query.error.status === 404;

  return {
    rows: query.data?.data ?? [],
    rowCount: query.data?.meta?.total ?? 0,
    state,
    search,
    hasAppliedFilters: Boolean(globalFilter),
    loading: query.isPending,
    refreshing: isFetching,
    notFound,
    error: query.isError ? getErrorMessage(query.error, t('processes.itemsFailed')) : undefined,
    changeTableState,
    changeSearch,
    clearSearch,
    retry: () => {
      void refetch();
    },
  };
}
