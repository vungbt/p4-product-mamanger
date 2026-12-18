import type { TFunction } from 'i18next';
import * as v from 'valibot';

export function intField(
  t: TFunction,
  options?: { optional?: boolean; min?: number; max?: number },
) {
  const base = v.pipe(
    v.union([v.string(), v.number(), v.null(), v.undefined()]),
    v.transform((val) => (val == null ? '' : String(val).trim())),
  );

  if (options?.optional) {
    return v.pipe(
      base,
      v.check((val) => val === '' || /^\d+$/.test(val), t('adminSettings.invalidNumber')),
    );
  }

  const requiredInt = v.pipe(
    base,
    v.minLength(1, t('adminSettings.requiredField')),
    v.check((val) => val === '' || /^\d+$/.test(val), t('adminSettings.invalidNumber')),
  );

  if (options?.min != null && options?.max != null) {
    const msg = t('adminSettings.numberRange', { min: options.min, max: options.max });
    return v.pipe(
      requiredInt,
      v.transform(Number),
      v.minValue(options.min, msg),
      v.maxValue(options.max, msg),
    );
  }

  return requiredInt;
}

export const NATIONWIDE = '*';

export function isNationwide(cities: string[]): boolean {
  return cities.includes(NATIONWIDE);
}

export function parseCities(raw: string): string[] {
  const parsed = raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return parsed.length ? parsed : [NATIONWIDE];
}
