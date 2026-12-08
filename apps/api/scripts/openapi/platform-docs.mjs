import { operationNames } from '../../../../libs/api-sdk/scripts/operation-names.mjs';
import { FIELD_DESCRIPTIONS, SCHEMA_DESCRIPTIONS } from './metadata.mjs';

const platforms = {
  storefront: {
    name: 'Storefront',
    description: 'Catalog công khai và các luồng mua hàng của khách.',
  },
  admin: {
    name: 'Admin',
    description: 'Quản trị tài nguyên; backend kiểm tra quyền theo operation.',
  },
  shared: {
    name: 'Shared',
    description: 'Auth, hồ sơ, file, process và tài nguyên theo owner/quyền dùng chung.',
  },
  integration: {
    name: 'Integration',
    description: 'Callback/provider/webhook; dùng xác thực riêng của tích hợp.',
  },
  operations: { name: 'Operations', description: 'Health, metrics và vận hành hệ thống.' },
};

const shortHooks = {
  get_api_admin_products: 'useProducts',
  get_api_admin_products_id: 'useProduct',
  get_api_admin_products_id_variants: 'useProductVariants',
  get_api_products: 'useStorefrontProducts',
  get_api_products_facets: 'useStorefrontProductFacets',
  get_api_products_id: 'useStorefrontProduct',
  get_api_products_by_slug_slug: 'useProductBySlug',
  post_api_products: 'useCreateProduct',
  patch_api_products_id: 'useUpdateProduct',
  delete_api_products_id: 'useDeleteProduct',
  patch_api_products_id_publication: 'useUpdateProductPublication',
  post_api_products_id_variants: 'useCreateProductVariant',
  patch_api_products_id_variants_variantId: 'useUpdateProductVariant',
  patch_api_products_id_variants_variantId_images: 'useUpdateProductVariantImages',
  post_api_products_id_images: 'useAddProductImage',
  delete_api_products_id_images_imageId: 'useRemoveProductImage',
  get_api_categories: 'useCategories',
  get_api_categories_id: 'useCategory',
  post_api_categories: 'useCreateCategory',
  put_api_categories_id: 'useUpdateCategory',
  delete_api_categories_id: 'useDeleteCategory',
  get_api_me_capabilities: 'useCapabilities',
};

/** Resource hooks whose body is narrower than the OpenAPI schema; the sample uses the hook's type. */
const resourceBodyTypes = {
  useUpdateCategory: 'CategoryInput',
  useUpdateProduct: 'ProductUpdateInput',
};

const parameterExamples = {
  q: 'áo',
  slug: 'ao-thun-cotton-p4',
  size: 'M',
  color: 'black',
  minPrice: 100000,
  maxPrice: 500000,
  minStock: 0,
  maxStock: 100,
  minRating: 4,
  rating: 5,
  page: 1,
  pageSize: 10,
  type: 'order.placed',
  action: 'update',
  resourceType: 'product',
  city: 'Hà Nội',
  name: 'ao-thun.jpg',
  names: 'ao-thun-1.jpg,ao-thun-2.jpg',
  token: 'token-trong-email',
  callbackURL: '/',
};

function scalarExample(name, schema) {
  if (schema.enum?.length) return schema.enum[0];
  if (parameterExamples[name] !== undefined) return parameterExamples[name];
  if (schema.example !== undefined) return schema.example;
  if (schema.default !== undefined) return schema.default;
  if (schema.type === 'integer' || schema.type === 'number') return schema.minimum ?? 1;
  if (schema.type === 'boolean') return true;
  if (schema.format === 'date-time') return '2026-01-01T00:00:00.000Z';
  if (schema.format === 'date') return '2026-01-01';
  if (schema.format === 'uuid' || /Id$/.test(name)) return '11111111-1111-4111-8111-111111111111';
  return 'string';
}

/** A value of the parameter's own type: arrays stay arrays, dates stay dates. */
function parameterExample(parameter) {
  const schema = parameter.schema ?? {};

  if (parameter.example !== undefined) return parameter.example;
  if (schema.type === 'array') return [scalarExample(parameter.name, schema.items ?? {})];
  return scalarExample(parameter.name, schema);
}

/** A TypeScript object literal in the repo's style: bare keys, single quotes, trailing commas. */
function literal(value, indent = '') {
  const inner = `${indent}  `;

  if (Array.isArray(value)) return `[${value.map((item) => literal(item, indent)).join(', ')}]`;
  if (value && typeof value === 'object') {
    const entries = Object.entries(value).map(
      ([key, item]) =>
        `${inner}${/^[A-Za-z_$][\w$]*$/.test(key) ? key : `'${key}'`}: ${literal(item, inner)},`,
    );

    return entries.length ? `{\n${entries.join('\n')}\n${indent}}` : '{}';
  }
  if (typeof value === 'string')
    return `'${value.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;
  return String(value);
}

/**
 * One shape for every operation: a typed `query` constant, the hook call, and the named
 * `…Response` type. Resource hooks take the query/id directly; generated hooks take
 * `{ params: { path, query } }`.
 */
function sdkSample(operation, method, names, alias) {
  const hook = alias ?? names.hook;
  const parameters = operation.parameters ?? [];
  const queryEntries = parameters
    .filter((p) => p.in === 'query')
    .map((p) => [p.name, parameterExample(p)]);
  // useCapabilities scopes the cache by account although the endpoint reads the session.
  const pathNames =
    alias === 'useCapabilities'
      ? ['accountId']
      : parameters.filter((p) => p.in === 'path').map((p) => p.name);
  const hasQuery = queryEntries.length > 0;
  const types = [...(hasQuery ? [names.query] : []), names.response];
  const imports = `import { ${hook} } from '@p4/api-sdk/react';\nimport type { ${types.join(', ')} } from '@p4/api-sdk/shared';`;
  const queryConst = hasQuery
    ? `\n\nconst query: ${names.query} = ${literal(Object.fromEntries(queryEntries))};`
    : '';
  const pathArgs = pathNames.map((name) => `${name}: string`).join(', ');
  const params = [
    ...(pathNames.length ? [`path: { ${pathNames.join(', ')} }`] : []),
    ...(hasQuery ? ['query'] : []),
  ];
  const generatedInput = params.length ? `{ params: { ${params.join(', ')} } }` : '';

  if (method !== 'get') {
    const hasBody = Boolean(operation.requestBody);
    const jsonBody = Boolean(operation.requestBody?.content?.['application/json']);
    // Multipart uploads take FormData; everything else has a generated …Body type.
    const bodyType = resourceBodyTypes[alias] ?? (jsonBody ? names.body : 'FormData');
    // Resource mutations take the body, `{ id, body }` or just the id; generated ones take FetchOptions.
    const argument = !alias
      ? 'input'
      : !pathNames.length
        ? 'body'
        : !hasBody && pathNames.length === 1
          ? pathNames[0]
          : `{ ${[...pathNames, ...(hasBody ? ['body'] : [])].join(', ')} }`;
    const submitArgs = !alias
      ? `input: ${names.input}`
      : [
          ...pathNames.map((name) => `${name}: string`),
          ...(hasBody ? [`body: ${bodyType}`] : []),
        ].join(', ');
    const mutationTypes = [
      ...(alias ? (jsonBody ? [bodyType] : []) : [names.input]),
      names.response,
    ];
    const mutationImports = `import { ${hook} } from '@p4/api-sdk/react';\nimport type { ${mutationTypes.join(', ')} } from '@p4/api-sdk/shared';`;

    return `${mutationImports}\n\nexport function useExample() {\n  const mutation = ${hook}();\n\n  const submit = (${submitArgs}): Promise<${names.response}> =>\n    mutation.mutateAsync(${argument});\n\n  return { ...mutation, submit };\n}`;
  }

  const argument = alias
    ? [...pathNames, ...(hasQuery ? ['query'] : [])].join(', ')
    : generatedInput;

  return `${imports}${queryConst}\n\nexport function useExample(${pathArgs}) {\n  const result = ${hook}(${argument});\n\n  // data: dữ liệu; meta: phân trang (chỉ API danh sách).\n  const response: ${names.response} | undefined = result.data;\n\n  return { ...result, response };\n}`;
}

function platformFor(path, method, operation) {
  if (/\/webhook(?:\/|$)|\/callback(?:\/|$)/.test(path)) return 'integration';
  if (path.startsWith('/health') || path.startsWith('/api/internal/')) return 'operations';
  if (path.startsWith('/api/admin/')) return 'admin';
  if (
    path.startsWith('/api/auth/') ||
    path.startsWith('/api/me/') ||
    path.startsWith('/api/files/') ||
    path.startsWith('/api/processes')
  )
    return 'shared';
  // Route guards supply this description; URL prefixes alone do not determine access.
  if (operation.description?.includes('**Quyền:**')) return 'admin';
  if (operation.description?.includes('**Vai trò:** admin')) return 'admin';
  if (
    !operation.security?.length ||
    path.startsWith('/api/cart') ||
    path.startsWith('/api/checkout') ||
    path.startsWith('/api/wishlist') ||
    path.startsWith('/api/addresses') ||
    path.endsWith('/mine') ||
    (path === '/api/orders' && method === 'post')
  )
    return 'storefront';
  // Notifications and staff invitations serve customers and staff alike.
  if (path.startsWith('/api/notifications') || path.startsWith('/api/staff/')) return 'shared';
  // Everything else signed-in customers call: returns, exchanges, support, reviews, payments…
  return 'storefront';
}

/** Groups follow the screens FE builds: products and their variants together, size guides apart. */
function screenOf(path, resource) {
  if (resource !== 'catalog') return resource;
  if (path.includes('/size-guides')) return 'size-guides';
  return 'products';
}

/**
 * Admin screens reuse some customer endpoints: public reads with no admin variant
 * (GET /api/categories) and owner-or-admin routes (GET /api/orders/{id}, role "user, admin").
 * Those are listed under the admin group too, so each admin group shows the whole screen.
 */
function shareAdminReads(spec) {
  const operations = Object.values(spec.paths).flatMap((item) =>
    Object.entries(item)
      .filter(([, operation]) => operation?.operationId)
      .map(([method, operation]) => ({ method, operation })),
  );
  const admin = operations.filter(({ operation }) => operation['x-platform'] === 'admin');
  const adminTags = new Set(admin.map(({ operation }) => operation.tags[0]));
  const adminReadTags = new Set(
    admin.filter(({ method }) => method === 'get').map(({ operation }) => operation.tags[0]),
  );

  for (const { method, operation } of operations) {
    if (operation['x-platform'] !== 'storefront') continue;

    const role = operation.description?.match(/\*\*Vai trò:\*\*([^\n]*)/)?.[1] ?? '';
    const adminTag =
      admin.find(({ operation: other }) => other['x-resource'] === operation['x-resource'])
        ?.operation.tags[0] ?? `Admin / ${operation['x-resource']}`;
    const ownerOrAdmin = /\badmin\b/.test(role) && adminTags.has(adminTag);
    const sharedRead = method === 'get' && adminTags.has(adminTag) && !adminReadTags.has(adminTag);

    if (!ownerOrAdmin && !sharedRead) continue;

    operation.tags.push(adminTag);
    operation.description = `${operation.description}\n\nAdmin dùng chung endpoint này (không có bản \`/api/admin\` riêng); cũng được liệt kê trong **${adminTag}**.`;
  }
}

/** Legacy JWT routes stay for old clients; web apps use the Better Auth session. */
function deprecateLegacyAuth(spec) {
  for (const item of Object.values(spec.paths)) {
    for (const operation of Object.values(item)) {
      if (operation?.['x-resource'] !== 'auth') continue;

      operation.deprecated = true;
      operation.description = `**Không dùng cho client mới.** Session do Better Auth quản lý: dùng \`createP4AuthClient\` từ \`@p4/api-sdk/auth\` (các route trong **Shared / auth-native**).\n\n${operation.description}`;
    }
  }
}

const commonParameterDescriptions = {
  status: 'Lọc theo trạng thái (giá trị trong enum).',
  orderId: 'Lọc theo ID đơn hàng.',
  productId: 'ID sản phẩm.',
  variantId: 'ID biến thể (SKU).',
  reviewId: 'ID đánh giá.',
  imageId: 'ID ảnh sản phẩm.',
  taxonomyId: 'Lọc theo ID taxonomy (danh mục bài viết/tag).',
  assigneeId: 'Lọc theo ID nhân viên được giao.',
  actorId: 'Lọc theo ID người thực hiện.',
  createdFrom: 'Tạo từ ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này.',
  createdTo: 'Tạo đến ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này.',
  paymentStatus: 'Lọc theo trạng thái thanh toán.',
  shipmentStatus: 'Lọc theo trạng thái giao hàng.',
  minTotal: 'Tổng tiền tối thiểu (VND).',
  maxTotal: 'Tổng tiền tối đa (VND).',
  slug: 'Slug trong URL.',
  placement: 'Vị trí menu, ví dụ header hoặc footer.',
  resource: 'Loại dữ liệu import: categories, products, variants hoặc inventory.',
  type: 'Lọc theo loại (mã sự kiện như order.placed, hoặc giá trị trong enum).',
  active: 'Lọc theo trạng thái bật/tắt (true/false).',
  isActive: 'Lọc theo trạng thái bật/tắt (true/false).',
  category: 'Lọc theo nhóm yêu cầu hỗ trợ.',
  readStatus: 'all, read hoặc unread.',
  locale: 'Ngôn ngữ của template.',
  rating: 'Lọc theo số sao (1–5).',
  kind: 'Loại biến động tồn kho.',
  action: 'Lọc theo hành động audit (create, update, delete, login…).',
  resourceType: 'Lọc theo loại tài nguyên (product, order, user…).',
  resourceId: 'Lọc theo ID tài nguyên.',
  outcome: 'success hoặc failure.',
  requestId: 'ID request (header x-request-id) để truy vết.',
  city: 'Lọc theo tỉnh/thành phố.',
  name: 'Tên file sẽ upload.',
  names: 'Danh sách tên file, phân tách bằng dấu phẩy.',
  minAmount: 'Số tiền tối thiểu (VND).',
  maxAmount: 'Số tiền tối đa (VND).',
  isDefault: 'Chỉ lấy địa chỉ mặc định (true) hoặc không mặc định (false).',
  'Stripe-Signature': 'Chữ ký webhook do Stripe gửi; API dùng để xác thực payload.',
};

// UUID primary keys (checked in the models). Product IDs are STRING, so `productId` and `id` stay plain.
const UUID_PARAMETER = /^(variant|review|image|order|assignee|actor|taxonomy|category)Id$/;

/** Fills parameters the route rules leave undocumented; explicit descriptions win. */
function describeParameters(spec) {
  for (const [path, item] of Object.entries(spec.paths)) {
    for (const operation of Object.values(item)) {
      for (const parameter of operation?.parameters ?? []) {
        const schema = parameter.schema ?? {};

        if (schema.type === 'string' && !schema.format && UUID_PARAMETER.test(parameter.name))
          schema.format = 'uuid';
        if (parameter.description) continue;

        if (parameter.in === 'path' && parameter.name === 'id') {
          const owner = path.split('/{id}')[0].split('/').pop();

          parameter.description =
            owner === 'callback'
              ? 'Tên provider OAuth, ví dụ google.'
              : `ID của bản ghi \`${owner}\`.`;
        } else {
          parameter.description = commonParameterDescriptions[parameter.name];
        }
        if (!parameter.description) delete parameter.description;
      }
    }
  }
}

/** Documentation audiences are navigation labels, never authorization rules. */
export function decoratePlatformDocs(spec) {
  describeParameters(spec);
  const tags = new Map();
  const originalTags = new Map(spec.tags.map((tag) => [tag.name, tag.description]));
  for (const [path, item] of Object.entries(spec.paths)) {
    for (const [method, operation] of Object.entries(item)) {
      if (!operation.operationId) continue;
      const platform = platformFor(path, method, operation);
      const resource = operation.tags[0];
      const browsing =
        method === 'get' &&
        (path === '/api/products/facets' ||
          path === '/api/products/by-slug/{slug}' ||
          path === '/api/products/{id}/variants' ||
          path === '/api/products/{id}/review-summary');
      const tag = `${platforms[platform].name} / ${browsing ? 'products' : screenOf(path, resource)}`;
      const names = operationNames(operation.operationId, method);
      const alias = shortHooks[operation.operationId];
      operation.tags = [tag];
      operation['x-platform'] = platform;
      operation['x-resource'] = resource;
      operation['x-sdk'] = {
        ...names,
        ...(alias ? { resourceHook: alias } : {}),
        reactPackage: '@p4/api-sdk/react',
        sharedPackage: '@p4/api-sdk/shared',
      };
      const sample = sdkSample(operation, method, names, alias);
      operation['x-codeSamples'] = [
        { lang: 'TypeScript', label: 'SDK · React Query', source: sample },
      ];
      operation.description = [
        operation.description,
        alias ? `Dùng \`${alias}\`; \`${names.hook}\` là hook sinh tự động mức thấp.` : '',
        `### Platform và SDK\nNhóm sử dụng: **${platforms[platform].name}**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.\n\n| Export | Tên |\n| --- | --- |\n| Hook | \`${names.hook}\` |\n| Helper | \`${names.helper}\` |\n| Input | \`${names.input}\` |${operation.parameters?.some((p) => p.in === 'query') ? `\n| Query | \`${names.query}\` |` : ''}\n| Response | \`${names.response}\` |\n| Options | \`${names.options}\` |${alias ? `\n| Resource hook | \`${alias}\` |` : ''}\n\nHooks import từ \`@p4/api-sdk/react\`; helper và các type Input/Query/Response từ \`@p4/api-sdk/shared\`. Hooks không tự gate permission; dùng capabilities và \`enabled\` khi cần.`,
        `\`\`\`tsx\n${sample}\n\`\`\``,
      ]
        .filter(Boolean)
        .join('\n\n');
      tags.set(tag, {
        name: tag,
        description: `${platforms[platform].description}\n\n${originalTags.get(resource) ?? ''}`,
      });
    }
  }
  shareAdminReads(spec);
  deprecateLegacyAuth(spec);
  spec.tags = [...tags.values()].sort((a, b) => a.name.localeCompare(b.name));
  spec['x-tagGroups'] = Object.entries(platforms)
    .map(([, platform]) => ({
      name: platform.name,
      tags: spec.tags
        .filter((tag) => tag.name.startsWith(`${platform.name} / `))
        .map((tag) => tag.name),
    }))
    .filter((group) => group.tags.length);
  return spec;
}

/** Formats follow actual model columns, never an ID suffix alone. */
export function decorateSchemaDocs(spec, models) {
  const attributes = Object.values(models).flatMap((model) => Object.entries(model.rawAttributes));
  const aliases = {
    InventoryBalance: 'ProductVariant',
    FulfillmentShipment: 'Shipment',
    Auth_User: 'User',
    Auth_Session: 'AuthSession',
  };
  const modelFor = (name) => models[`${aliases[name] ?? name}Model`];

  function visit(schema, model, field, parentField) {
    if (!schema || typeof schema !== 'object') return;

    const string = schema.type === 'string' || schema.type?.includes?.('string');
    const column = model?.rawAttributes[field];
    // Foreign-key names are safe only when every matching model column agrees.
    const candidates =
      field !== 'id' ? attributes.filter(([name]) => name === field).map(([, value]) => value) : [];
    const referencedModel =
      field === 'methodId'
        ? modelFor('ShippingMethod')
        : field?.endsWith('Id')
          ? modelFor(field.slice(0, -2)[0].toUpperCase() + field.slice(1, -2))
          : null;
    const uuid = column
      ? column.type.key === 'UUID'
      : candidates.length
        ? candidates.every((value) => value.type.key === 'UUID')
        : referencedModel?.rawAttributes.id?.type.key === 'UUID';

    if (string && uuid) schema.format = 'uuid';
    if (string && /(?:At|_at)$/.test(field ?? '')) schema.format = 'date-time';
    if (string && schema.format === 'uuid' && !schema.description)
      schema.description = 'Định danh UUID.';
    if (string && schema.format === 'date-time' && !schema.description)
      schema.description = 'Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.';

    for (const [name, property] of Object.entries(schema.properties ?? {})) {
      const nestedModel = modelFor(name[0].toUpperCase() + name.slice(1));

      visit(property, nestedModel ?? model, name, field);
    }
    if (schema.items) {
      const itemModel = field === 'categories' ? modelFor('Category') : model;

      visit(schema.items, itemModel, undefined, field);
    }
    for (const branch of [...(schema.anyOf ?? []), ...(schema.allOf ?? [])])
      visit(branch, model, field, parentField);
  }

  for (const [name, schema] of Object.entries(spec.components.schemas)) {
    visit(schema, modelFor(name));

    for (const [field, description] of Object.entries(SCHEMA_DESCRIPTIONS[name] ?? {})) {
      if (schema.properties?.[field]) schema.properties[field].description = description;
    }
    for (const [field, property] of Object.entries(schema.properties ?? {})) {
      property.description ??= FIELD_DESCRIPTIONS[`${name}.${field}`] ?? FIELD_DESCRIPTIONS[field];
      if (property.description === undefined) delete property.description;
    }
  }

  for (const item of Object.values(spec.paths)) {
    for (const operation of Object.values(item)) {
      for (const response of Object.values(operation.responses ?? {})) {
        for (const media of Object.values(response.content ?? {})) visit(media.schema);
      }
    }
  }

  const facets =
    spec.paths['/api/products/facets'].get.responses[200].content['application/json'].schema
      .properties.data.properties;
  const facetDescriptions = {
    sizes: 'Size khả dụng: bỏ filter size, giữ các filter khác; không liệt kê default.',
    colors: 'Màu khả dụng: bỏ filter color, giữ các filter khác; không liệt kê default.',
    categories: 'Danh mục khả dụng: bỏ categoryId, giữ các filter khác.',
    range:
      'Khoảng giá SKU active bỏ minPrice/maxPrice; total vẫn áp dụng mọi filter. Không có SKU: minPrice/maxPrice null, total 0.',
  };
  for (const [name, schema] of Object.entries(facets)) {
    schema.description = facetDescriptions[name];
    const fields = schema.items?.properties ?? schema.properties;

    for (const [field, property] of Object.entries(fields ?? {})) {
      property.description = {
        value: 'Giá trị gửi lại vào filter tương ứng.',
        count: 'Số sản phẩm phân biệt khớp giá trị này, không phải số SKU.',
        id: 'UUID danh mục.',
        name: 'Tên danh mục để hiển thị.',
        minPrice: 'Giá SKU active nhỏ nhất, số nguyên VND; null nếu không có SKU.',
        maxPrice: 'Giá SKU active lớn nhất, số nguyên VND; null nếu không có SKU.',
        total: 'Số sản phẩm khớp mọi filter, bằng meta.total của list cùng query.',
      }[field];
    }
  }

  spec.components.responses.ValidationError.content = {
    'application/json': {
      schema: { $ref: '#/components/schemas/ApiError' },
      example: {
        message: 'Dữ liệu không hợp lệ',
        extensions: {
          minPrice: ['Giá tối thiểu phải lớn hơn hoặc bằng 0.'],
          categoryId: ['Danh mục phải là UUID hợp lệ.'],
        },
      },
    },
  };
}
