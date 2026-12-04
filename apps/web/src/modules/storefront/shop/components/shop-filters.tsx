import {
  Alert,
  Button,
  cn,
  Form,
  FormField,
  FormSubmit,
  Input,
  useAppForm,
} from '@itclabs/react-ui';
import type { getProductsFacets } from '@p4/api-sdk/shared';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import type useShopPage from '@/modules/storefront/shop/hooks/use-shop-page';

type FacetsData = Awaited<ReturnType<typeof getProductsFacets>>['data'];
type ShopParams = ReturnType<typeof useShopPage>['params'];

type ShopFiltersProps = {
  facets: FacetsData | undefined;
  categoryId: string | undefined;
  color: string | undefined;
  size: string | undefined;
  availability: ShopParams['availability'];
  minPrice: number | undefined;
  maxPrice: number | undefined;
  hasFilters: boolean;
  facetsError?: string;
  onRetryFacets: () => void;
  onUpdate: (next: {
    categoryId?: string;
    color?: string;
    size?: string;
    availability?: ShopParams['availability'];
    minPrice?: number;
    maxPrice?: number;
  }) => void;
  onClearAll: () => void;
};

function PriceRangeForm({
  minPrice,
  maxPrice,
  onApply,
}: {
  minPrice: number | undefined;
  maxPrice: number | undefined;
  onApply: (next: { minPrice?: number; maxPrice?: number }) => void;
}) {
  const { t } = useTranslation();
  const [rangeError, setRangeError] = useState<string>();

  const schema = useMemo(() => {
    const priceField = v.pipe(
      v.string(),
      v.trim(),
      v.check(
        (raw) => !raw || (Number.isSafeInteger(Number(raw)) && Number(raw) >= 0),
        t('storefront.shop.invalidPriceInput'),
      ),
    );

    return { minPrice: priceField, maxPrice: priceField };
  }, [t]);

  const form = useAppForm({
    defaultValues: {
      minPrice: minPrice !== undefined ? String(minPrice) : '',
      maxPrice: maxPrice !== undefined ? String(maxPrice) : '',
    },
    onSubmit: ({ value }) => {
      const nextMin = value.minPrice.trim() ? Number(value.minPrice.trim()) : undefined;
      const nextMax = value.maxPrice.trim() ? Number(value.maxPrice.trim()) : undefined;

      if (nextMin !== undefined && nextMax !== undefined && nextMin > nextMax) {
        setRangeError(t('storefront.shop.invalidPriceRange'));
        return;
      }

      setRangeError(undefined);
      onApply({ minPrice: nextMin, maxPrice: nextMax });
    },
  });

  return (
    <Form form={form} schema={schema} className="grid gap-2">
      <div className="grid grid-cols-2 gap-2">
        <FormField name="minPrice" className="mb-0">
          <Input
            inputMode="numeric"
            placeholder={t('storefront.shop.minPrice')}
            aria-label={t('storefront.shop.minPrice')}
          />
        </FormField>
        <FormField name="maxPrice" className="mb-0">
          <Input
            inputMode="numeric"
            placeholder={t('storefront.shop.maxPrice')}
            aria-label={t('storefront.shop.maxPrice')}
          />
        </FormField>
      </div>
      {rangeError ? <Alert tone="danger">{rangeError}</Alert> : null}
      <FormSubmit form={form}>
        {() => (
          <Button type="submit" size="sm" variant="secondary" className="w-full">
            {t('storefront.shop.applyPrice')}
          </Button>
        )}
      </FormSubmit>
    </Form>
  );
}

export default function ShopFilters({
  facets,
  categoryId,
  color,
  size,
  minPrice,
  maxPrice,
  hasFilters,
  facetsError,
  availability,
  onRetryFacets,
  onUpdate,
  onClearAll,
}: ShopFiltersProps) {
  const categories = facets?.categories ?? [];
  const colors = facets?.colors ?? [];
  const sizes = facets?.sizes ?? [];

  const { t } = useTranslation();

  const AVAILABILITY_OPTIONS: {
    value: ShopParams['availability'];
    labelKey: string;
  }[] = [
    { value: undefined, labelKey: 'storefront.shop.allAvailability' },
    { value: 'in_stock', labelKey: 'storefront.shop.inStock' },
    { value: 'out_of_stock', labelKey: 'storefront.shop.outOfStock' },
  ];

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
          <Button
            type="button"
            size="sm"
            variant={!categoryId ? 'primary' : 'secondary'}
            aria-pressed={!categoryId}
            onClick={() => onUpdate({ categoryId: undefined })}
          >
            <span>{t('storefront.shop.allCategories')}</span>
          </Button>
          {categories.map((item) => (
            <Button
              key={item.id}
              size="sm"
              variant={categoryId === item.id ? 'primary' : 'secondary'}
              aria-pressed={categoryId === item.id}
              onClick={() =>
                onUpdate({
                  categoryId: categoryId === item.id ? undefined : item.id,
                })
              }
              className={cn(
                'flex items-center justify-between rounded-control border px-2.5 py-1.5 text-left text-ui-sm transition-color-50',
              )}
            >
              <span className="truncate">{item.name}</span>
              <span className="text-xs opacity-75">{item.count}</span>
            </Button>
          ))}
        </div>
      </section>

      <section className="grid gap-2 ">
        <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.availability')}</h3>
        <div className="flex flex-wrap gap-2">
          {AVAILABILITY_OPTIONS.map((option) => {
            const selected = availability === option.value;
            return (
              <Button
                key={option.value ?? 'all'}
                type="button"
                size="sm"
                variant={selected ? 'primary' : 'secondary'}
                aria-pressed={selected}
                onClick={() => onUpdate({ availability: option.value })}
              >
                {t(option.labelKey)}
              </Button>
            );
          })}
        </div>
      </section>

      {colors.length > 0 ? (
        <section className="grid gap-2">
          <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.color')}</h3>
          <div className="flex flex-wrap gap-2">
            {colors.map((item) => (
              <Button
                key={item.value}
                size="sm"
                onClick={() =>
                  onUpdate({
                    color: color === item.value ? undefined : item.value,
                  })
                }
                variant={color === item.value ? 'primary' : 'secondary'}
                aria-pressed={color === item.value}
              >
                {item.value} ({item.count})
              </Button>
            ))}
          </div>
        </section>
      ) : null}

      {sizes.length > 0 ? (
        <section className="grid gap-2">
          <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.size')}</h3>
          <div className="flex flex-wrap gap-2">
            {sizes.map((item) => (
              <Button
                key={item.value}
                size="sm"
                onClick={() => onUpdate({ size: size === item.value ? undefined : item.value })}
                variant={size === item.value ? 'primary' : 'secondary'}
                aria-pressed={size === item.value}
              >
                {item.value} ({item.count})
              </Button>
            ))}
          </div>
        </section>
      ) : null}

      <section className="grid gap-2">
        <h3 className="text-ui-sm font-semibold text-ink">{t('storefront.shop.priceRange')}</h3>
        <PriceRangeForm
          key={`${minPrice ?? ''}-${maxPrice ?? ''}`}
          minPrice={minPrice}
          maxPrice={maxPrice}
          onApply={onUpdate}
        />
      </section>
    </div>
  );
}
