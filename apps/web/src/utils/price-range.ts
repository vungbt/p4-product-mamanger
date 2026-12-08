import type { StorefrontProductFacetsQuery } from '@p4/api-sdk/shared';
import type { TFunction } from 'i18next';

export type PriceRange = Pick<StorefrontProductFacetsQuery, 'minPrice' | 'maxPrice'>;

/** Preset boundaries are rounded to this VND step so labels stay readable. */
const PRICE_STEP = 50_000;

const PRESET_COUNT = 4;

function roundUpToStep(value: number) {
  return Math.ceil(value / PRICE_STEP) * PRICE_STEP;
}

/** Splits the catalogue's price bounds into up to four contiguous, non-overlapping ranges. */
export function buildPricePresets(min: number, max: number): PriceRange[] {
  const step = Math.max(PRICE_STEP, roundUpToStep((max - min) / PRESET_COUNT));

  const cuts = Array.from({ length: PRESET_COUNT - 1 }, (_, index) =>
    roundUpToStep(min + step * (index + 1)),
  ).filter((cut, index, all) => cut > min && cut <= max && all.indexOf(cut) === index);

  if (cuts.length === 0) return [];

  return [
    { maxPrice: cuts[0] - 1 },
    ...cuts.slice(1).map((cut, index) => ({ minPrice: cuts[index], maxPrice: cut - 1 })),
    { minPrice: cuts[cuts.length - 1] },
  ];
}

/** Stable option value for a range; an open bound is left empty. */
export function priceRangeKey({ minPrice, maxPrice }: PriceRange) {
  return `${minPrice ?? ''}-${maxPrice ?? ''}`;
}

export function formatPriceRange(
  t: TFunction,
  formatCurrency: (value: number, currency: string) => string,
  { minPrice, maxPrice }: PriceRange,
) {
  if (minPrice !== undefined && maxPrice !== undefined)
    return t('storefront.shop.priceBetween', {
      min: formatCurrency(minPrice, 'VND'),
      max: formatCurrency(maxPrice, 'VND'),
    });

  if (maxPrice !== undefined)
    return t('storefront.shop.priceUnder', { max: formatCurrency(maxPrice + 1, 'VND') });

  return t('storefront.shop.priceFrom', { min: formatCurrency(minPrice ?? 0, 'VND') });
}
