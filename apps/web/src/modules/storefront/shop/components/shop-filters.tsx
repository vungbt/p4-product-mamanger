import {
  Alert,
  Button,
  Form,
  FormField,
  FormSubmit,
  NumberInput,
  useAppForm,
} from '@itclabs/react-ui';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import type useShopPage from '@/modules/storefront/shop/hooks/use-shop-page';

type ShopState = ReturnType<typeof useShopPage>;
type FacetsData = NonNullable<ShopState['facets']>;
type ShopParams = ShopState['params'];

type ShopFiltersProps = {
  facets?: FacetsData;
  categoryId?: string;
  color?: string;
  size?: string;
  availability?: ShopParams['availability'];
  minPrice?: number;
  maxPrice?: number;
  hasFilters: boolean;
  facetsError?: string;
  onRetryFacets: () => void;
  onUpdate: (next: Partial<ShopParams>) => void;
  onClearAll: () => void;
};

const AVAILABILITY_OPTIONS: {
  value: ShopParams['availability'];
  labelKey: string;
}[] = [
  { value: undefined, labelKey: 'storefront.shop.allAvailability' },
  { value: 'in_stock', labelKey: 'storefront.shop.inStock' },
  { value: 'out_of_stock', labelKey: 'storefront.shop.outOfStock' },
];

function FacetChipGroup({
  title,
  items,
  selectedValue,
  onSelect,
}: {
  title: string;
  items: { value: string; count: number }[];
  selectedValue?: string;
  onSelect: (value?: string) => void;
}) {
  if (items.length === 0) return null;

  return (
    <section className="grid gap-2">
      <h3 className="text-ui-sm font-semibold text-ink">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const selected = selectedValue === item.value;

          return (
            <Button
              key={item.value}
              type="button"
              size="sm"
              variant={selected ? 'primary' : 'secondary'}
              aria-pressed={selected}
              onClick={() => onSelect(selected ? undefined : item.value)}
            >
              {item.value} ({item.count})
            </Button>
          );
        })}
      </div>
    </section>
  );
}

type PriceRangeValues = {
  minPrice: number | null;
  maxPrice: number | null;
};

function PriceRangeForm({
  minPrice,
  maxPrice,
  onApply,
}: {
  minPrice?: number;
  maxPrice?: number;
  onApply: (next: Pick<ShopParams, 'minPrice' | 'maxPrice'>) => void;
}) {
  const { t } = useTranslation();

  const [rangeError, setRangeError] = useState<string>();

  const schema = useMemo(() => {
    const priceField = v.nullish(
      v.pipe(v.number(), v.safeInteger(), v.minValue(0, t('storefront.shop.invalidPriceInput'))),
    );

    return { minPrice: priceField, maxPrice: priceField };
  }, [t]);

  const defaultValues: PriceRangeValues = {
    minPrice: minPrice ?? null,
    maxPrice: maxPrice ?? null,
  };

  const form = useAppForm({
    defaultValues,
    onSubmit: ({ value }) => {
      const nextMin = value.minPrice ?? undefined;
      const nextMax = value.maxPrice ?? undefined;

      if (nextMin != null && nextMax != null && nextMin > nextMax) {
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
          <NumberInput
            min={0}
            controls={false}
            placeholder={t('storefront.shop.minPrice')}
            aria-label={t('storefront.shop.minPrice')}
          />
        </FormField>
        <FormField name="maxPrice" className="mb-0">
          <NumberInput
            min={0}
            controls={false}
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
          <Button
            type="button"
            size="sm"
            variant={!categoryId ? 'primary' : 'secondary'}
            aria-pressed={!categoryId}
            className="w-full justify-between"
            onClick={() => onUpdate({ categoryId: undefined })}
          >
            <span>{t('storefront.shop.allCategories')}</span>
          </Button>
          {categories.map((item) => {
            const selected = categoryId === item.id;

            return (
              <Button
                key={item.id}
                type="button"
                size="sm"
                variant={selected ? 'primary' : 'secondary'}
                aria-pressed={selected}
                className="w-full justify-between"
                onClick={() => onUpdate({ categoryId: selected ? undefined : item.id })}
              >
                <span className="truncate">{item.name}</span>
                <span className="text-xs opacity-75">{item.count}</span>
              </Button>
            );
          })}
        </div>
      </section>

      <section className="grid gap-2">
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

      <FacetChipGroup
        title={t('storefront.shop.color')}
        items={colors}
        selectedValue={color}
        onSelect={(next) => onUpdate({ color: next })}
      />

      <FacetChipGroup
        title={t('storefront.shop.size')}
        items={sizes}
        selectedValue={size}
        onSelect={(next) => onUpdate({ size: next })}
      />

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
