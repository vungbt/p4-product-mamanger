import type { NextFunction, Request, Response } from 'express';
import Validator from 'validatorjs';
import { InputValidError } from '../shared/errors.js';

export type ValidationConfig = {
  data?: Record<string, unknown>;
  rules: Record<string, string>;
  attributes?: Record<string, string>;
  messages?: Record<string, string>;
};

type AttributeMap = Record<string, string>;
type ValidationOptions = Omit<ValidationConfig, 'data'> & {
  data?: Record<string, unknown>;
  source?: 'body' | 'query';
  /** Query fields that may repeat (`?size=M&size=L`); each value is checked with the field's rule. */
  arrayFields?: readonly string[];
};

/** Upper bound for values of one repeated query field. */
export const MAX_QUERY_LIST_ITEMS = 20;

function asObjectMap(value: unknown): Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return value as Record<string, string>;
}

/** Report query `size.0` as `size` so clients map repeated query values to one field. */
function fieldErrors(errors: Record<string, string[]>) {
  const merged: Record<string, string[]> = {};

  for (const [key, messages] of Object.entries(errors)) {
    const field = /^[^.]+\.\d+$/.test(key) ? key.slice(0, key.indexOf('.')) : key;

    merged[field] = [...(merged[field] ?? []), ...messages];
  }

  return merged;
}

/** Validate body or scalar query parameters using validatorjs and the request locale. */
export function validate(config: ValidationOptions) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const lang = req.language?.split('-')[0] || 'vi';
      Validator.useLang(lang);

      const attributeNs = asObjectMap(req.t('validator:attribute', { returnObjects: true }));
      const messageNs = asObjectMap(req.t('validator:message', { returnObjects: true }));

      const source = config.source ?? 'body';
      const data = { ...(config.data ?? (source === 'query' ? req.query : req.body) ?? {}) };
      const rules = { ...config.rules };

      if (source === 'query') {
        const errors: Record<string, string[]> = {};

        for (const [field, rule] of Object.entries(config.rules)) {
          const value = data[field];
          if (value === undefined) continue;

          if (config.arrayFields?.includes(field)) {
            const items = Array.isArray(value) ? value : [value];

            if (items.some((item) => typeof item !== 'string')) {
              errors[field] = [req.t('validator:message.query_string')];
              continue;
            }

            data[field] = items.map((item: string) => item.trim());
            rules[field] = `array|max:${MAX_QUERY_LIST_ITEMS}`;
            // validatorjs skips every array item when the item rule contains `sometimes`.
            rules[`${field}.*`] = rule
              .split('|')
              .filter((part) => part !== 'sometimes')
              .join('|');
            continue;
          }

          if (typeof value !== 'string') {
            errors[field] = [req.t('validator:message.query_string')];
          } else {
            data[field] = value.trim();
          }
        }

        if (Object.keys(errors).length) {
          next(new InputValidError(req.t('error:input_valid_error'), errors));
          return;
        }
      }

      const validator = new Validator(data, rules, {
        ...messageNs,
        ...(config.messages ?? {}),
      });

      const attributes: AttributeMap = {
        ...attributeNs,
        ...(config.attributes ?? {}),
      };
      validator.setAttributeNames(attributes);

      if (validator.fails()) {
        next(
          new InputValidError(
            req.t('error:input_valid_error'),
            source === 'query'
              ? fieldErrors(validator.errors.errors as Record<string, string[]>)
              : (validator.errors.errors as Record<string, string[]>),
          ),
        );
        return;
      }

      if (source === 'body') req.body = validator.input;
      next();
    } catch (error) {
      next(error);
    }
  };
}
