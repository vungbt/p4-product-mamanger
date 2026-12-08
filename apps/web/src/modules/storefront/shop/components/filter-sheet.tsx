import { Button, Drawer } from '@itclabs/react-ui';
import type { Category } from '@p4/api-sdk/shared';
import { useTranslation } from 'react-i18next';
import FilterPanel from '@/modules/storefront/shop/components/filter-panel';
import useFilterDraft from '@/modules/storefront/shop/hooks/use-filter-draft';
import type { ShopFilters } from '@/modules/storefront/shop/hooks/use-shop-page';

type FilterSheetProps = {
  open: boolean;
  filters: ShopFilters;
  q?: string;
  categories: readonly Category[];
  onOpenChange: (open: boolean) => void;
  onApply: (filters: ShopFilters) => void;
};

/** Mobile filters (Baymard): edit a draft, then apply it with "Xem N sản phẩm". */
export default function FilterSheet({
  open,
  filters,
  q,
  categories,
  onOpenChange,
  onApply,
}: FilterSheetProps) {
  const { t } = useTranslation();

  const { draft, facets, total, counting, update, clear } = useFilterDraft(filters, q, open);

  const apply = () => {
    onApply(draft);
    onOpenChange(false);
  };

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      side="bottom"
      title={t('storefront.shop.filters')}
      footer={
        <div className="grid w-full grid-cols-[auto_1fr] gap-2">
          <Button variant="secondary" onClick={clear}>
            {t('storefront.shop.clearAll')}
          </Button>
          <Button onClick={apply} disabled={counting && total === undefined}>
            {total === undefined
              ? t('storefront.shop.applyFilters')
              : t('storefront.shop.showResults', { count: total })}
          </Button>
        </div>
      }
    >
      <FilterPanel filters={draft} facets={facets} categories={categories} onChange={update} />
    </Drawer>
  );
}
