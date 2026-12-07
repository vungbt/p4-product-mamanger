import type { OptionGroupOption } from '@itclabs/react-ui';

type FacetEntry = { value: string; label: string; count: number };

type FacetOptionsConfig = {
  /** Label for a selected value the facets no longer return (defaults to the value). */
  labelOf?: (value: string) => string;
  /** Swatch color for the option-group `swatch` variant. */
  colorOf?: (value: string) => string | undefined;
};

/**
 * Facet values as option-group options with their product counts. Values that no longer match
 * stay listed (count 0, disabled) while selected, so shoppers can still see and remove them.
 */
export function facetOptions(
  entries: readonly FacetEntry[],
  selected: readonly string[] = [],
  { labelOf = (value) => value, colorOf }: FacetOptionsConfig = {},
): OptionGroupOption[] {
  const missing = selected
    .filter((value) => !entries.some((entry) => entry.value === value))
    .map((value) => ({ value, label: labelOf(value), count: 0 }));

  return [...entries, ...missing].map((entry) => ({
    value: entry.value,
    label: `${entry.label} (${entry.count})`,
    color: colorOf?.(entry.value),
    disabled: entry.count === 0 && !selected.includes(entry.value),
  }));
}
