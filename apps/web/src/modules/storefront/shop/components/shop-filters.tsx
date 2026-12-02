import { Alert, Button, cn, Input } from '@itclabs/react-ui';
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
  facetsError?: string;
  onRetryFacets: () => void;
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

function parseOptionalPrice(
  raw: string,
): { valid: true; value: number | undefined } | { valid: false } {
  const trimmed = raw.trim();
  if (!trimmed) return { valid: true, value: undefined };
  const num = Number(trimmed);
  return Number.isSafeInteger(num) && num >= 0 ? { valid: true, value: num } : { valid: false };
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
  facetsError,
  onRetryFacets,
  onUpdate,
  onClearAll,
}: ShopFiltersProps) {
  const { t } = useTranslation();
  const [minInput, setMinInput] = useState(minPrice !== undefined ? String(minPrice) : '');
  const [maxInput, setMaxInput] = useState(maxPrice !== undefined ? String(maxPrice) : '');
  const [priceError, setPriceError] = useState<string>();

  useEffect(() => {
    setMinInput(minPrice !== undefined ? String(minPrice) : '');
    setMaxInput(maxPrice !== undefined ? String(maxPrice) : '');
    setPriceError(undefined);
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
      {facetsError ? (
        <Alert
          tone="warning"
          action={
            <Button size="sm" variant="secondary" onClick={onRetryFacets}>
              {t('common.retry')}
            </Button>
          }
        >
          {facetsError}
        </Alert>
      ) : null}

      <section className="grid gap-2">
        <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.category')}</h3>
        <div className="grid gap-1">
          <button
            type="button"
            aria-pressed={!categoryId}
            onClick={() => onUpdate({ categoryId: undefined })}
            className={cn(
              'flex items-center justify-between rounded-control border px-2.5 py-1.5 text-left text-ui-sm transition-colors',
              !categoryId
                ? 'bg-brand-50 text-brand-700 border-brand-500 font-medium'
                : 'border-transparent text-ink hover:bg-brand-50',
            )}
          >
            <span>{t('storefront.shop.allCategories')}</span>
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              aria-pressed={categoryId === item.id}
              type="button"
              onClick={() =>
                onUpdate({
                  categoryId: categoryId === item.id ? undefined : item.id,
                })
              }
              className={cn(
                'flex items-center justify-between rounded-control border px-2.5 py-1.5 text-left text-ui-sm transition-colors',
                categoryId === item.id
                  ? 'bg-brand-50 text-brand-700 border-brand-500 font-medium'
                  : 'border-transparent text-ink hover:bg-brand-50',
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
              aria-pressed={availability === option.value}
              type="button"
              onClick={() => onUpdate({ availability: option.value })}
              className={cn(
                'rounded-control border px-2.5 py-1.5 text-xs font-medium transition-colors',
                availability === option.value
                  ? 'border-brand-500 bg-brand-50 text-brand-700'
                  : 'border-line bg-surface text-ink hover:bg-brand-50',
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
                aria-pressed={color === item.value}
                onClick={() =>
                  onUpdate({
                    color: color === item.value ? undefined : item.value,
                  })
                }
                className={cn(
                  'rounded-control border px-2.5 py-1 text-xs font-medium transition-colors',
                  color === item.value
                    ? 'border-brand-500 bg-brand-50 text-brand-700'
                    : 'border-line bg-surface text-ink hover:bg-brand-50',
                )}
              >
                {item.value} ({item.count})
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {sizes.length > 0 ? (
        <section className="grid gap-2">
          <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.size')}</h3>
          <div className="flex flex-wrap gap-2">
            {sizes.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-pressed={size === item.value}
                onClick={() => onUpdate({ size: size === item.value ? undefined : item.value })}
                className={cn(
                  'rounded-control border px-2.5 py-1 text-xs font-medium transition-colors',
                  size === item.value
                    ? 'border-brand-500 bg-brand-50 text-brand-700'
                    : 'border-line bg-surface text-ink hover:bg-brand-50',
                )}
              >
                {item.value} ({item.count})
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <section className="grid gap-2">
        <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.priceRange')}</h3>
        <form
          className="grid gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            const parsedMin = parseOptionalPrice(minInput);
            const parsedMax = parseOptionalPrice(maxInput);
            if (!parsedMin.valid || !parsedMax.valid) {
              setPriceError(t('storefront.shop.invalidPriceInput'));
              return;
            }
            if (
              parsedMin.value !== undefined &&
              parsedMax.value !== undefined &&
              parsedMin.value > parsedMax.value
            ) {
              setPriceError(t('storefront.shop.invalidPriceRange'));
              return;
            }
            setPriceError(undefined);
            onUpdate({
              minPrice: parsedMin.value,
              maxPrice: parsedMax.value,
            });
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            <Input
              inputMode="numeric"
              value={minInput}
              onChange={(event) => {
                setMinInput(event.target.value);
                setPriceError(undefined);
              }}
              placeholder={t('storefront.shop.minPrice')}
              aria-label={t('storefront.shop.minPrice')}
              aria-invalid={Boolean(priceError)}
            />
            <Input
              inputMode="numeric"
              value={maxInput}
              onChange={(event) => {
                setMaxInput(event.target.value);
                setPriceError(undefined);
              }}
              placeholder={t('storefront.shop.maxPrice')}
              aria-label={t('storefront.shop.maxPrice')}
              aria-invalid={Boolean(priceError)}
            />
          </div>
          {priceError ? (
            <p role="alert" className="text-xs text-danger-700">
              {priceError}
            </p>
          ) : null}
          <Button type="submit" size="sm" variant="secondary">
            {t('storefront.shop.applyPrice')}
          </Button>
        </form>
      </section>
    </div>
  );
}
