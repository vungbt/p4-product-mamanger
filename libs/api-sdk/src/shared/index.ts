export {
  type Category,
  type CategoryInput,
  type CategoryListQuery,
  createCategoryApi,
} from './categories.js';
export { type ApiSdk, type ApiSdkOptions, createApiSdk } from './client.js';
export { ApiSdkError, getErrorMessage, getFieldError, unwrap } from './errors.js';
export type { components, operations, paths } from './generated.js';
export * from './products.js';
export * from './resources.js';
export * from './uploads.js';
