import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createInstance } from 'i18next';
import { validateAddressesListQuery } from '../dist/modules/addresses/addresses.validation.js';
import { validateCouponsListQuery } from '../dist/modules/coupons/coupons.validation.js';
import { validateOrdersListQuery } from '../dist/modules/orders/orders.validation.js';
import { validateProductsListQuery } from '../dist/modules/products/products.validation.js';
import { validateRefundsListQuery } from '../dist/modules/refunds/refunds.validation.js';
import { validateReviewsListQuery } from '../dist/modules/reviews/reviews.validation.js';

const i18n = createInstance();
await i18n.init({
  lng: 'en',
  resources: {
    en: Object.fromEntries(
      ['validator', 'error'].map((ns) => [
        ns,
        JSON.parse(readFileSync(new URL(`../src/language/en/${ns}.json`, import.meta.url), 'utf8')),
      ]),
    ),
  },
});
const validators = [
  validateProductsListQuery,
  validateOrdersListQuery,
  validateCouponsListQuery,
  validateRefundsListQuery,
  validateReviewsListQuery,
  validateAddressesListQuery,
];

function parse(validator, query) {
  const req = {
    query: Object.freeze(query),
    body: { keep: true },
    language: 'en',
    t: i18n.t.bind(i18n),
  };
  const res = { locals: {} };
  let error;
  validator(req, res, (failure) => {
    error = failure;
  });
  assert.deepEqual(req.body, { keep: true });
  if (error) throw error;
  return res.locals.listQuery;
}

for (const [index, validator] of validators.entries()) {
  test(`${['products', 'orders', 'coupons', 'refunds', 'reviews', 'addresses'][index]}: strict pagination, scalar inputs and sort allowlist`, () => {
    for (const query of [
      { page: '2abc' },
      { page: '1.5' },
      { pageSize: '101' },
      { pageSize: { toString: 'invalid' } },
      { pageSize: '0' },
      { page: '9007199254740991', pageSize: '100' },
      { q: [] },
      { q: {} },
      { unsupportedFilter: 'ignored-before' },
      { sortBy: 'name; SELECT 1' },
      { sortOrder: 'descending' },
    ]) {
      assert.throws(
        () => parse(validator, query),
        (error) =>
          error.statusCode === 400 &&
          error.code === 'input_valid_error' &&
          Object.keys(error.extensions).length > 0,
      );
    }
    const result = parse(validator, { page: ' 2 ', pageSize: '20', q: ' test ' });
    assert.equal(result.page, 2);
    assert.equal(result.pageSize, 20);
    assert.equal(result.q, 'test');
  });
}

test('resource filters keep numeric zero and boolean false; reject invalid ranges and enums', () => {
  const products = parse(validateProductsListQuery, {
    minPrice: '0',
    maxPrice: '0',
    minStock: '0',
    maxStock: '0',
    sortBy: 'stock',
  });
  assert.equal(products.maxStock, 0);
  assert.equal(products.maxPrice, 0);
  assert.equal(parse(validateCouponsListQuery, { isActive: 'false' }).isActive, false);
  assert.equal(parse(validateAddressesListQuery, { isDefault: 'false' }).isDefault, false);
  for (const [validator, query] of [
    [validateProductsListQuery, { minPrice: '20', maxPrice: '10' }],
    [validateProductsListQuery, { minStock: '2', maxStock: '1' }],
    [validateProductsListQuery, { categoryId: 'bad-id' }],
    [validateOrdersListQuery, { status: 'unknown' }],
    [validateOrdersListQuery, { minTotal: '2', maxTotal: '1' }],
    [validateOrdersListQuery, { paymentStatus: 'refunded' }],
    [validateOrdersListQuery, { shipmentStatus: 'unknown' }],
    [validateRefundsListQuery, { minAmount: '2', maxAmount: '1' }],
    [validateRefundsListQuery, { orderId: {} }],
    [validateReviewsListQuery, { rating: '6' }],
    [validateCouponsListQuery, { isActive: '0' }],
    [validateCouponsListQuery, { type: 'unknown' }],
  ]) {
    assert.throws(
      () => parse(validator, query),
      (error) => error.code === 'input_valid_error',
    );
  }
});

test('date ranges accept ISO dates and UTC timestamps; reject malformed dates and inverted ranges', () => {
  for (const validator of [validateOrdersListQuery, validateRefundsListQuery]) {
    for (const query of [
      { createdFrom: '2026-02-30' },
      { createdFrom: '2026' },
      { createdTo: '11/05/2026' },
      { createdFrom: '2026-11-05', createdTo: '2026-11-04' },
    ]) {
      assert.throws(
        () => parse(validator, query),
        (error) => error.code === 'input_valid_error',
      );
    }
    assert.equal(
      parse(validator, { createdFrom: '2026-11-05T12:00:00Z', createdTo: '2026-11-05' }).createdTo,
      '2026-11-05',
    );
    assert.equal(
      parse(validator, { createdTo: '2026-11-05T12:00:00.000Z' }).createdTo,
      '2026-11-05T12:00:00.000Z',
    );
  }
});

test('legacy array endpoints remain unpaginated without list parameters', () => {
  for (const validator of [
    validateCouponsListQuery,
    validateRefundsListQuery,
    validateReviewsListQuery,
    validateAddressesListQuery,
  ]) {
    assert.equal(parse(validator, {}), undefined);
    assert.ok(parse(validator, { page: '1' }));
  }
  assert.equal(
    parse(validateRefundsListQuery, { orderId: '00000000-0000-4000-a000-000000000001' }),
    undefined,
  );
  assert.equal(parse(validateProductsListQuery, {}).pageSize, 10);
  assert.equal(parse(validateOrdersListQuery, {}).pageSize, 10);
});

// Model/query stubs exercise the service SQL without opening a database connection.
test('facets omit only their own filters and start all four queries concurrently', async (t) => {
  const { facets } = await import('../dist/modules/discovery/discovery.service.js');
  const { sequelize } = await import('../dist/sequelize/models/index.js');
  const statements = [];
  const finish = [];
  t.mock.method(sequelize, 'query', (sql) => {
    statements.push(sql);
    return new Promise((resolve) => finish.push(() => resolve([[], {}])));
  });
  const query = Object.freeze({
    page: 1,
    pageSize: 10,
    size: ["L' OR 1=1 --", 'XL'],
    color: ['Blue'],
    categoryId: ['category-id', 'other-id'],
    q: 'shirt%_',
    availability: 'in_stock',
    minRating: 4,
    minPrice: 100,
    maxPrice: 200,
    minStock: 0,
    maxStock: 10,
  });
  const pending = facets(query);
  assert.equal(statements.length, 4);
  for (const resolve of finish) resolve();
  assert.deepEqual(await pending, { sizes: [], colors: [], categories: [], range: null });

  const [sizes, colors, categories, range] = statements;
  for (const sql of statements) {
    assert.match(sql, /p.status = 'active'/);
    assert.equal(sql.match(/v.status = 'active'/g)?.length, 1);
    assert.match(sql, /v.on_hand - v.reserved > 0/);
    assert.match(sql, /AVG\(r.rating\)/);
    assert.match(sql, /p.stock >= 0 AND p.stock <= 10/);
    assert.ok(sql.includes(sequelize.escape('%shirt\\%\\_%')));
  }
  assert.doesNotMatch(sizes, /v.size IN/);
  assert.match(sizes, /LOWER\(v.size\) <> 'default'/);
  assert.match(colors, /LOWER\(v.color\) <> 'default'/);
  assert.match(sizes, /v.color IN \('Blue'\).*v.price >= 100.*v.price <= 200/);
  assert.doesNotMatch(colors, /v.color IN/);
  assert.ok(
    colors.includes(`v.size IN (${query.size.map((size) => sequelize.escape(size)).join(', ')})`),
  );
  assert.doesNotMatch(categories, /p.category_id IN/);
  assert.match(categories, /EXISTS \(SELECT 1 FROM product_variants v/);
  for (const sql of [sizes, colors, range]) assert.doesNotMatch(sql, /EXISTS/);
  for (const sql of [sizes, colors, range])
    assert.match(sql, /p.category_id IN \('category-id', 'other-id'\)/);
  assert.match(range, /FILTER \(WHERE v.price >= 100 AND v.price <= 200\)/);
  assert.doesNotMatch(range.split('FROM products')[1], /v.price [<>]=/);
});

test('storefront always requires an active eligible variant; admin stays unchanged', async (t) => {
  const { listProducts } = await import('../dist/modules/products/products.service.js');
  const { ProductModel } = await import('../dist/sequelize/models/index.js');
  const { Op } = await import('sequelize');
  const options = [];
  t.mock.method(ProductModel, 'findAndCountAll', async (query) => {
    options.push(query);
    return { rows: [], count: 0 };
  });
  const query = { page: 1, pageSize: 10 };
  await listProducts(query);
  await listProducts(query, true);
  await listProducts({ ...query, size: ['M', 'L'], color: ['Blue'] });
  const predicates = options[0].where[Op.and];
  assert.deepEqual(predicates[0], { status: 'active' });
  assert.match(predicates[1].val, /EXISTS .*v.status = 'active'/);
  assert.equal(options[1].where, undefined);
  assert.match(options[2].where[Op.and][1].val, /v.size IN \('M', 'L'\) AND v.color IN \('Blue'\)/);
});

test('repeated product filters normalize to distinct arrays; single values still work', () => {
  const single = parse(validateProductsListQuery, { size: ' m ', color: 'Blue' });
  assert.deepEqual(single.size, ['M']);
  assert.deepEqual(single.color, ['blue']);

  const many = parse(validateProductsListQuery, {
    size: ['m', 'L', 'M'],
    categoryId: ['8a6e0804-2bd0-4672-b79d-d97027f9071e', '1db66f24-4d81-45f2-ae29-0c716b7eb8d8'],
  });
  assert.deepEqual(many.size, ['M', 'L']);
  assert.equal(many.categoryId.length, 2);

  for (const query of [
    { categoryId: ['8a6e0804-2bd0-4672-b79d-d97027f9071e', 'bad'] },
    { size: Array.from({ length: 21 }, (_, index) => `S${index}`) },
    { size: { x: '1' } },
  ])
    assert.throws(() => parse(validateProductsListQuery, query), /input_valid_error|InputValid/i);
});
