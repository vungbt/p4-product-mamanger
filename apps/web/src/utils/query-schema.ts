import * as v from 'valibot';

/**
 * A URL param that may repeat (`?size=M&size=L`): one value arrives as a string, several as an
 * array. Invalid items are dropped instead of discarding the whole list; duplicates are removed.
 */
export function queryListSchema(item: v.GenericSchema<string, string>) {
  return v.pipe(
    v.optional(v.union([v.string(), v.array(v.string())])),
    v.transform((value) => {
      const items = [value ?? []].flat().filter((entry) => v.is(item, entry));

      return items.length ? [...new Set(items)] : undefined;
    }),
  );
}
