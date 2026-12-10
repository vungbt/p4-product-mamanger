import { type DataTableState, useDebouncedCallback } from '@itclabs/react-ui';
import { useGetProcesses } from '@p4/api-sdk/react';
import { getErrorMessage } from '@p4/api-sdk/shared';
import { newerProcess, type ProcessSnapshot } from '@p4/processes/browser';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import * as v from 'valibot';
import { ROUTES } from '@/constants/constants';
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS, SEARCH_DEBOUNCE_MS } from '@/constants/list';
import useQueryParam from '@/hooks/use-query-param';
import { useRealtime } from '@/libraries/realtime';

const processQuerySchema = v.object({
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
  sortOrder: v.optional(v.fallback(v.picklist(['asc', 'desc']), 'desc'), 'desc'),
});

export default function useProcessPage() {
  const { t } = useTranslation();

  const navigate = useNavigate();

  const { processEvents, subscribeResync } = useRealtime();

  const [params, setQuery] = useQueryParam(processQuerySchema);

  const { page, pageSize, sortOrder } = params;
  const globalFilter = params.q ?? '';

  const [search, setSearch] = useState(globalFilter);

  // Live snapshots received after the page loaded, merged over the fetched rows by version.
  const [updates, setUpdates] = useState<Record<string, ProcessSnapshot>>({});

  const query = useGetProcesses({
    params: {
      query: {
        page,
        pageSize,
        q: globalFilter || undefined,
        sortBy: 'createdAt',
        sortOrder,
      },
    },
  });

  const { refetch } = query;

  const fetched = query.data?.data ?? [];

  useEffect(
    () =>
      processEvents.subscribe((next) =>
        setUpdates((previous) => ({
          ...previous,
          [next.id]: newerProcess(previous[next.id] ?? null, next),
        })),
      ),
    [processEvents],
  );

  useEffect(() => subscribeResync(() => void refetch()), [subscribeResync, refetch]);

  // A process created elsewhere (another tab, an import screen) appears after a refetch.
  const unknownUpdate = Object.keys(updates).some(
    (id) => !fetched.some((row) => row.id === id) && page === 1 && sortOrder === 'desc',
  );

  useEffect(() => {
    if (unknownUpdate && !query.isFetching) {
      setUpdates({});
      void refetch();
    }
  }, [unknownUpdate, query.isFetching, refetch]);

  const rows = fetched.map((row) => {
    const live = updates[row.id];

    return live && live.version > row.version ? live : row;
  });

  const state: DataTableState = {
    sorting: [{ id: 'createdAt', desc: sortOrder === 'desc' }],
    pagination: { pageIndex: page - 1, pageSize },
    globalFilter,
    columnFilters: [],
  };

  const changeTableState = (next: DataTableState) => {
    const sorting = next.sorting[0];
    const nextOrder = sorting?.desc === false ? 'asc' : 'desc';

    if (
      nextOrder === sortOrder &&
      next.pagination.pageIndex === state.pagination.pageIndex &&
      next.pagination.pageSize === pageSize
    )
      return;

    const resetPage = next.pagination.pageSize !== pageSize || nextOrder !== sortOrder;

    setQuery({
      page: resetPage ? 1 : next.pagination.pageIndex + 1,
      pageSize: next.pagination.pageSize,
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

  const hasFilters = Boolean(search || globalFilter);

  const resetOrRefresh = () => {
    if (hasFilters) clearSearch();
    else if (!query.isFetching) void refetch();
  };

  const openDetails = (id: string) => navigate(ROUTES.admin['process-detail'](id));

  return {
    rows,
    rowCount: query.data?.meta?.total ?? 0,
    state,
    search,
    hasFilters,
    hasAppliedFilters: Boolean(globalFilter),
    loading: query.isPending,
    refreshing: query.isFetching,
    error: query.isError ? getErrorMessage(query.error, t('processes.loadFailed')) : undefined,
    changeTableState,
    changeSearch,
    clearSearch,
    resetOrRefresh,
    openDetails,
    retry: () => {
      void refetch();
    },
  };
}
