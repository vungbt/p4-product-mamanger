import { useTranslation } from 'react-i18next';

export type VariantColorOption = { value: string; label: string; color: string };

/** Palette admins pick variant colors from; variants store the value lower-cased ("đen"). */
const VARIANT_COLORS = [
  { value: 'Đen', color: '#000000', key: 'black' },
  { value: 'Trắng', color: '#FFFFFF', key: 'white' },
  { value: 'Xám', color: '#808080', key: 'gray' },
  { value: 'Be', color: '#D9C5A0', key: 'beige' },
  { value: 'Nâu', color: '#795548', key: 'brown' },
  { value: 'Đỏ', color: '#D32F2F', key: 'red' },
  { value: 'Hồng', color: '#EC407A', key: 'pink' },
  { value: 'Cam', color: '#F57C00', key: 'orange' },
  { value: 'Vàng', color: '#FBC02D', key: 'yellow' },
  { value: 'Xanh lá', color: '#388E3C', key: 'green' },
  { value: 'Xanh dương', color: '#1976D2', key: 'blue' },
  { value: 'Navy', color: '#000080', key: 'navy' },
  { value: 'Tím', color: '#7B1FA2', key: 'purple' },
] as const;

/** The palette with labels in the current language. */
export function useVariantColors(): VariantColorOption[] {
  const { t } = useTranslation();

  return VARIANT_COLORS.map(({ value, color, key }) => ({
    value,
    color,
    label: t(`colors.${key}`),
  }));
}

function normalizeColor(value: string) {
  return value.trim().normalize('NFD').replace(/\p{M}/gu, '').replace(/[đĐ]/g, 'd').toLowerCase();
}

/** Palette entry for a stored or typed color, ignoring case and Vietnamese diacritics. */
export function matchVariantColor(value: string, options: readonly VariantColorOption[]) {
  const normalized = normalizeColor(value);

  return options.find((option) =>
    [option.value, option.label].some((candidate) => normalizeColor(candidate) === normalized),
  );
}

/** A color outside the palette: hex values render as themselves, names as a neutral swatch. */
export function customVariantColor(value: string): VariantColorOption {
  return {
    value,
    label: value,
    color: /^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(value)
      ? value
      : 'var(--color-muted)',
  };
}

/** Palette entry for any value, falling back to a custom swatch. */
export function variantColor(value: string, options: readonly VariantColorOption[]) {
  return matchVariantColor(value, options) ?? customVariantColor(value);
}
