import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { test } from 'node:test';
import YAML from 'yaml';
import { createApp } from '../dist/app.js';
import { documentationServerUrl } from '../dist/configs/openapi-docs.js';

test('Scalar uses current-origin servers and defaults to Node.js Axios', async () => {
  const previous = process.env.PUBLIC_API_URL;
  delete process.env.PUBLIC_API_URL;
  const server = createServer(createApp());
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    const address = server.address();
    assert.ok(address && typeof address !== 'string');
    const url = `http://127.0.0.1:${address.port}`;
    const response = await fetch(`${url}/api/openapi.json`);
    assert.equal(response.status, 200);
    const spec = await response.json();
    assert.deepEqual(spec.servers, [{ url: '/', description: 'Current API server' }]);
    for (const path of [
      '/api/processes/{id}',
      '/api/admin/imports/{resource}',
      '/api/admin/exports',
      '/api/orders/{id}/payment-attempts',
      '/api/returns/{id}/inspect',
      '/api/notifications',
    ])
      assert.ok(spec.paths[path], path);
    assert.equal(spec.paths['/api/orders/{id}/shipment'], undefined);
    const html = await fetch(`${url}/api/docs`).then((response) => response.text());
    assert.match(
      html,
      /"defaultHttpClient"\s*:\s*\{\s*"targetKey"\s*:\s*"node",\s*"clientKey"\s*:\s*"axios"\s*\}/,
    );
    const yaml = await fetch(`${url}/api/openapi.yaml`).then((response) => response.text());
    assert.equal(YAML.parse(yaml).info.title, 'P4 Commerce API');
    process.env.PUBLIC_API_URL = 'https://deploy.example.com';
    assert.equal(documentationServerUrl(), 'https://deploy.example.com');
    process.env.PUBLIC_API_URL = 'javascript:alert(1)';
    assert.throws(() => documentationServerUrl());
  } finally {
    if (previous === undefined) delete process.env.PUBLIC_API_URL;
    else process.env.PUBLIC_API_URL = previous;
    await new Promise((resolve) => server.close(resolve));
  }
});

test('openapi.yaml matches the routes and types in source', () => {
  const result = spawnSync(process.execPath, ['scripts/openapi/generate.mjs', '--check'], {
    cwd: new URL('..', import.meta.url),
    encoding: 'utf8',
  });

  assert.equal(result.status, 0, `${result.stdout}\n${result.stderr}`);
});

test('every operation is documented for FE consumers', async () => {
  const raw = await readFile(new URL('../openapi.yaml', import.meta.url), 'utf8');
  const spec = YAML.parse(raw);

  for (const [path, item] of Object.entries(spec.paths)) {
    assert.ok(path === '/' || !path.endsWith('/'), `${path} must not end with a slash`);

    for (const [method, operation] of Object.entries(item)) {
      const name = `${method.toUpperCase()} ${path}`;

      assert.notEqual(operation.summary, name, `${name} needs a summary`);
      assert.ok(operation.tags?.length, `${name} needs a tag`);
    }
  }

  for (const path of ['/api/addresses', '/api/cart']) {
    assert.deepEqual(
      spec.paths[path].get.security,
      [{ sessionCookie: [] }, { bearerAuth: [] }],
      path,
    );
  }
  assert.ok(spec.paths['/api/orders'].post.requestBody);
  assert.ok(
    spec.paths['/api/orders'].post.parameters.some((item) => item.name === 'Idempotency-Key'),
  );
});

test('legacy category lists document optional pagination metadata', async () => {
  const spec = YAML.parse(await readFile(new URL('../openapi.yaml', import.meta.url), 'utf8'));
  const schema =
    spec.paths['/api/categories'].get.responses['200'].content['application/json'].schema;
  assert.equal(schema.properties.meta.$ref, '#/components/schemas/PaginationMeta');
  assert.ok(!schema.required.includes('meta'), 'unpaginated legacy clients remain supported');
  assert.deepEqual(
    spec.components.schemas.PaginationMeta.required.sort(),
    ['page', 'pageSize', 'total', 'totalPages'].sort(),
  );
});

test('request bodies document null, required and helper-named fields as the handlers read them', async () => {
  const spec = YAML.parse(await readFile(new URL('../openapi.yaml', import.meta.url), 'utf8'));
  const body = (path, method) =>
    spec.paths[path][method].requestBody.content['application/json'].schema;

  // `x === null ? null : body.integer('x')`: null is accepted and omitting the field is rejected.
  const shipping = body('/api/admin/shipping-methods', 'post');
  assert.deepEqual(shipping.properties.freeAbove.type, ['integer', 'null']);
  assert.ok(shipping.required.includes('freeAbove'));

  // `x === undefined || x === null ? null : …` (either order): null and omission are both accepted.
  const promotion = body('/api/admin/promotions', 'post');
  assert.deepEqual(promotion.properties.maxDiscount.type, ['integer', 'null']);
  assert.ok(!promotion.required.includes('maxDiscount'));
  assert.deepEqual(body('/api/admin/posts', 'post').properties.thumbnailFileId.type, [
    'string',
    'null',
  ]);

  // A validate({ rules }) entry keeps the null the handler accepts.
  assert.deepEqual(body('/api/coupons', 'post').properties.usageLimit.type, ['integer', 'null']);

  // Field names passed to a local helper: `date('startsAt')`.
  assert.deepEqual(promotion.properties.startsAt.type, ['string', 'null']);
  assert.ok(promotion.properties.categoryIds);
  assert.ok(body('/api/admin/banners', 'post').properties.endsAt);

  // A parser that rejects undefined makes the field required.
  assert.ok(body('/api/shipping/quotes', 'post').required.includes('items'));
  assert.ok(body('/api/admin/exports', 'post').required.includes('resource'));
  assert.ok(!body('/api/products', 'post').required.includes('variants'));
});

test('list query schemas expose implemented filters and optional metadata for legacy picklists', async () => {
  const spec = YAML.parse(await readFile(new URL('../openapi.yaml', import.meta.url), 'utf8'));
  const params = (path) =>
    Object.fromEntries(
      spec.paths[path].get.parameters
        .filter((parameter) => parameter.in === 'query')
        .map((parameter) => [parameter.name, parameter.schema]),
    );
  assert.deepEqual(params('/api/notifications').readStatus.enum, ['all', 'read', 'unread']);
  assert.ok(params('/api/admin/inventory/movements').kind.enum.includes('return'));
  assert.ok(params('/api/admin/support/tickets').status.enum.includes('closed'));
  assert.deepEqual(params('/api/processes/{id}/items').sortBy.enum, [
    'index',
    'state',
    'createdAt',
  ]);
  assert.deepEqual(params('/api/admin/posts/{id}/revisions').sortBy.enum, ['version', 'createdAt']);
  for (const path of [
    '/api/post-categories',
    '/api/post-tags',
    '/api/collections',
    '/api/admin/notification-templates',
  ]) {
    const operation = spec.paths[path].get;
    const schema = operation.responses['200'].content['application/json'].schema;
    assert.equal(schema.properties.meta.$ref, '#/components/schemas/PaginationMeta', path);
    assert.ok(!schema.required.includes('meta'), `${path}: legacy array callers remain compatible`);
    for (const field of ['q', 'page', 'pageSize', 'sortBy', 'sortOrder'])
      assert.ok(params(path)[field], `${path}: missing ${field}`);
  }
});

test('platform navigation and SDK documentation cover every operation without weakening security', async () => {
  const spec = YAML.parse(await readFile(new URL('../openapi.yaml', import.meta.url), 'utf8'));
  const groups = spec['x-tagGroups'];
  assert.deepEqual(
    groups.map((group) => group.name),
    ['Storefront', 'Admin', 'Shared', 'Integration', 'Operations'],
  );
  const tags = new Set(groups.flatMap((group) => group.tags));
  let count = 0;
  for (const [path, item] of Object.entries(spec.paths)) {
    for (const operation of Object.values(item)) {
      if (!operation.operationId) continue;
      count++;
      assert.ok(tags.has(operation.tags[0]), path);
      assert.ok(operation['x-platform'], path);
      assert.ok(operation['x-resource'], path);
      assert.ok(operation['x-sdk'].hook.startsWith('use'), path);
      assert.match(operation.description, /Platform và SDK/);
      assert.match(operation['x-codeSamples'][0].source, /@p4\/api-sdk\/react/);
    }
  }
  assert.ok(count > 250);
  const publicList = spec.paths['/api/products'].get;
  const create = spec.paths['/api/products'].post;
  assert.equal(publicList['x-platform'], 'storefront');
  assert.equal(publicList['x-sdk'].resourceHook, 'useStorefrontProducts');
  assert.deepEqual(publicList.security, []);
  assert.equal(create['x-platform'], 'admin');
  assert.match(create.description, /write:Catalog/);
  assert.ok(create.security.length);
  assert.equal(spec.paths['/api/admin/products'].get['x-sdk'].resourceHook, 'useProducts');
  assert.equal(spec.paths['/api/files/uploads/batch'].post['x-platform'], 'shared');
  assert.equal(spec.paths['/api/payments/webhook/stripe'].post['x-platform'], 'integration');
  assert.equal(spec.paths['/health'].get['x-platform'], 'operations');
});
