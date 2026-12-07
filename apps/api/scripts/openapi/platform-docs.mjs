import { operationNames } from '../../../../libs/api-sdk/scripts/operation-names.mjs';
import { SCHEMA_DESCRIPTIONS } from './metadata.mjs';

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
};

function parameterExample(parameter) {
  const schema = parameter.schema ?? {};

  return (
    parameter.example ??
    schema.example ??
    parameterExamples[parameter.name] ??
    schema.default ??
    schema.enum?.[0] ??
    (schema.type === 'integer' || schema.type === 'number'
      ? (schema.minimum ?? 1)
      : schema.type === 'boolean'
        ? true
        : '11111111-1111-4111-8111-111111111111')
  );
}

/** Parameter values come from the operation; resource hooks unwrap query/path inputs. */
function sdkSample(operation, method, names, alias) {
  const hook = alias ?? names.hook;
  const parameters = operation.parameters ?? [];
  const query = Object.fromEntries(
    parameters.filter((p) => p.in === 'query').map((p) => [p.name, parameterExample(p)]),
  );
  const path = Object.fromEntries(
    parameters.filter((p) => p.in === 'path').map((p) => [p.name, parameterExample(p)]),
  );
  const params = {
    ...(Object.keys(path).length ? { path } : {}),
    ...(Object.keys(query).length ? { query } : {}),
  };
  const input = Object.keys(params).length ? { params } : {};
  const response = `type Response = Awaited<ReturnType<typeof ${names.helper}>>;`;
  const imports = `import { ${hook} } from '@p4/api-sdk/react';\nimport type { ${names.input}, ${names.helper} } from '@p4/api-sdk/shared';`;

  if (method !== 'get') {
    if (!alias)
      return `${imports}\n\n${response}\n\nexport function useExample(input: ${names.input}) {\n  const mutation = ${hook}();\n  const submit = (): Promise<Response> => mutation.mutateAsync(input);\n  return { ...mutation, submit };\n}`;

    const hasBody = Boolean(operation.requestBody);
    const fields = Object.entries(path).map(([name, value]) => `${name}: ${JSON.stringify(value)}`);

    if (hasBody && fields.length) fields.push('body');

    const argument = !Object.keys(path).length
      ? 'body'
      : !hasBody && fields.length === 1
        ? JSON.stringify(Object.values(path)[0])
        : `{ ${fields.join(', ')} }`;
    const bodyType = Object.keys(path).length ? "MutationInput['body']" : 'MutationInput';
    const functionInput = hasBody ? `body: ${bodyType}` : '';

    return `${imports}\n\n${response}\ntype MutationInput = Parameters<ReturnType<typeof ${hook}>['mutateAsync']>[0];\n\nexport function useExample(${functionInput}) {\n  const mutation = ${hook}();\n  const submit = (): Promise<Response> => mutation.mutateAsync(${argument});\n  return { ...mutation, submit };\n}`;
  }

  const queryType =
    alias === 'useStorefrontProducts'
      ? 'StorefrontProductListQuery'
      : alias === 'useStorefrontProductFacets'
        ? 'StorefrontProductFacetsQuery'
        : null;
  const typedImports = queryType ? imports.replace(`${names.input},`, `${queryType},`) : imports;
  const declaration = queryType
    ? `const query: ${queryType} = ${JSON.stringify(query, null, 2)};`
    : `const input: ${names.input} = ${JSON.stringify(input, null, 2)};`;
  const argument =
    alias === 'useCapabilities'
      ? "'88888888-8888-4888-8888-888888888888'"
      : alias && Object.keys(path).length
        ? Object.keys(path)
            .map((key) => `input.params.path.${key}`)
            .join(', ')
        : queryType
          ? 'query'
          : alias
            ? 'input.params?.query'
            : 'input';

  return `${typedImports}\n\n${response}\n${declaration}\n\nexport function useExample() {\n  const result = ${hook}(${argument});\n  const response: Response | undefined = result.data;\n  // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.\n  return { ...result, response };\n}`;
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
  return 'shared';
}

/** Documentation audiences are navigation labels, never authorization rules. */
export function decoratePlatformDocs(spec) {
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
      const tag = `${platforms[platform].name} / ${browsing ? 'products' : resource}`;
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
        `### Platform và SDK\nNhóm sử dụng: **${platforms[platform].name}**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.\n\n| Export | Tên |\n| --- | --- |\n| Hook | \`${names.hook}\` |\n| Helper | \`${names.helper}\` |\n| Input | \`${names.input}\` |\n| Options | \`${names.options}\` |${alias ? `\n| Resource hook | \`${alias}\` |` : ''}\n\nHooks import từ \`@p4/api-sdk/react\`; helper/input từ \`@p4/api-sdk/shared\`. Hooks không tự gate permission; dùng capabilities và \`enabled\` khi cần.`,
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
