import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  customVariantColor,
  matchVariantColor,
  variantColor,
} from '../src/libraries/variant-colors';

const colors = [
  { value: 'Đen', label: 'Black', color: '#000000' },
  { value: 'Trắng', label: 'White', color: '#FFFFFF' },
];

test('stored colour names match palette values and labels regardless of case or diacritics', () => {
  for (const value of ['Đen', 'đen', 'DEN', ' den ', 'BLACK', 'black']) {
    assert.equal(matchVariantColor(value, colors), colors[0]);
  }
  assert.equal(matchVariantColor('TRANG', colors), colors[1]);
  assert.equal(matchVariantColor('Tra\u0306\u0301ng', colors), colors[1]);
  assert.equal(matchVariantColor('Custom blue', colors), undefined);
  assert.deepEqual(customVariantColor('#12AbEF'), {
    value: '#12AbEF',
    label: '#12AbEF',
    color: '#12AbEF',
  });
  assert.deepEqual(customVariantColor('Custom blue'), {
    value: 'Custom blue',
    label: 'Custom blue',
    color: 'var(--color-muted)',
  });
});

test('variantColor falls back to a custom swatch for values outside the palette', () => {
  assert.equal(variantColor('đen', colors), colors[0]);
  assert.equal(variantColor('Custom blue', colors).color, 'var(--color-muted)');
});
