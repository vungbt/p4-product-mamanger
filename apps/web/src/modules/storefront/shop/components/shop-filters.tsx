import { Button, cn, Input } from '@itclabs/react-ui';
import type { operations } from '@p4/api-sdk/shared';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

type FacetsData =
  operations['get_api_products_facets']['responses'][200]['content']['application/json']['data'];

type ShopFiltersProps = {
  facets: FacetsData | undefined;
  categoryId: string | undefined;
  color: string | undefined;
  size: string | undefined;
  availability: 'in_stock' | 'out_of_stock' | undefined;
  minPrice: number | undefined;
  maxPrice: number | undefined;
  hasFilters: boolean;
  onUpdate: (next: {
    categoryId?: string;
    color?: string;
    size?: string;
    availability?: 'in_stock' | 'out_of_stock';
    minPrice?: number;
    maxPrice?: number;
  }) => void;
  onClearAll: () => void;
};

function parseOptionalPrice(raw: string): number | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const num = Number(trimmed);
  return Number.isSafeInteger(num) && num > 0 ? num : undefined;
}

export default function ShopFilters({
  facets,
  categoryId,
  color,
  size,
  availability,
  minPrice,
  maxPrice,
  hasFilters,
  onUpdate,
  onClearAll,
}: ShopFiltersProps) {
  const { t } = useTranslation();
  const [minInput, setMinInput] = useState(minPrice !== undefined ? String(minPrice) : '');
  const [maxInput, setMaxInput] = useState(maxPrice !== undefined ? String(maxPrice) : '');

  useEffect(() => {
    setMinInput(minPrice !== undefined ? String(minPrice) : '');
    setMaxInput(maxPrice !== undefined ? String(maxPrice) : '');
  }, [minPrice, maxPrice]);

  const categories = facets?.categories ?? [];
  const colors = facets?.colors ?? [];
  const sizes = facets?.sizes ?? [];
  return (
    <div className="grid gap-6">
      {hasFilters ? (
        <div className="flex items-center justify-between">
          <span className="text-ui-sm font-semibold text-ink">{t('storefront.shop.filters')}</span>
          <Button size="sm" variant="ghost" onClick={onClearAll}>
            {t('storefront.shop.clearFilters')}
          </Button>
        </div>
      ) : null}
      <section className="grid gap-2">
        <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.category')}</h3>
        <div className="grid gap-1">
          <button
            type="button"
            onClick={() => onUpdate({ categoryId: undefined })}
            className={cn(
              'flex items-center justify-between rounded-control px-2.5 py-1.5 text-left text-ui-sm transition-colors',
              !categoryId ? 'bg-ink text-canvas font-medium' : 'text-ink hover:bg-hover',
            )}
          >
            <span>{t('storefront.shop.allCategories')}</span>
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                onUpdate({
                  categoryId: categoryId === item.id ? undefined : item.id,
                })
              }
              className={cn(
                'flex items-center justify-between rounded-control px-2.5 py-1.5 text-left text-ui-sm transition-colors',
                categoryId === item.id
                  ? 'bg-ink text-canvas font-medium'
                  : 'text-ink hover:bg-hover',
              )}
            >
              <span className="truncate">{item.name}</span>
              <span className="text-xs opacity-75">{item.count}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-2">
        <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.availability')}</h3>
        <div className="flex flex-wrap gap-2">
          {(
            [
              {
                value: undefined,
                label: t('storefront.shop.allAvailability'),
              },
              {
                value: 'in_stock',
                label: t('storefront.shop.inStock'),
              },
              {
                value: 'out_of_stock',
                label: t('storefront.shop.outOfStock'),
              },
            ] as const
          ).map((option) => (
            <button
              key={option.label}
              type="button"
              onClick={() => onUpdate({ availability: option.value })}
              className={cn(
                'rounded-control border px-2.5 py-1.5  text-xs font-medium transition-colors',
                availability === option.value
                  ? 'border-ink bg-ink text-canvas'
                  : 'border-line bg-surface text-ink hover:bg-hover',
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </section>
      {colors.length > 0 ? (
        <section className="grid gap-2">
          <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.color')}</h3>
          <div className="flex flex-wrap gap-2">
            {colors.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() =>
                  onUpdate({
                    color: color === item.value ? undefined : item.value,
                  })
                }
                className={cn(
                  'rounded-control border px-2.5 py-1 text-xs font-medium transition-colors',
                  color === item.value
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-line bg-surface text-ink hover:bg-hover',
                )}
              >
                {item.value}({item.count})
              </button>
            ))}
          </div>
        </section>
      ) : null}
      {sizes.length > 0 ? (
        <section className="">
          <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.size')}</h3>
          <div className="flex flex-wrap gap-2">
            {sizes.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => onUpdate({ size: size === item.value ? undefined : item.value })}
                className={cn(
                  'rounded-control border px-2.5 py-1 text-xs font-medium transition-colors',
                  size === item.value
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-line bg-surface text-ink hover:bg-hover',
                )}
              >
                {item.value}({item.count})
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <section className="grid gap-6">
        <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.priceRange')}</h3>
        <form
          className="grid gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            onUpdate({
              minPrice: parseOptionalPrice(minInput),
              maxPrice: parseOptionalPrice(maxInput),
            });
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            <Input
              inputMode="numeric"
              value={minInput}
              onChange={(event) => setMinInput(event.target.value)}
              placeholder={t('storefront.shop.minPrice')}
              aria-label={t('storefront.shop.minPrice')}
            />
            <Input
              inputMode="numeric"
              value={maxInput}
              onChange={(event) => setMaxInput(event.target.value)}
              placeholder={t('storefront.shop.maxPrice')}
              aria-label={t('storefront.shop.maxPrice')}
            />
          </div>
          <Button type="submit" size="sm" variant="secondary">
            {t('storefront.shop.applyPrice')}
          </Button>
        </form>
      </section>
    </div>
  );
}
