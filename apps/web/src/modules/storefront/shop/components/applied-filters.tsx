import { Button, useFormatters } from '@itclabs/react-ui';
import type { Category } from '@p4/api-sdk/shared';
import { RemovableFilterChip } from '@p4/blocks';
import { useTranslation } from 'react-i18next';
import { useVariantColors, variantColor } from '@/libraries/variant-colors';
import type { ShopFilters } from '@/modules/storefront/shop/hooks/use-shop-page';
import { formatPriceRange } from '@/utils/price-range';

type AppliedFiltersProps = {
  filters: ShopFilters;
  q?: string;
  categories: readonly Category[];
  onUpdate: (patch: ShopFilters & { q?: string }) => void;
  onClearAll: () => void;
};

/** Every applied filter value as a removable chip (Baymard: list values, not only a count). */
export default function AppliedFilters({
  filters,
  q,
  categories,
  onUpdate,
  onClearAll,
}: AppliedFiltersProps) {
  const { t } = useTranslation();

  const { formatCurrency } = useFormatters();

  const palette = useVariantColors();

  const without = (values: readonly string[] | undefined, value: string) => {
    const rest = values?.filter((item) => item !== value);

    return rest?.length ? rest : undefined;
  };

  const chips = [
    ...(q
      ? [
          {
            id: 'q',
            label: t('storefront.shop.searchChip', { q }),
            remove: () => onUpdate({ q: undefined }),
          },
        ]
      : []),
    ...(filters.categoryId ?? []).map((id) => ({
      id: `category-${id}`,
      label:
        categories.find((category) => category.id === id)?.name ?? t('storefront.shop.category'),
      remove: () => onUpdate({ categoryId: without(filters.categoryId, id) }),
    })),
    ...(filters.size ?? []).map((size) => ({
      id: `size-${size}`,
      label: `${t('storefront.shop.size')}: ${size}`,
      remove: () => onUpdate({ size: without(filters.size, size) }),
    })),
    ...(filters.color ?? []).map((color) => ({
      id: `color-${color}`,
      label: `${t('storefront.shop.color')}: ${variantColor(color, palette).label}`,
      remove: () => onUpdate({ color: without(filters.color, color) }),
    })),
    ...(filters.minPrice !== undefined || filters.maxPrice !== undefined
      ? [
          {
            id: 'price',
            label: formatPriceRange(t, formatCurrency, filters),
            remove: () => onUpdate({ minPrice: undefined, maxPrice: undefined }),
          },
        ]
      : []),
    ...(filters.minRating !== undefined
      ? [
          {
            id: 'rating',
            label: t('storefront.shop.ratingFrom', { count: filters.minRating }),
            remove: () => onUpdate({ minRating: undefined }),
          },
        ]
      : []),
    ...(filters.availability
      ? [
          {
            id: 'availability',
            label: t(
              filters.availability === 'in_stock'
                ? 'storefront.shop.inStockOnly'
                : 'storefront.shop.outOfStock',
            ),
            remove: () => onUpdate({ availability: undefined }),
          },
        ]
      : []),
  ];

  if (chips.length === 0) return null;

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
      {chips.map((chip) => (
        <RemovableFilterChip
          key={chip.id}
          className="shrink-0"
          label={chip.label}
          onRemove={chip.remove}
        />
      ))}
      <Button size="sm" variant="ghost" className="shrink-0" onClick={onClearAll}>
        {t('storefront.shop.clearAll')}
      </Button>
    </div>
  );
}
