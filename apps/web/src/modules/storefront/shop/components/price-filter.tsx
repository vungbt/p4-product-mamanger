import {
  Alert,
  Button,
  Form,
  FormField,
  FormSubmit,
  NumberInput,
  OptionGroup,
  useAppForm,
  useFormatters,
} from '@itclabs/react-ui';
import type { StorefrontProductFacets } from '@p4/api-sdk/shared';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import * as v from 'valibot';
import {
  buildPricePresets,
  formatPriceRange,
  type PriceRange,
  priceRangeKey,
} from '@/utils/price-range';

type PriceRangeValues = {
  minPrice: number | null;
  maxPrice: number | null;
};

type PriceFilterProps = PriceRange & {
  bounds?: StorefrontProductFacets['range'];
  onChange: (next: PriceRange) => void;
};

function PriceRangeForm({ minPrice, maxPrice, onChange }: Omit<PriceFilterProps, 'bounds'>) {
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

      if (nextMin !== undefined && nextMax !== undefined && nextMin > nextMax) {
        setRangeError(t('storefront.shop.invalidPriceRange'));
        return;
      }

      setRangeError(undefined);
      onChange({ minPrice: nextMin, maxPrice: nextMax });
    },
  });

  return (
    <Form form={form} schema={schema} className="grid gap-2">
      <span className="text-ui-sm font-medium text-ink">{t('storefront.shop.customPrice')}</span>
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

/** Preset ranges apply instantly; the custom range form covers anything else. */
export default function PriceFilter({ minPrice, maxPrice, bounds, onChange }: PriceFilterProps) {
  const { t } = useTranslation();

  const { formatCurrency } = useFormatters();

  const presets =
    bounds?.minPrice != null && bounds.maxPrice != null
      ? buildPricePresets(bounds.minPrice, bounds.maxPrice)
      : [];

  const selectedKey = priceRangeKey({ minPrice, maxPrice });

  const options = [
    { value: priceRangeKey({}), label: t('storefront.shop.all') },
    ...presets.map((preset) => ({
      value: priceRangeKey(preset),
      label: formatPriceRange(t, formatCurrency, preset),
    })),
  ];

  const selectPreset = (key: string) =>
    onChange(presets.find((preset) => priceRangeKey(preset) === key) ?? {});

  return (
    <div className="grid gap-4">
      {presets.length > 0 ? (
        <OptionGroup
          label={t('storefront.shop.priceRange')}
          variant="chip"
          size="sm"
          options={options}
          value={options.some((option) => option.value === selectedKey) ? selectedKey : undefined}
          onValueChange={selectPreset}
        />
      ) : null}

      <PriceRangeForm
        key={selectedKey}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onChange={onChange}
      />
    </div>
  );
}
