import { Accordion, Button, OptionGroup, Switch } from '@itclabs/react-ui';
import type { Category, StorefrontProductFacets } from '@p4/api-sdk/shared';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import PriceFilter from '@/modules/storefront/shop/components/price-filter';
import type { ShopFilters } from '@/modules/storefront/shop/hooks/use-shop-page';
import { colorSwatch } from '@/utils/color-swatch';
import { facetOptions } from '@/utils/facet-options';

type FilterPanelProps = {
  filters: ShopFilters;
  facets?: StorefrontProductFacets;
  categories: readonly Category[];
  onChange: (patch: ShopFilters) => void;
};

/** Rating thresholds offered as "from N stars"; the API accepts any 1–5. */
const RATING_OPTIONS = [4, 3];

/** Visible category chips before the "+N" menu. */
const VISIBLE_CATEGORIES = 8;

function GroupBody({
  active,
  onClear,
  children,
}: {
  active: boolean;
  onClear: () => void;
  children: ReactNode;
}) {
  const { t } = useTranslation();

  return (
    <div className="grid gap-2">
      {children}
      {active ? (
        <Button size="sm" variant="ghost" className="justify-self-start" onClick={onClear}>
          {t('storefront.shop.clearGroup')}
        </Button>
      ) : null}
    </div>
  );
}

/**
 * Every filter group of the catalog. The desktop sidebar applies changes at once; the mobile
 * sheet passes a draft and applies it from its footer.
 */
export default function FilterPanel({ filters, facets, categories, onChange }: FilterPanelProps) {
  const { t } = useTranslation();

  const categoryName = (id: string) =>
    categories.find((category) => category.id === id)?.name ?? t('storefront.shop.category');

  const categoryOptions = facetOptions(
    (facets?.categories ?? []).map((item) => ({
      value: item.id,
      label: item.name,
      count: item.count,
    })),
    filters.categoryId,
    { labelOf: categoryName },
  );

  const sizeOptions = facetOptions(
    (facets?.sizes ?? []).map((item) => ({ ...item, label: item.value })),
    filters.size,
  );

  const colorOptions = facetOptions(
    (facets?.colors ?? []).map((item) => ({ ...item, label: item.value })),
    filters.color,
    { colorOf: colorSwatch },
  );

  const sections = [
    {
      value: 'category',
      trigger: t('storefront.shop.category'),
      content: (
        <GroupBody
          active={Boolean(filters.categoryId?.length)}
          onClear={() => onChange({ categoryId: undefined })}
        >
          <OptionGroup
            multiple
            label={t('storefront.shop.category')}
            classNames={{ label: 'sr-only' }}
            variant="chip"
            size="sm"
            maxVisible={VISIBLE_CATEGORIES}
            options={categoryOptions}
            value={filters.categoryId ?? []}
            onValueChange={(categoryId) => onChange({ categoryId })}
          />
        </GroupBody>
      ),
    },
    sizeOptions.length > 0
      ? {
          value: 'size',
          trigger: t('storefront.shop.size'),
          content: (
            <GroupBody
              active={Boolean(filters.size?.length)}
              onClear={() => onChange({ size: undefined })}
            >
              <OptionGroup
                multiple
                label={t('storefront.shop.size')}
                classNames={{ label: 'sr-only' }}
                variant="chip"
                size="sm"
                options={sizeOptions}
                value={filters.size ?? []}
                onValueChange={(size) => onChange({ size })}
              />
            </GroupBody>
          ),
        }
      : null,
    colorOptions.length > 0
      ? {
          value: 'color',
          trigger: t('storefront.shop.color'),
          content: (
            <GroupBody
              active={Boolean(filters.color?.length)}
              onClear={() => onChange({ color: undefined })}
            >
              <OptionGroup
                multiple
                label={t('storefront.shop.color')}
                classNames={{ label: 'sr-only' }}
                variant="swatch"
                size="sm"
                showSelectedLabel
                options={colorOptions}
                value={filters.color ?? []}
                onValueChange={(color) => onChange({ color })}
              />
            </GroupBody>
          ),
        }
      : null,
    {
      value: 'price',
      trigger: t('storefront.shop.priceRange'),
      content: (
        <PriceFilter
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          bounds={facets?.range}
          onChange={onChange}
        />
      ),
    },
    {
      value: 'rating',
      trigger: t('storefront.shop.rating'),
      content: (
        <OptionGroup
          label={t('storefront.shop.rating')}
          classNames={{ label: 'sr-only' }}
          layout="stacked"
          variant="chip"
          size="sm"
          options={[
            { value: '', label: t('storefront.shop.all') },
            ...RATING_OPTIONS.map((rating) => ({
              value: String(rating),
              label: t('storefront.shop.ratingFrom', { count: rating }),
            })),
          ]}
          value={filters.minRating === undefined ? '' : String(filters.minRating)}
          onValueChange={(value) => onChange({ minRating: value ? Number(value) : undefined })}
        />
      ),
    },
  ].filter((section) => section !== null);

  return (
    <div className="grid gap-4">
      <Switch
        label={t('storefront.shop.inStockOnly')}
        checked={filters.availability === 'in_stock'}
        onCheckedChange={(checked) => onChange({ availability: checked ? 'in_stock' : undefined })}
      />

      <Accordion
        type="multiple"
        defaultValue={sections.map((section) => section.value)}
        items={sections}
      />
    </div>
  );
}
