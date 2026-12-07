import { searchPattern } from '@p4/server-core';
import type { ProductListQuery } from '@p4/shared';
import { sequelize } from '@/sequelize/models/index.js';

/** Legacy single-SKU products got a variant with size/color 'default' (catalog-variants migration). */
const PLACEHOLDER_ATTRIBUTE = 'default';

function variantPriceConditions(query: ProductListQuery, alias: string) {
  const conditions: string[] = [];
  if (query.minPrice !== undefined)
    conditions.push(`${alias}.price >= ${sequelize.escape(query.minPrice)}`);
  if (query.maxPrice !== undefined)
    conditions.push(`${alias}.price <= ${sequelize.escape(query.maxPrice)}`);
  return conditions;
}

function sqlList(values: readonly string[]) {
  return values.map((value) => sequelize.escape(value)).join(', ');
}

/** SQL identifiers are fixed; every untrusted value is escaped by the PostgreSQL dialect. */
export function eligibleVariantSql(query: ProductListQuery, alias = 'v') {
  const conditions = [`${alias}.status = 'active'`];
  if (query.size?.length) conditions.push(`${alias}.size IN (${sqlList(query.size)})`);
  if (query.color?.length) conditions.push(`${alias}.color IN (${sqlList(query.color)})`);
  if (query.availability)
    conditions.push(
      `${alias}.on_hand - ${alias}.reserved ${query.availability === 'in_stock' ? '>' : '<='} 0`,
    );
  conditions.push(...variantPriceConditions(query, alias));
  return conditions.join(' AND ');
}

// Joined facet queries check eligibility on the joined variant instead of with EXISTS.
export function publicProductSql(query: ProductListQuery, requireVariant = true) {
  const conditions = ["p.status = 'active'"];
  if (requireVariant)
    conditions.push(
      `EXISTS (SELECT 1 FROM product_variants v WHERE v.product_id = p.id AND ${eligibleVariantSql(query)})`,
    );
  if (query.categoryId?.length) conditions.push(`p.category_id IN (${sqlList(query.categoryId)})`);
  if (query.q) {
    const value = sequelize.escape(searchPattern(query.q));
    conditions.push(`(p.name ILIKE ${value} OR p.description ILIKE ${value})`);
  }
  if (query.minStock !== undefined)
    conditions.push(`p.stock >= ${sequelize.escape(query.minStock)}`);
  if (query.maxStock !== undefined)
    conditions.push(`p.stock <= ${sequelize.escape(query.maxStock)}`);
  if (query.minRating !== undefined)
    conditions.push(
      `(SELECT AVG(r.rating) FROM reviews r WHERE r.product_id = p.id AND r.moderation_status = 'published') >= ${sequelize.escape(query.minRating)}`,
    );
  return conditions.join(' AND ');
}

export async function facets(query: ProductListQuery) {
  const sizeQuery = { ...query, size: undefined };
  const colorQuery = { ...query, color: undefined };
  const categoryQuery = { ...query, categoryId: undefined };
  const rangeQuery = { ...query, minPrice: undefined, maxPrice: undefined };

  // Bounds ignore price; total still describes the fully filtered storefront list.
  const rangeCountPredicate = variantPriceConditions(query, 'v').join(' AND ') || 'TRUE';

  const [[sizes], [colors], [categories], [range]] = await Promise.all([
    sequelize.query(
      `SELECT v.size AS value, COUNT(DISTINCT p.id)::int AS count FROM products p JOIN product_variants v ON v.product_id=p.id WHERE ${publicProductSql(sizeQuery, false)} AND ${eligibleVariantSql(sizeQuery)} AND LOWER(v.size) <> '${PLACEHOLDER_ATTRIBUTE}' GROUP BY v.size ORDER BY v.size`,
    ),
    sequelize.query(
      `SELECT v.color AS value, COUNT(DISTINCT p.id)::int AS count FROM products p JOIN product_variants v ON v.product_id=p.id WHERE ${publicProductSql(colorQuery, false)} AND ${eligibleVariantSql(colorQuery)} AND LOWER(v.color) <> '${PLACEHOLDER_ATTRIBUTE}' GROUP BY v.color ORDER BY v.color`,
    ),
    sequelize.query(
      `SELECT c.id,c.name,COUNT(DISTINCT p.id)::int AS count FROM products p JOIN categories c ON c.id=p.category_id WHERE ${publicProductSql(categoryQuery)} GROUP BY c.id,c.name ORDER BY c.name,c.id`,
    ),
    sequelize.query(
      `SELECT MIN(v.price)::int AS "minPrice",MAX(v.price)::int AS "maxPrice",COUNT(DISTINCT p.id) FILTER (WHERE ${rangeCountPredicate})::int AS total FROM products p JOIN product_variants v ON v.product_id=p.id WHERE ${publicProductSql(rangeQuery, false)} AND ${eligibleVariantSql(rangeQuery)}`,
    ),
  ]);

  return { sizes, colors, categories, range: range[0] ?? null };
}
