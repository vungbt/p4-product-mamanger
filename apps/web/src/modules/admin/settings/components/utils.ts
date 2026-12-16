import { setErrors } from '@itclabs/react-ui';
import { ApiSdkError, getErrorMessage } from '@p4/api-sdk/shared';
import type { TFunction } from 'i18next';
import * as v from 'valibot';

export function applySettingsFormError(
  form: Parameters<typeof setErrors>[0],
  error: unknown,
  fallback: string,
  setSubmitError: (message?: string) => void,
  onConflict?: () => void,
) {
  const unmatched =
    error instanceof ApiSdkError ? setErrors(form, error.fieldErrors).unmatched : [];

  if (error instanceof ApiSdkError && error.status === 409) {
    onConflict?.();
  }
  if (
    !(error instanceof ApiSdkError) ||
    !Object.keys(error.fieldErrors).length ||
    unmatched.length
  ) {
    setSubmitError(getErrorMessage(error, fallback));
  }
}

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
      v.check((val) => val === '' || /^\d+$/.test(val), t('adminSettings.numberRange')),
    );
  }

  const requiredInt = v.pipe(
    base,
    v.minLength(1, t('adminSettings.requiredField')),
    v.check((val) => /^\d+$/.test(val), t('adminSettings.numberRange')),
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
