import { keepPreviousData, useStorefrontProductFacets } from '@p4/api-sdk/react';
import { useState } from 'react';
import { EMPTY_FILTERS, type ShopFilters } from '@/modules/storefront/shop/hooks/use-shop-page';

/**
 * Mobile filter sheet: choices stay in a draft until "Xem N sản phẩm". The facets request for
 * the draft previews the result count and keeps every group's counts in step with the draft.
 */
export default function useFilterDraft(applied: ShopFilters, q: string | undefined, open: boolean) {
  const [draft, setDraft] = useState(applied);

  const [wasOpen, setWasOpen] = useState(open);

  // Every opening starts from the applied filters; closing without applying discards the draft.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setDraft(applied);
  }

  const previewQuery = useStorefrontProductFacets(
    { ...draft, q: q || undefined },
    { enabled: open, placeholderData: keepPreviousData },
  );

  const update = (patch: ShopFilters) => setDraft((current) => ({ ...current, ...patch }));

  const clear = () => setDraft(EMPTY_FILTERS);

  return {
    draft,
    facets: previewQuery.data?.data,
    total: previewQuery.data?.data.range?.total,
    counting: previewQuery.isFetching,
    update,
    clear,
  };
}
