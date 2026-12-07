export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

export interface paths {
  '/api/addresses': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách địa chỉ của tôi
     * @description **Yêu cầu đăng nhập.** Không gửi tham số phân trang thì trả toàn bộ dưới dạng mảng, không có `meta`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAddresses` |
     *     | Helper | `getAddresses` |
     *     | Input | `GetAddressesInput` |
     *     | Options | `getAddressesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAddresses } from '@p4/api-sdk/react';
     *     import type { GetAddressesInput, getAddresses } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAddresses>>;
     *     const input: GetAddressesInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "city": "11111111-1111-4111-8111-111111111111",
     *           "isDefault": "false"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAddresses(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_addresses'];
    put?: never;
    /**
     * Thêm địa chỉ
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAddresses` |
     *     | Helper | `postAddresses` |
     *     | Input | `PostAddressesInput` |
     *     | Options | `postAddressesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAddresses } from '@p4/api-sdk/react';
     *     import type { PostAddressesInput, postAddresses } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAddresses>>;
     *
     *     export function useExample(input: PostAddressesInput) {
     *       const mutation = usePostAddresses();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_addresses'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/addresses/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /**
     * Cập nhật địa chỉ
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePutAddressesId` |
     *     | Helper | `putAddressesId` |
     *     | Input | `PutAddressesIdInput` |
     *     | Options | `putAddressesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutAddressesId } from '@p4/api-sdk/react';
     *     import type { PutAddressesIdInput, putAddressesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof putAddressesId>>;
     *
     *     export function useExample(input: PutAddressesIdInput) {
     *       const mutation = usePutAddressesId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    put: operations['put_api_addresses_id'];
    post?: never;
    /**
     * Xoá địa chỉ
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteAddressesId` |
     *     | Helper | `deleteAddressesId` |
     *     | Input | `DeleteAddressesIdInput` |
     *     | Options | `deleteAddressesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteAddressesId } from '@p4/api-sdk/react';
     *     import type { DeleteAddressesIdInput, deleteAddressesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteAddressesId>>;
     *
     *     export function useExample(input: DeleteAddressesIdInput) {
     *       const mutation = useDeleteAddressesId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_addresses_id'];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/addresses/{id}/default': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Đặt địa chỉ mặc định
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAddressesIdDefault` |
     *     | Helper | `patchAddressesIdDefault` |
     *     | Input | `PatchAddressesIdDefaultInput` |
     *     | Options | `patchAddressesIdDefaultMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAddressesIdDefault } from '@p4/api-sdk/react';
     *     import type { PatchAddressesIdDefaultInput, patchAddressesIdDefault } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAddressesIdDefault>>;
     *
     *     export function useExample(input: PatchAddressesIdDefaultInput) {
     *       const mutation = usePatchAddressesIdDefault();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_addresses_id_default'];
    trace?: never;
  };
  '/api/admin/audit-logs': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách nhật ký thao tác
     * @description **Quyền:** `read:AuditLog`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminAuditLogs` |
     *     | Helper | `getAdminAuditLogs` |
     *     | Input | `GetAdminAuditLogsInput` |
     *     | Options | `getAdminAuditLogsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminAuditLogs } from '@p4/api-sdk/react';
     *     import type { GetAdminAuditLogsInput, getAdminAuditLogs } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminAuditLogs>>;
     *     const input: GetAdminAuditLogsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "actorId": "11111111-1111-4111-8111-111111111111",
     *           "action": "11111111-1111-4111-8111-111111111111",
     *           "resourceType": "11111111-1111-4111-8111-111111111111",
     *           "resourceId": "11111111-1111-4111-8111-111111111111",
     *           "outcome": "failure",
     *           "requestId": "11111111-1111-4111-8111-111111111111",
     *           "createdFrom": "11111111-1111-4111-8111-111111111111",
     *           "createdTo": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminAuditLogs(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_audit_logs'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/audit-logs/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết nhật ký thao tác
     * @description **Quyền:** `read:AuditLog`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminAuditLogsId` |
     *     | Helper | `getAdminAuditLogsId` |
     *     | Input | `GetAdminAuditLogsIdInput` |
     *     | Options | `getAdminAuditLogsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminAuditLogsId } from '@p4/api-sdk/react';
     *     import type { GetAdminAuditLogsIdInput, getAdminAuditLogsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminAuditLogsId>>;
     *     const input: GetAdminAuditLogsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminAuditLogsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_audit_logs_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/banners': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách banner (Admin)
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminBanners` |
     *     | Helper | `getAdminBanners` |
     *     | Input | `GetAdminBannersInput` |
     *     | Options | `getAdminBannersQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminBanners } from '@p4/api-sdk/react';
     *     import type { GetAdminBannersInput, getAdminBanners } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminBanners>>;
     *     const input: GetAdminBannersInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "active": "false"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminBanners(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_banners'];
    put?: never;
    /**
     * Tạo banner
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminBanners` |
     *     | Helper | `postAdminBanners` |
     *     | Input | `PostAdminBannersInput` |
     *     | Options | `postAdminBannersMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminBanners } from '@p4/api-sdk/react';
     *     import type { PostAdminBannersInput, postAdminBanners } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminBanners>>;
     *
     *     export function useExample(input: PostAdminBannersInput) {
     *       const mutation = usePostAdminBanners();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_banners'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/banners/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết banner (Admin)
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminBannersId` |
     *     | Helper | `getAdminBannersId` |
     *     | Input | `GetAdminBannersIdInput` |
     *     | Options | `getAdminBannersIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminBannersId } from '@p4/api-sdk/react';
     *     import type { GetAdminBannersIdInput, getAdminBannersId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminBannersId>>;
     *     const input: GetAdminBannersIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminBannersId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_banners_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật banner
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminBannersId` |
     *     | Helper | `patchAdminBannersId` |
     *     | Input | `PatchAdminBannersIdInput` |
     *     | Options | `patchAdminBannersIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminBannersId } from '@p4/api-sdk/react';
     *     import type { PatchAdminBannersIdInput, patchAdminBannersId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminBannersId>>;
     *
     *     export function useExample(input: PatchAdminBannersIdInput) {
     *       const mutation = usePatchAdminBannersId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_banners_id'];
    trace?: never;
  };
  '/api/admin/collections': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách bộ sưu tập (Admin)
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminCollections` |
     *     | Helper | `getAdminCollections` |
     *     | Input | `GetAdminCollectionsInput` |
     *     | Options | `getAdminCollectionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminCollections } from '@p4/api-sdk/react';
     *     import type { GetAdminCollectionsInput, getAdminCollections } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminCollections>>;
     *     const input: GetAdminCollectionsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "active": "false"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminCollections(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_collections'];
    put?: never;
    /**
     * Tạo bộ sưu tập
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminCollections` |
     *     | Helper | `postAdminCollections` |
     *     | Input | `PostAdminCollectionsInput` |
     *     | Options | `postAdminCollectionsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminCollections } from '@p4/api-sdk/react';
     *     import type { PostAdminCollectionsInput, postAdminCollections } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminCollections>>;
     *
     *     export function useExample(input: PostAdminCollectionsInput) {
     *       const mutation = usePostAdminCollections();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_collections'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/collections/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết bộ sưu tập (Admin)
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminCollectionsId` |
     *     | Helper | `getAdminCollectionsId` |
     *     | Input | `GetAdminCollectionsIdInput` |
     *     | Options | `getAdminCollectionsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminCollectionsId } from '@p4/api-sdk/react';
     *     import type { GetAdminCollectionsIdInput, getAdminCollectionsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminCollectionsId>>;
     *     const input: GetAdminCollectionsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminCollectionsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_collections_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật bộ sưu tập
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminCollectionsId` |
     *     | Helper | `patchAdminCollectionsId` |
     *     | Input | `PatchAdminCollectionsIdInput` |
     *     | Options | `patchAdminCollectionsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminCollectionsId } from '@p4/api-sdk/react';
     *     import type { PatchAdminCollectionsIdInput, patchAdminCollectionsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminCollectionsId>>;
     *
     *     export function useExample(input: PatchAdminCollectionsIdInput) {
     *       const mutation = usePatchAdminCollectionsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_collections_id'];
    trace?: never;
  };
  '/api/admin/coupons/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết coupon
     * @description **Quyền:** `read:Promotion`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminCouponsId` |
     *     | Helper | `getAdminCouponsId` |
     *     | Input | `GetAdminCouponsIdInput` |
     *     | Options | `getAdminCouponsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminCouponsId } from '@p4/api-sdk/react';
     *     import type { GetAdminCouponsIdInput, getAdminCouponsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminCouponsId>>;
     *     const input: GetAdminCouponsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminCouponsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_coupons_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/coupons/{id}/redemptions': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Lịch sử dùng coupon
     * @description **Quyền:** `read:Promotion`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminCouponsIdRedemptions` |
     *     | Helper | `getAdminCouponsIdRedemptions` |
     *     | Input | `GetAdminCouponsIdRedemptionsInput` |
     *     | Options | `getAdminCouponsIdRedemptionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminCouponsIdRedemptions } from '@p4/api-sdk/react';
     *     import type { GetAdminCouponsIdRedemptionsInput, getAdminCouponsIdRedemptions } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminCouponsIdRedemptions>>;
     *     const input: GetAdminCouponsIdRedemptionsInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         },
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminCouponsIdRedemptions(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_coupons_id_redemptions'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/customers': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách khách hàng
     * @description **Quyền:** `read:Customer`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminCustomers` |
     *     | Helper | `getAdminCustomers` |
     *     | Input | `GetAdminCustomersInput` |
     *     | Options | `getAdminCustomersQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminCustomers } from '@p4/api-sdk/react';
     *     import type { GetAdminCustomersInput, getAdminCustomers } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminCustomers>>;
     *     const input: GetAdminCustomersInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminCustomers(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_customers'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/customers/{id}/status': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Đổi trạng thái khách hàng
     * @description **Quyền:** `manage:Customer`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminCustomersIdStatus` |
     *     | Helper | `patchAdminCustomersIdStatus` |
     *     | Input | `PatchAdminCustomersIdStatusInput` |
     *     | Options | `patchAdminCustomersIdStatusMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminCustomersIdStatus } from '@p4/api-sdk/react';
     *     import type { PatchAdminCustomersIdStatusInput, patchAdminCustomersIdStatus } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminCustomersIdStatus>>;
     *
     *     export function useExample(input: PatchAdminCustomersIdStatusInput) {
     *       const mutation = usePatchAdminCustomersIdStatus();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_customers_id_status'];
    trace?: never;
  };
  '/api/admin/exchanges': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách yêu cầu đổi hàng (Admin)
     * @description **Quyền:** `read:Return`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminExchanges` |
     *     | Helper | `getAdminExchanges` |
     *     | Input | `GetAdminExchangesInput` |
     *     | Options | `getAdminExchangesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminExchanges } from '@p4/api-sdk/react';
     *     import type { GetAdminExchangesInput, getAdminExchanges } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminExchanges>>;
     *     const input: GetAdminExchangesInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "status": "approved",
     *           "orderId": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminExchanges(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_exchanges'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/exports': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo job export (CSV/XLSX)
     * @description **Yêu cầu đăng nhập.** Bắt buộc header `Idempotency-Key`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminExports` |
     *     | Helper | `postAdminExports` |
     *     | Input | `PostAdminExportsInput` |
     *     | Options | `postAdminExportsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminExports } from '@p4/api-sdk/react';
     *     import type { PostAdminExportsInput, postAdminExports } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminExports>>;
     *
     *     export function useExample(input: PostAdminExportsInput) {
     *       const mutation = usePostAdminExports();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_exports'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/home-layout': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem bố cục trang chủ (Admin)
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminHomeLayout` |
     *     | Helper | `getAdminHomeLayout` |
     *     | Input | `GetAdminHomeLayoutInput` |
     *     | Options | `getAdminHomeLayoutQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminHomeLayout } from '@p4/api-sdk/react';
     *     import type { GetAdminHomeLayoutInput, getAdminHomeLayout } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminHomeLayout>>;
     *     const input: GetAdminHomeLayoutInput = {};
     *
     *     export function useExample() {
     *       const result = useGetAdminHomeLayout(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_home_layout'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật bố cục trang chủ
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminHomeLayout` |
     *     | Helper | `patchAdminHomeLayout` |
     *     | Input | `PatchAdminHomeLayoutInput` |
     *     | Options | `patchAdminHomeLayoutMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminHomeLayout } from '@p4/api-sdk/react';
     *     import type { PatchAdminHomeLayoutInput, patchAdminHomeLayout } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminHomeLayout>>;
     *
     *     export function useExample(input: PatchAdminHomeLayoutInput) {
     *       const mutation = usePatchAdminHomeLayout();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_home_layout'];
    trace?: never;
  };
  '/api/admin/import-templates/{resource}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Tải file mẫu import
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminImportTemplatesResource` |
     *     | Helper | `getAdminImportTemplatesResource` |
     *     | Input | `GetAdminImportTemplatesResourceInput` |
     *     | Options | `getAdminImportTemplatesResourceQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminImportTemplatesResource } from '@p4/api-sdk/react';
     *     import type { GetAdminImportTemplatesResourceInput, getAdminImportTemplatesResource } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminImportTemplatesResource>>;
     *     const input: GetAdminImportTemplatesResourceInput = {
     *       "params": {
     *         "path": {
     *           "resource": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminImportTemplatesResource(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_import_templates_resource'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/imports/{resource}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tải file import (CSV/XLSX)
     * @description Worker kiểm tra file và trả preview; dữ liệu chỉ được ghi sau `confirm`.
     *
     *     **Yêu cầu đăng nhập.** Bắt buộc header `Idempotency-Key`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminImportsResource` |
     *     | Helper | `postAdminImportsResource` |
     *     | Input | `PostAdminImportsResourceInput` |
     *     | Options | `postAdminImportsResourceMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminImportsResource } from '@p4/api-sdk/react';
     *     import type { PostAdminImportsResourceInput, postAdminImportsResource } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminImportsResource>>;
     *
     *     export function useExample(input: PostAdminImportsResourceInput) {
     *       const mutation = usePostAdminImportsResource();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_imports_resource'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/inventory': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Tồn kho theo SKU
     * @description **Quyền:** `read:Inventory`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminInventory` |
     *     | Helper | `getAdminInventory` |
     *     | Input | `GetAdminInventoryInput` |
     *     | Options | `getAdminInventoryQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminInventory } from '@p4/api-sdk/react';
     *     import type { GetAdminInventoryInput, getAdminInventory } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminInventory>>;
     *     const input: GetAdminInventoryInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "sku",
     *           "sortOrder": "asc",
     *           "q": "áo",
     *           "productId": "11111111-1111-4111-8111-111111111111",
     *           "status": "active"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminInventory(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_inventory'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/inventory/adjustments': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Điều chỉnh tồn kho
     * @description **Quyền:** `write:Inventory`. Bắt buộc header `Idempotency-Key`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminInventoryAdjustments` |
     *     | Helper | `postAdminInventoryAdjustments` |
     *     | Input | `PostAdminInventoryAdjustmentsInput` |
     *     | Options | `postAdminInventoryAdjustmentsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminInventoryAdjustments } from '@p4/api-sdk/react';
     *     import type { PostAdminInventoryAdjustmentsInput, postAdminInventoryAdjustments } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminInventoryAdjustments>>;
     *
     *     export function useExample(input: PostAdminInventoryAdjustmentsInput) {
     *       const mutation = usePostAdminInventoryAdjustments();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_inventory_adjustments'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/inventory/movements': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Lịch sử biến động kho
     * @description **Quyền:** `read:Inventory`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminInventoryMovements` |
     *     | Helper | `getAdminInventoryMovements` |
     *     | Input | `GetAdminInventoryMovementsInput` |
     *     | Options | `getAdminInventoryMovementsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminInventoryMovements } from '@p4/api-sdk/react';
     *     import type { GetAdminInventoryMovementsInput, getAdminInventoryMovements } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminInventoryMovements>>;
     *     const input: GetAdminInventoryMovementsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "variantId": "11111111-1111-4111-8111-111111111111",
     *           "kind": "adjust",
     *           "createdFrom": "11111111-1111-4111-8111-111111111111",
     *           "createdTo": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminInventoryMovements(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_inventory_movements'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/inventory/receipts': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Nhập kho
     * @description **Quyền:** `write:Inventory`. Bắt buộc header `Idempotency-Key`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminInventoryReceipts` |
     *     | Helper | `postAdminInventoryReceipts` |
     *     | Input | `PostAdminInventoryReceiptsInput` |
     *     | Options | `postAdminInventoryReceiptsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminInventoryReceipts } from '@p4/api-sdk/react';
     *     import type { PostAdminInventoryReceiptsInput, postAdminInventoryReceipts } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminInventoryReceipts>>;
     *
     *     export function useExample(input: PostAdminInventoryReceiptsInput) {
     *       const mutation = usePostAdminInventoryReceipts();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_inventory_receipts'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/inventory/reconciliation': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Đối soát tồn kho với ledger
     * @description **Quyền:** `read:Inventory`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminInventoryReconciliation` |
     *     | Helper | `getAdminInventoryReconciliation` |
     *     | Input | `GetAdminInventoryReconciliationInput` |
     *     | Options | `getAdminInventoryReconciliationQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminInventoryReconciliation } from '@p4/api-sdk/react';
     *     import type { GetAdminInventoryReconciliationInput, getAdminInventoryReconciliation } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminInventoryReconciliation>>;
     *     const input: GetAdminInventoryReconciliationInput = {};
     *
     *     export function useExample() {
     *       const result = useGetAdminInventoryReconciliation(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_inventory_reconciliation'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/jobs': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách job nền
     * @description **Quyền:** `read:System`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminJobs` |
     *     | Helper | `getAdminJobs` |
     *     | Input | `GetAdminJobsInput` |
     *     | Options | `getAdminJobsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminJobs } from '@p4/api-sdk/react';
     *     import type { GetAdminJobsInput, getAdminJobs } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminJobs>>;
     *     const input: GetAdminJobsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "status": "dead_letter"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminJobs(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_jobs'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/jobs/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết job nền
     * @description **Quyền:** `read:System`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminJobsId` |
     *     | Helper | `getAdminJobsId` |
     *     | Input | `GetAdminJobsIdInput` |
     *     | Options | `getAdminJobsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminJobsId } from '@p4/api-sdk/react';
     *     import type { GetAdminJobsIdInput, getAdminJobsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminJobsId>>;
     *     const input: GetAdminJobsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminJobsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_jobs_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/jobs/{id}/retry': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Chạy lại job nền
     * @description **Quyền:** `manage:System`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminJobsIdRetry` |
     *     | Helper | `postAdminJobsIdRetry` |
     *     | Input | `PostAdminJobsIdRetryInput` |
     *     | Options | `postAdminJobsIdRetryMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminJobsIdRetry } from '@p4/api-sdk/react';
     *     import type { PostAdminJobsIdRetryInput, postAdminJobsIdRetry } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminJobsIdRetry>>;
     *
     *     export function useExample(input: PostAdminJobsIdRetryInput) {
     *       const mutation = usePostAdminJobsIdRetry();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_jobs_id_retry'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/navigation/{placement}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem cấu hình điều hướng (Admin)
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminNavigationPlacement` |
     *     | Helper | `getAdminNavigationPlacement` |
     *     | Input | `GetAdminNavigationPlacementInput` |
     *     | Options | `getAdminNavigationPlacementQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminNavigationPlacement } from '@p4/api-sdk/react';
     *     import type { GetAdminNavigationPlacementInput, getAdminNavigationPlacement } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminNavigationPlacement>>;
     *     const input: GetAdminNavigationPlacementInput = {
     *       "params": {
     *         "path": {
     *           "placement": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminNavigationPlacement(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_navigation_placement'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật điều hướng
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminNavigationPlacement` |
     *     | Helper | `patchAdminNavigationPlacement` |
     *     | Input | `PatchAdminNavigationPlacementInput` |
     *     | Options | `patchAdminNavigationPlacementMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminNavigationPlacement } from '@p4/api-sdk/react';
     *     import type { PatchAdminNavigationPlacementInput, patchAdminNavigationPlacement } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminNavigationPlacement>>;
     *
     *     export function useExample(input: PatchAdminNavigationPlacementInput) {
     *       const mutation = usePatchAdminNavigationPlacement();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_navigation_placement'];
    trace?: never;
  };
  '/api/admin/notification-templates': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách mẫu thông báo
     * @description **Quyền:** `read:Notification`. Không gửi tham số phân trang thì trả toàn bộ dưới dạng mảng, không có `meta`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminNotificationTemplates` |
     *     | Helper | `getAdminNotificationTemplates` |
     *     | Input | `GetAdminNotificationTemplatesInput` |
     *     | Options | `getAdminNotificationTemplatesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminNotificationTemplates } from '@p4/api-sdk/react';
     *     import type { GetAdminNotificationTemplatesInput, getAdminNotificationTemplates } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminNotificationTemplates>>;
     *     const input: GetAdminNotificationTemplatesInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "type",
     *           "sortOrder": "asc",
     *           "q": "áo",
     *           "locale": "en",
     *           "type": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminNotificationTemplates(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_notification_templates'];
    /**
     * Lưu mẫu thông báo
     * @description **Quyền:** `manage:Notification`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePutAdminNotificationTemplates` |
     *     | Helper | `putAdminNotificationTemplates` |
     *     | Input | `PutAdminNotificationTemplatesInput` |
     *     | Options | `putAdminNotificationTemplatesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutAdminNotificationTemplates } from '@p4/api-sdk/react';
     *     import type { PutAdminNotificationTemplatesInput, putAdminNotificationTemplates } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof putAdminNotificationTemplates>>;
     *
     *     export function useExample(input: PutAdminNotificationTemplatesInput) {
     *       const mutation = usePutAdminNotificationTemplates();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    put: operations['put_api_admin_notification_templates'];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/operations/inventory-reconciliation': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Chạy đối soát tồn kho
     * @description **Quyền:** `manage:System`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminOperationsInventoryReconciliation` |
     *     | Helper | `postAdminOperationsInventoryReconciliation` |
     *     | Input | `PostAdminOperationsInventoryReconciliationInput` |
     *     | Options | `postAdminOperationsInventoryReconciliationMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminOperationsInventoryReconciliation } from '@p4/api-sdk/react';
     *     import type { PostAdminOperationsInventoryReconciliationInput, postAdminOperationsInventoryReconciliation } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminOperationsInventoryReconciliation>>;
     *
     *     export function useExample(input: PostAdminOperationsInventoryReconciliationInput) {
     *       const mutation = usePostAdminOperationsInventoryReconciliation();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_operations_inventory_reconciliation'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/pages': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách trang CMS (Admin)
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminPages` |
     *     | Helper | `getAdminPages` |
     *     | Input | `GetAdminPagesInput` |
     *     | Options | `getAdminPagesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPages } from '@p4/api-sdk/react';
     *     import type { GetAdminPagesInput, getAdminPages } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminPages>>;
     *     const input: GetAdminPagesInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "taxonomyId": "11111111-1111-4111-8111-111111111111",
     *           "status": "archived"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminPages(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_pages'];
    put?: never;
    /**
     * Tạo trang CMS nháp
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminPages` |
     *     | Helper | `postAdminPages` |
     *     | Input | `PostAdminPagesInput` |
     *     | Options | `postAdminPagesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPages } from '@p4/api-sdk/react';
     *     import type { PostAdminPagesInput, postAdminPages } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminPages>>;
     *
     *     export function useExample(input: PostAdminPagesInput) {
     *       const mutation = usePostAdminPages();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_pages'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/pages/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết trang CMS (Admin)
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminPagesId` |
     *     | Helper | `getAdminPagesId` |
     *     | Input | `GetAdminPagesIdInput` |
     *     | Options | `getAdminPagesIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPagesId } from '@p4/api-sdk/react';
     *     import type { GetAdminPagesIdInput, getAdminPagesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminPagesId>>;
     *     const input: GetAdminPagesIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminPagesId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_pages_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật trang CMS nháp
     * @description Bản đang xuất bản giữ nguyên cho đến khi publish lại.
     *
     *     **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminPagesId` |
     *     | Helper | `patchAdminPagesId` |
     *     | Input | `PatchAdminPagesIdInput` |
     *     | Options | `patchAdminPagesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminPagesId } from '@p4/api-sdk/react';
     *     import type { PatchAdminPagesIdInput, patchAdminPagesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminPagesId>>;
     *
     *     export function useExample(input: PatchAdminPagesIdInput) {
     *       const mutation = usePatchAdminPagesId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_pages_id'];
    trace?: never;
  };
  '/api/admin/pages/{id}/archive': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Lưu trữ trang CMS
     * @description **Quyền:** `publish:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminPagesIdArchive` |
     *     | Helper | `postAdminPagesIdArchive` |
     *     | Input | `PostAdminPagesIdArchiveInput` |
     *     | Options | `postAdminPagesIdArchiveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPagesIdArchive } from '@p4/api-sdk/react';
     *     import type { PostAdminPagesIdArchiveInput, postAdminPagesIdArchive } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminPagesIdArchive>>;
     *
     *     export function useExample(input: PostAdminPagesIdArchiveInput) {
     *       const mutation = usePostAdminPagesIdArchive();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_pages_id_archive'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/pages/{id}/publish': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Xuất bản hoặc lên lịch trang CMS
     * @description Có `scheduledAt` thì lên lịch; không có thì xuất bản ngay.
     *
     *     **Quyền:** `publish:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminPagesIdPublish` |
     *     | Helper | `postAdminPagesIdPublish` |
     *     | Input | `PostAdminPagesIdPublishInput` |
     *     | Options | `postAdminPagesIdPublishMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPagesIdPublish } from '@p4/api-sdk/react';
     *     import type { PostAdminPagesIdPublishInput, postAdminPagesIdPublish } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminPagesIdPublish>>;
     *
     *     export function useExample(input: PostAdminPagesIdPublishInput) {
     *       const mutation = usePostAdminPagesIdPublish();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_pages_id_publish'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/pages/{id}/revisions': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Lịch sử revision của trang CMS
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminPagesIdRevisions` |
     *     | Helper | `getAdminPagesIdRevisions` |
     *     | Input | `GetAdminPagesIdRevisionsInput` |
     *     | Options | `getAdminPagesIdRevisionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPagesIdRevisions } from '@p4/api-sdk/react';
     *     import type { GetAdminPagesIdRevisionsInput, getAdminPagesIdRevisions } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminPagesIdRevisions>>;
     *     const input: GetAdminPagesIdRevisionsInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         },
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "version",
     *           "sortOrder": "desc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminPagesIdRevisions(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_pages_id_revisions'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/payments/{id}/cod-collection': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Xác nhận đã thu tiền COD
     * @description **Quyền:** `manage:Payment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminPaymentsIdCodCollection` |
     *     | Helper | `postAdminPaymentsIdCodCollection` |
     *     | Input | `PostAdminPaymentsIdCodCollectionInput` |
     *     | Options | `postAdminPaymentsIdCodCollectionMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPaymentsIdCodCollection } from '@p4/api-sdk/react';
     *     import type { PostAdminPaymentsIdCodCollectionInput, postAdminPaymentsIdCodCollection } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminPaymentsIdCodCollection>>;
     *
     *     export function useExample(input: PostAdminPaymentsIdCodCollectionInput) {
     *       const mutation = usePostAdminPaymentsIdCodCollection();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_payments_id_cod_collection'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/payments/{id}/reconcile': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đối soát lần thanh toán với provider
     * @description **Quyền:** `manage:Payment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminPaymentsIdReconcile` |
     *     | Helper | `postAdminPaymentsIdReconcile` |
     *     | Input | `PostAdminPaymentsIdReconcileInput` |
     *     | Options | `postAdminPaymentsIdReconcileMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPaymentsIdReconcile } from '@p4/api-sdk/react';
     *     import type { PostAdminPaymentsIdReconcileInput, postAdminPaymentsIdReconcile } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminPaymentsIdReconcile>>;
     *
     *     export function useExample(input: PostAdminPaymentsIdReconcileInput) {
     *       const mutation = usePostAdminPaymentsIdReconcile();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_payments_id_reconcile'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/post-categories': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo chuyên mục bài viết
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminPostCategories` |
     *     | Helper | `postAdminPostCategories` |
     *     | Input | `PostAdminPostCategoriesInput` |
     *     | Options | `postAdminPostCategoriesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPostCategories } from '@p4/api-sdk/react';
     *     import type { PostAdminPostCategoriesInput, postAdminPostCategories } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminPostCategories>>;
     *
     *     export function useExample(input: PostAdminPostCategoriesInput) {
     *       const mutation = usePostAdminPostCategories();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_post_categories'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/post-categories/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật chuyên mục bài viết
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminPostCategoriesId` |
     *     | Helper | `patchAdminPostCategoriesId` |
     *     | Input | `PatchAdminPostCategoriesIdInput` |
     *     | Options | `patchAdminPostCategoriesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminPostCategoriesId } from '@p4/api-sdk/react';
     *     import type { PatchAdminPostCategoriesIdInput, patchAdminPostCategoriesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminPostCategoriesId>>;
     *
     *     export function useExample(input: PatchAdminPostCategoriesIdInput) {
     *       const mutation = usePatchAdminPostCategoriesId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_post_categories_id'];
    trace?: never;
  };
  '/api/admin/post-tags': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo thẻ bài viết
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminPostTags` |
     *     | Helper | `postAdminPostTags` |
     *     | Input | `PostAdminPostTagsInput` |
     *     | Options | `postAdminPostTagsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPostTags } from '@p4/api-sdk/react';
     *     import type { PostAdminPostTagsInput, postAdminPostTags } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminPostTags>>;
     *
     *     export function useExample(input: PostAdminPostTagsInput) {
     *       const mutation = usePostAdminPostTags();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_post_tags'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/post-tags/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật thẻ bài viết
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminPostTagsId` |
     *     | Helper | `patchAdminPostTagsId` |
     *     | Input | `PatchAdminPostTagsIdInput` |
     *     | Options | `patchAdminPostTagsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminPostTagsId } from '@p4/api-sdk/react';
     *     import type { PatchAdminPostTagsIdInput, patchAdminPostTagsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminPostTagsId>>;
     *
     *     export function useExample(input: PatchAdminPostTagsIdInput) {
     *       const mutation = usePatchAdminPostTagsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_post_tags_id'];
    trace?: never;
  };
  '/api/admin/posts': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách bài viết (Admin)
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminPosts` |
     *     | Helper | `getAdminPosts` |
     *     | Input | `GetAdminPostsInput` |
     *     | Options | `getAdminPostsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPosts } from '@p4/api-sdk/react';
     *     import type { GetAdminPostsInput, getAdminPosts } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminPosts>>;
     *     const input: GetAdminPostsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "taxonomyId": "11111111-1111-4111-8111-111111111111",
     *           "status": "archived"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminPosts(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_posts'];
    put?: never;
    /**
     * Tạo bài viết nháp
     * @description **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminPosts` |
     *     | Helper | `postAdminPosts` |
     *     | Input | `PostAdminPostsInput` |
     *     | Options | `postAdminPostsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPosts } from '@p4/api-sdk/react';
     *     import type { PostAdminPostsInput, postAdminPosts } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminPosts>>;
     *
     *     export function useExample(input: PostAdminPostsInput) {
     *       const mutation = usePostAdminPosts();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_posts'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/posts/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết bài viết (Admin)
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminPostsId` |
     *     | Helper | `getAdminPostsId` |
     *     | Input | `GetAdminPostsIdInput` |
     *     | Options | `getAdminPostsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPostsId } from '@p4/api-sdk/react';
     *     import type { GetAdminPostsIdInput, getAdminPostsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminPostsId>>;
     *     const input: GetAdminPostsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminPostsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_posts_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật bài viết nháp
     * @description Bản đang xuất bản giữ nguyên cho đến khi publish lại.
     *
     *     **Quyền:** `write:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminPostsId` |
     *     | Helper | `patchAdminPostsId` |
     *     | Input | `PatchAdminPostsIdInput` |
     *     | Options | `patchAdminPostsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminPostsId } from '@p4/api-sdk/react';
     *     import type { PatchAdminPostsIdInput, patchAdminPostsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminPostsId>>;
     *
     *     export function useExample(input: PatchAdminPostsIdInput) {
     *       const mutation = usePatchAdminPostsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_posts_id'];
    trace?: never;
  };
  '/api/admin/posts/{id}/archive': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Lưu trữ bài viết
     * @description **Quyền:** `publish:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminPostsIdArchive` |
     *     | Helper | `postAdminPostsIdArchive` |
     *     | Input | `PostAdminPostsIdArchiveInput` |
     *     | Options | `postAdminPostsIdArchiveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPostsIdArchive } from '@p4/api-sdk/react';
     *     import type { PostAdminPostsIdArchiveInput, postAdminPostsIdArchive } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminPostsIdArchive>>;
     *
     *     export function useExample(input: PostAdminPostsIdArchiveInput) {
     *       const mutation = usePostAdminPostsIdArchive();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_posts_id_archive'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/posts/{id}/publish': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Xuất bản hoặc lên lịch bài viết
     * @description Có `scheduledAt` thì lên lịch; không có thì xuất bản ngay.
     *
     *     **Quyền:** `publish:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminPostsIdPublish` |
     *     | Helper | `postAdminPostsIdPublish` |
     *     | Input | `PostAdminPostsIdPublishInput` |
     *     | Options | `postAdminPostsIdPublishMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPostsIdPublish } from '@p4/api-sdk/react';
     *     import type { PostAdminPostsIdPublishInput, postAdminPostsIdPublish } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminPostsIdPublish>>;
     *
     *     export function useExample(input: PostAdminPostsIdPublishInput) {
     *       const mutation = usePostAdminPostsIdPublish();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_posts_id_publish'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/posts/{id}/revisions': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Lịch sử revision của bài viết
     * @description **Quyền:** `read:Content`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminPostsIdRevisions` |
     *     | Helper | `getAdminPostsIdRevisions` |
     *     | Input | `GetAdminPostsIdRevisionsInput` |
     *     | Options | `getAdminPostsIdRevisionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPostsIdRevisions } from '@p4/api-sdk/react';
     *     import type { GetAdminPostsIdRevisionsInput, getAdminPostsIdRevisions } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminPostsIdRevisions>>;
     *     const input: GetAdminPostsIdRevisionsInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         },
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "version",
     *           "sortOrder": "desc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminPostsIdRevisions(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_posts_id_revisions'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/products': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách sản phẩm (Admin, gồm bản nháp)
     * @description **Quyền:** `read:Catalog`.
     *
     *     Dùng `useProducts`; `useGetAdminProducts` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminProducts` |
     *     | Helper | `getAdminProducts` |
     *     | Input | `GetAdminProductsInput` |
     *     | Options | `getAdminProductsQueryOptions` |
     *     | Resource hook | `useProducts` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useProducts } from '@p4/api-sdk/react';
     *     import type { GetAdminProductsInput, getAdminProducts } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminProducts>>;
     *     const input: GetAdminProductsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "asc",
     *           "q": "áo",
     *           "categoryId": "11111111-1111-4111-8111-111111111111",
     *           "size": "M",
     *           "color": "black",
     *           "availability": "in_stock",
     *           "minRating": 4,
     *           "minPrice": 100000,
     *           "maxPrice": 500000,
     *           "minStock": 0,
     *           "maxStock": 100,
     *           "status": "active"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useProducts(input.params?.query);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_products'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/products/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết sản phẩm (Admin)
     * @description **Quyền:** `read:Catalog`.
     *
     *     Dùng `useProduct`; `useGetAdminProductsId` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminProductsId` |
     *     | Helper | `getAdminProductsId` |
     *     | Input | `GetAdminProductsIdInput` |
     *     | Options | `getAdminProductsIdQueryOptions` |
     *     | Resource hook | `useProduct` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useProduct } from '@p4/api-sdk/react';
     *     import type { GetAdminProductsIdInput, getAdminProductsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminProductsId>>;
     *     const input: GetAdminProductsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useProduct(input.params.path.id);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_products_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/products/{id}/variants': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách SKU của sản phẩm (Admin)
     * @description **Quyền:** `read:Catalog`.
     *
     *     Dùng `useProductVariants`; `useGetAdminProductsIdVariants` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminProductsIdVariants` |
     *     | Helper | `getAdminProductsIdVariants` |
     *     | Input | `GetAdminProductsIdVariantsInput` |
     *     | Options | `getAdminProductsIdVariantsQueryOptions` |
     *     | Resource hook | `useProductVariants` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useProductVariants } from '@p4/api-sdk/react';
     *     import type { GetAdminProductsIdVariantsInput, getAdminProductsIdVariants } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminProductsIdVariants>>;
     *     const input: GetAdminProductsIdVariantsInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useProductVariants(input.params.path.id);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_products_id_variants'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/promotions': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách khuyến mãi
     * @description **Quyền:** `read:Promotion`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminPromotions` |
     *     | Helper | `getAdminPromotions` |
     *     | Input | `GetAdminPromotionsInput` |
     *     | Options | `getAdminPromotionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPromotions } from '@p4/api-sdk/react';
     *     import type { GetAdminPromotionsInput, getAdminPromotions } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminPromotions>>;
     *     const input: GetAdminPromotionsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "isActive": "false"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminPromotions(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_promotions'];
    put?: never;
    /**
     * Tạo khuyến mãi
     * @description **Quyền:** `write:Promotion`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminPromotions` |
     *     | Helper | `postAdminPromotions` |
     *     | Input | `PostAdminPromotionsInput` |
     *     | Options | `postAdminPromotionsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPromotions } from '@p4/api-sdk/react';
     *     import type { PostAdminPromotionsInput, postAdminPromotions } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminPromotions>>;
     *
     *     export function useExample(input: PostAdminPromotionsInput) {
     *       const mutation = usePostAdminPromotions();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_promotions'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/promotions/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết khuyến mãi
     * @description **Quyền:** `read:Promotion`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminPromotionsId` |
     *     | Helper | `getAdminPromotionsId` |
     *     | Input | `GetAdminPromotionsIdInput` |
     *     | Options | `getAdminPromotionsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPromotionsId } from '@p4/api-sdk/react';
     *     import type { GetAdminPromotionsIdInput, getAdminPromotionsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminPromotionsId>>;
     *     const input: GetAdminPromotionsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminPromotionsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_promotions_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật khuyến mãi
     * @description **Quyền:** `write:Promotion`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminPromotionsId` |
     *     | Helper | `patchAdminPromotionsId` |
     *     | Input | `PatchAdminPromotionsIdInput` |
     *     | Options | `patchAdminPromotionsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminPromotionsId } from '@p4/api-sdk/react';
     *     import type { PatchAdminPromotionsIdInput, patchAdminPromotionsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminPromotionsId>>;
     *
     *     export function useExample(input: PatchAdminPromotionsIdInput) {
     *       const mutation = usePatchAdminPromotionsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_promotions_id'];
    trace?: never;
  };
  '/api/admin/refunds/{id}/manual-confirmation': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Xác nhận đã chuyển khoản hoàn tiền
     * @description **Quyền:** `manage:Refund`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminRefundsIdManualConfirmation` |
     *     | Helper | `postAdminRefundsIdManualConfirmation` |
     *     | Input | `PostAdminRefundsIdManualConfirmationInput` |
     *     | Options | `postAdminRefundsIdManualConfirmationMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminRefundsIdManualConfirmation } from '@p4/api-sdk/react';
     *     import type { PostAdminRefundsIdManualConfirmationInput, postAdminRefundsIdManualConfirmation } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminRefundsIdManualConfirmation>>;
     *
     *     export function useExample(input: PostAdminRefundsIdManualConfirmationInput) {
     *       const mutation = usePostAdminRefundsIdManualConfirmation();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_refunds_id_manual_confirmation'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/refunds/{id}/reconcile': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đối soát hoàn tiền với provider
     * @description **Quyền:** `manage:Refund`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminRefundsIdReconcile` |
     *     | Helper | `postAdminRefundsIdReconcile` |
     *     | Input | `PostAdminRefundsIdReconcileInput` |
     *     | Options | `postAdminRefundsIdReconcileMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminRefundsIdReconcile } from '@p4/api-sdk/react';
     *     import type { PostAdminRefundsIdReconcileInput, postAdminRefundsIdReconcile } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminRefundsIdReconcile>>;
     *
     *     export function useExample(input: PostAdminRefundsIdReconcileInput) {
     *       const mutation = usePostAdminRefundsIdReconcile();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_refunds_id_reconcile'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/refunds/{id}/retry': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Chạy lại hoàn tiền thất bại
     * @description Chỉ áp dụng khi provider đã xác nhận thất bại; trường hợp chưa rõ kết quả phải đối soát trước.
     *
     *     **Quyền:** `manage:Refund`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminRefundsIdRetry` |
     *     | Helper | `postAdminRefundsIdRetry` |
     *     | Input | `PostAdminRefundsIdRetryInput` |
     *     | Options | `postAdminRefundsIdRetryMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminRefundsIdRetry } from '@p4/api-sdk/react';
     *     import type { PostAdminRefundsIdRetryInput, postAdminRefundsIdRetry } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminRefundsIdRetry>>;
     *
     *     export function useExample(input: PostAdminRefundsIdRetryInput) {
     *       const mutation = usePostAdminRefundsIdRetry();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_refunds_id_retry'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/report-exports': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo file export báo cáo
     * @description **Quyền:** `export:Report`. Bắt buộc header `Idempotency-Key`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminReportExports` |
     *     | Helper | `postAdminReportExports` |
     *     | Input | `PostAdminReportExportsInput` |
     *     | Options | `postAdminReportExportsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminReportExports } from '@p4/api-sdk/react';
     *     import type { PostAdminReportExportsInput, postAdminReportExports } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminReportExports>>;
     *
     *     export function useExample(input: PostAdminReportExportsInput) {
     *       const mutation = usePostAdminReportExports();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_report_exports'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/report-exports/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem trạng thái export báo cáo
     * @description **Quyền:** `export:Report`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminReportExportsId` |
     *     | Helper | `getAdminReportExportsId` |
     *     | Input | `GetAdminReportExportsIdInput` |
     *     | Options | `getAdminReportExportsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportExportsId } from '@p4/api-sdk/react';
     *     import type { GetAdminReportExportsIdInput, getAdminReportExportsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminReportExportsId>>;
     *     const input: GetAdminReportExportsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReportExportsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_report_exports_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/report-exports/{id}/download': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Tải file export báo cáo
     * @description **Quyền:** `export:Report`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminReportExportsIdDownload` |
     *     | Helper | `getAdminReportExportsIdDownload` |
     *     | Input | `GetAdminReportExportsIdDownloadInput` |
     *     | Options | `getAdminReportExportsIdDownloadQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportExportsIdDownload } from '@p4/api-sdk/react';
     *     import type { GetAdminReportExportsIdDownloadInput, getAdminReportExportsIdDownload } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminReportExportsIdDownload>>;
     *     const input: GetAdminReportExportsIdDownloadInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReportExportsIdDownload(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_report_exports_id_download'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/reports/inventory': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Báo cáo tồn kho
     * @description **Quyền:** `read:Report`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminReportsInventory` |
     *     | Helper | `getAdminReportsInventory` |
     *     | Input | `GetAdminReportsInventoryInput` |
     *     | Options | `getAdminReportsInventoryQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportsInventory } from '@p4/api-sdk/react';
     *     import type { GetAdminReportsInventoryInput, getAdminReportsInventory } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminReportsInventory>>;
     *     const input: GetAdminReportsInventoryInput = {
     *       "params": {
     *         "query": {
     *           "from": "11111111-1111-4111-8111-111111111111",
     *           "to": "11111111-1111-4111-8111-111111111111",
     *           "timezone": "UTC"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReportsInventory(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_reports_inventory'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/reports/orders': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Báo cáo đơn hàng
     * @description **Quyền:** `read:Report`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminReportsOrders` |
     *     | Helper | `getAdminReportsOrders` |
     *     | Input | `GetAdminReportsOrdersInput` |
     *     | Options | `getAdminReportsOrdersQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportsOrders } from '@p4/api-sdk/react';
     *     import type { GetAdminReportsOrdersInput, getAdminReportsOrders } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminReportsOrders>>;
     *     const input: GetAdminReportsOrdersInput = {
     *       "params": {
     *         "query": {
     *           "from": "11111111-1111-4111-8111-111111111111",
     *           "to": "11111111-1111-4111-8111-111111111111",
     *           "timezone": "UTC"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReportsOrders(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_reports_orders'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/reports/products': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Báo cáo sản phẩm
     * @description **Quyền:** `read:Report`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminReportsProducts` |
     *     | Helper | `getAdminReportsProducts` |
     *     | Input | `GetAdminReportsProductsInput` |
     *     | Options | `getAdminReportsProductsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportsProducts } from '@p4/api-sdk/react';
     *     import type { GetAdminReportsProductsInput, getAdminReportsProducts } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminReportsProducts>>;
     *     const input: GetAdminReportsProductsInput = {
     *       "params": {
     *         "query": {
     *           "from": "11111111-1111-4111-8111-111111111111",
     *           "to": "11111111-1111-4111-8111-111111111111",
     *           "timezone": "UTC"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReportsProducts(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_reports_products'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/reports/sales': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Báo cáo doanh thu
     * @description **Quyền:** `read:Report`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminReportsSales` |
     *     | Helper | `getAdminReportsSales` |
     *     | Input | `GetAdminReportsSalesInput` |
     *     | Options | `getAdminReportsSalesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportsSales } from '@p4/api-sdk/react';
     *     import type { GetAdminReportsSalesInput, getAdminReportsSales } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminReportsSales>>;
     *     const input: GetAdminReportsSalesInput = {
     *       "params": {
     *         "query": {
     *           "from": "11111111-1111-4111-8111-111111111111",
     *           "to": "11111111-1111-4111-8111-111111111111",
     *           "timezone": "UTC"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReportsSales(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_reports_sales'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/returns': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách yêu cầu trả hàng (Admin)
     * @description **Quyền:** `read:Return`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminReturns` |
     *     | Helper | `getAdminReturns` |
     *     | Input | `GetAdminReturnsInput` |
     *     | Options | `getAdminReturnsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReturns } from '@p4/api-sdk/react';
     *     import type { GetAdminReturnsInput, getAdminReturns } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminReturns>>;
     *     const input: GetAdminReturnsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "status": "approved",
     *           "orderId": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReturns(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_returns'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/reviews': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách đánh giá (Admin)
     * @description **Quyền:** `read:Review`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminReviews` |
     *     | Helper | `getAdminReviews` |
     *     | Input | `GetAdminReviewsInput` |
     *     | Options | `getAdminReviewsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReviews } from '@p4/api-sdk/react';
     *     import type { GetAdminReviewsInput, getAdminReviews } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminReviews>>;
     *     const input: GetAdminReviewsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "rating": 5,
     *           "status": "hidden",
     *           "productId": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReviews(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_reviews'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/roles': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách vai trò và quyền
     * @description **Quyền:** `read:Staff`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminRoles` |
     *     | Helper | `getAdminRoles` |
     *     | Input | `GetAdminRolesInput` |
     *     | Options | `getAdminRolesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminRoles } from '@p4/api-sdk/react';
     *     import type { GetAdminRolesInput, getAdminRoles } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminRoles>>;
     *     const input: GetAdminRolesInput = {};
     *
     *     export function useExample() {
     *       const result = useGetAdminRoles(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_roles'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/settings/commerce': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem cấu hình thương mại
     * @description **Quyền:** `manage:Settings`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminSettingsCommerce` |
     *     | Helper | `getAdminSettingsCommerce` |
     *     | Input | `GetAdminSettingsCommerceInput` |
     *     | Options | `getAdminSettingsCommerceQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSettingsCommerce } from '@p4/api-sdk/react';
     *     import type { GetAdminSettingsCommerceInput, getAdminSettingsCommerce } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminSettingsCommerce>>;
     *     const input: GetAdminSettingsCommerceInput = {};
     *
     *     export function useExample() {
     *       const result = useGetAdminSettingsCommerce(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_settings_commerce'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật cấu hình thương mại
     * @description **Quyền:** `manage:Settings`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminSettingsCommerce` |
     *     | Helper | `patchAdminSettingsCommerce` |
     *     | Input | `PatchAdminSettingsCommerceInput` |
     *     | Options | `patchAdminSettingsCommerceMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminSettingsCommerce } from '@p4/api-sdk/react';
     *     import type { PatchAdminSettingsCommerceInput, patchAdminSettingsCommerce } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminSettingsCommerce>>;
     *
     *     export function useExample(input: PatchAdminSettingsCommerceInput) {
     *       const mutation = usePatchAdminSettingsCommerce();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_settings_commerce'];
    trace?: never;
  };
  '/api/admin/settings/shop': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem cấu hình shop
     * @description **Quyền:** `manage:Settings`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminSettingsShop` |
     *     | Helper | `getAdminSettingsShop` |
     *     | Input | `GetAdminSettingsShopInput` |
     *     | Options | `getAdminSettingsShopQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSettingsShop } from '@p4/api-sdk/react';
     *     import type { GetAdminSettingsShopInput, getAdminSettingsShop } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminSettingsShop>>;
     *     const input: GetAdminSettingsShopInput = {};
     *
     *     export function useExample() {
     *       const result = useGetAdminSettingsShop(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_settings_shop'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật cấu hình shop
     * @description **Quyền:** `manage:Settings`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminSettingsShop` |
     *     | Helper | `patchAdminSettingsShop` |
     *     | Input | `PatchAdminSettingsShopInput` |
     *     | Options | `patchAdminSettingsShopMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminSettingsShop } from '@p4/api-sdk/react';
     *     import type { PatchAdminSettingsShopInput, patchAdminSettingsShop } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminSettingsShop>>;
     *
     *     export function useExample(input: PatchAdminSettingsShopInput) {
     *       const mutation = usePatchAdminSettingsShop();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_settings_shop'];
    trace?: never;
  };
  '/api/admin/shipping-methods': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách phương thức vận chuyển
     * @description **Quyền:** `manage:Settings`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminShippingMethods` |
     *     | Helper | `getAdminShippingMethods` |
     *     | Input | `GetAdminShippingMethodsInput` |
     *     | Options | `getAdminShippingMethodsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminShippingMethods } from '@p4/api-sdk/react';
     *     import type { GetAdminShippingMethodsInput, getAdminShippingMethods } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminShippingMethods>>;
     *     const input: GetAdminShippingMethodsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "name",
     *           "sortOrder": "asc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminShippingMethods(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_shipping_methods'];
    put?: never;
    /**
     * Tạo phương thức vận chuyển
     * @description **Quyền:** `manage:Settings`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminShippingMethods` |
     *     | Helper | `postAdminShippingMethods` |
     *     | Input | `PostAdminShippingMethodsInput` |
     *     | Options | `postAdminShippingMethodsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminShippingMethods } from '@p4/api-sdk/react';
     *     import type { PostAdminShippingMethodsInput, postAdminShippingMethods } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminShippingMethods>>;
     *
     *     export function useExample(input: PostAdminShippingMethodsInput) {
     *       const mutation = usePostAdminShippingMethods();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_shipping_methods'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/shipping-methods/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết phương thức vận chuyển
     * @description **Quyền:** `manage:Settings`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminShippingMethodsId` |
     *     | Helper | `getAdminShippingMethodsId` |
     *     | Input | `GetAdminShippingMethodsIdInput` |
     *     | Options | `getAdminShippingMethodsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminShippingMethodsId } from '@p4/api-sdk/react';
     *     import type { GetAdminShippingMethodsIdInput, getAdminShippingMethodsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminShippingMethodsId>>;
     *     const input: GetAdminShippingMethodsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminShippingMethodsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_shipping_methods_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật phương thức vận chuyển
     * @description **Quyền:** `manage:Settings`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminShippingMethodsId` |
     *     | Helper | `patchAdminShippingMethodsId` |
     *     | Input | `PatchAdminShippingMethodsIdInput` |
     *     | Options | `patchAdminShippingMethodsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminShippingMethodsId } from '@p4/api-sdk/react';
     *     import type { PatchAdminShippingMethodsIdInput, patchAdminShippingMethodsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminShippingMethodsId>>;
     *
     *     export function useExample(input: PatchAdminShippingMethodsIdInput) {
     *       const mutation = usePatchAdminShippingMethodsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_shipping_methods_id'];
    trace?: never;
  };
  '/api/admin/size-guides': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách bảng size
     * @description **Quyền:** `read:Catalog`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminSizeGuides` |
     *     | Helper | `getAdminSizeGuides` |
     *     | Input | `GetAdminSizeGuidesInput` |
     *     | Options | `getAdminSizeGuidesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSizeGuides } from '@p4/api-sdk/react';
     *     import type { GetAdminSizeGuidesInput, getAdminSizeGuides } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminSizeGuides>>;
     *     const input: GetAdminSizeGuidesInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "name",
     *           "sortOrder": "asc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminSizeGuides(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_size_guides'];
    put?: never;
    /**
     * Tạo bảng size
     * @description **Quyền:** `write:Catalog`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminSizeGuides` |
     *     | Helper | `postAdminSizeGuides` |
     *     | Input | `PostAdminSizeGuidesInput` |
     *     | Options | `postAdminSizeGuidesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminSizeGuides } from '@p4/api-sdk/react';
     *     import type { PostAdminSizeGuidesInput, postAdminSizeGuides } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminSizeGuides>>;
     *
     *     export function useExample(input: PostAdminSizeGuidesInput) {
     *       const mutation = usePostAdminSizeGuides();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_size_guides'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/size-guides/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết bảng size
     * @description **Quyền:** `read:Catalog`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminSizeGuidesId` |
     *     | Helper | `getAdminSizeGuidesId` |
     *     | Input | `GetAdminSizeGuidesIdInput` |
     *     | Options | `getAdminSizeGuidesIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSizeGuidesId } from '@p4/api-sdk/react';
     *     import type { GetAdminSizeGuidesIdInput, getAdminSizeGuidesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminSizeGuidesId>>;
     *     const input: GetAdminSizeGuidesIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminSizeGuidesId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_size_guides_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật bảng size
     * @description **Quyền:** `write:Catalog`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminSizeGuidesId` |
     *     | Helper | `patchAdminSizeGuidesId` |
     *     | Input | `PatchAdminSizeGuidesIdInput` |
     *     | Options | `patchAdminSizeGuidesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminSizeGuidesId } from '@p4/api-sdk/react';
     *     import type { PatchAdminSizeGuidesIdInput, patchAdminSizeGuidesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminSizeGuidesId>>;
     *
     *     export function useExample(input: PatchAdminSizeGuidesIdInput) {
     *       const mutation = usePatchAdminSizeGuidesId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_size_guides_id'];
    trace?: never;
  };
  '/api/admin/staff': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách nhân viên
     * @description **Quyền:** `read:Staff`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminStaff` |
     *     | Helper | `getAdminStaff` |
     *     | Input | `GetAdminStaffInput` |
     *     | Options | `getAdminStaffQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminStaff } from '@p4/api-sdk/react';
     *     import type { GetAdminStaffInput, getAdminStaff } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminStaff>>;
     *     const input: GetAdminStaffInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminStaff(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_staff'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/staff/{id}/role': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Đổi vai trò nhân viên
     * @description **Quyền:** `manage:Staff`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminStaffIdRole` |
     *     | Helper | `patchAdminStaffIdRole` |
     *     | Input | `PatchAdminStaffIdRoleInput` |
     *     | Options | `patchAdminStaffIdRoleMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminStaffIdRole } from '@p4/api-sdk/react';
     *     import type { PatchAdminStaffIdRoleInput, patchAdminStaffIdRole } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminStaffIdRole>>;
     *
     *     export function useExample(input: PatchAdminStaffIdRoleInput) {
     *       const mutation = usePatchAdminStaffIdRole();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_staff_id_role'];
    trace?: never;
  };
  '/api/admin/staff/{id}/status': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Đổi trạng thái nhân viên
     * @description **Quyền:** `manage:Staff`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAdminStaffIdStatus` |
     *     | Helper | `patchAdminStaffIdStatus` |
     *     | Input | `PatchAdminStaffIdStatusInput` |
     *     | Options | `patchAdminStaffIdStatusMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminStaffIdStatus } from '@p4/api-sdk/react';
     *     import type { PatchAdminStaffIdStatusInput, patchAdminStaffIdStatus } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAdminStaffIdStatus>>;
     *
     *     export function useExample(input: PatchAdminStaffIdStatusInput) {
     *       const mutation = usePatchAdminStaffIdStatus();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_admin_staff_id_status'];
    trace?: never;
  };
  '/api/admin/staff/invitations': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Mời nhân viên
     * @description **Quyền:** `manage:Staff`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminStaffInvitations` |
     *     | Helper | `postAdminStaffInvitations` |
     *     | Input | `PostAdminStaffInvitationsInput` |
     *     | Options | `postAdminStaffInvitationsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminStaffInvitations } from '@p4/api-sdk/react';
     *     import type { PostAdminStaffInvitationsInput, postAdminStaffInvitations } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminStaffInvitations>>;
     *
     *     export function useExample(input: PostAdminStaffInvitationsInput) {
     *       const mutation = usePostAdminStaffInvitations();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_staff_invitations'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/support/tickets': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách ticket (Admin)
     * @description **Quyền:** `read:Support`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminSupportTickets` |
     *     | Helper | `getAdminSupportTickets` |
     *     | Input | `GetAdminSupportTicketsInput` |
     *     | Options | `getAdminSupportTicketsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSupportTickets } from '@p4/api-sdk/react';
     *     import type { GetAdminSupportTicketsInput, getAdminSupportTickets } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminSupportTickets>>;
     *     const input: GetAdminSupportTicketsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "status": "closed",
     *           "category": "order",
     *           "assigneeId": "11111111-1111-4111-8111-111111111111",
     *           "orderId": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminSupportTickets(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_support_tickets'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/support/tickets/{id}/assign': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Phân công ticket
     * @description **Quyền:** `manage:Support`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAdminSupportTicketsIdAssign` |
     *     | Helper | `postAdminSupportTicketsIdAssign` |
     *     | Input | `PostAdminSupportTicketsIdAssignInput` |
     *     | Options | `postAdminSupportTicketsIdAssignMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminSupportTicketsIdAssign } from '@p4/api-sdk/react';
     *     import type { PostAdminSupportTicketsIdAssignInput, postAdminSupportTicketsIdAssign } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAdminSupportTicketsIdAssign>>;
     *
     *     export function useExample(input: PostAdminSupportTicketsIdAssignInput) {
     *       const mutation = usePostAdminSupportTicketsIdAssign();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_admin_support_tickets_id_assign'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/system/contracts': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Contract trạng thái của hệ thống
     * @description **Quyền:** `read:System`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminSystemContracts` |
     *     | Helper | `getAdminSystemContracts` |
     *     | Input | `GetAdminSystemContractsInput` |
     *     | Options | `getAdminSystemContractsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSystemContracts } from '@p4/api-sdk/react';
     *     import type { GetAdminSystemContractsInput, getAdminSystemContracts } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminSystemContracts>>;
     *     const input: GetAdminSystemContractsInput = {};
     *
     *     export function useExample() {
     *       const result = useGetAdminSystemContracts(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_system_contracts'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/admin/variants': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Tìm SKU trên toàn catalog
     * @description **Quyền:** `read:Catalog`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAdminVariants` |
     *     | Helper | `getAdminVariants` |
     *     | Input | `GetAdminVariantsInput` |
     *     | Options | `getAdminVariantsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminVariants } from '@p4/api-sdk/react';
     *     import type { GetAdminVariantsInput, getAdminVariants } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAdminVariants>>;
     *     const input: GetAdminVariantsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "sku",
     *           "sortOrder": "asc",
     *           "q": "áo",
     *           "productId": "11111111-1111-4111-8111-111111111111",
     *           "status": "active"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminVariants(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_admin_variants'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/account-info': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get the account info provided by the provider
     * @description Get the account info provided by the provider
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthGetAccountInfo` |
     *     | Helper | `authGetAccountInfo` |
     *     | Input | `AuthGetAccountInfoInput` |
     *     | Options | `authGetAccountInfoQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetAccountInfo } from '@p4/api-sdk/react';
     *     import type { AuthGetAccountInfoInput, authGetAccountInfo } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authGetAccountInfo>>;
     *     const input: AuthGetAccountInfoInput = {};
     *
     *     export function useExample() {
     *       const result = useAuthGetAccountInfo(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['auth_get__account_info'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/callback/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Better Auth: /callback/{id}
     * @description ### Platform và SDK
     *     Nhóm sử dụng: **Integration**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthGetCallbackId` |
     *     | Helper | `authGetCallbackId` |
     *     | Input | `AuthGetCallbackIdInput` |
     *     | Options | `authGetCallbackIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetCallbackId } from '@p4/api-sdk/react';
     *     import type { AuthGetCallbackIdInput, authGetCallbackId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authGetCallbackId>>;
     *     const input: AuthGetCallbackIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useAuthGetCallbackId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['auth_get__callback_id_'];
    put?: never;
    /**
     * Better Auth: /callback/{id}
     * @description ### Platform và SDK
     *     Nhóm sử dụng: **Integration**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostCallbackId` |
     *     | Helper | `authPostCallbackId` |
     *     | Input | `AuthPostCallbackIdInput` |
     *     | Options | `authPostCallbackIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostCallbackId } from '@p4/api-sdk/react';
     *     import type { AuthPostCallbackIdInput, authPostCallbackId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostCallbackId>>;
     *
     *     export function useExample(input: AuthPostCallbackIdInput) {
     *       const mutation = useAuthPostCallbackId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__callback_id_'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/change-email': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Better Auth: /change-email
     * @description ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostChangeEmail` |
     *     | Helper | `authPostChangeEmail` |
     *     | Input | `AuthPostChangeEmailInput` |
     *     | Options | `authPostChangeEmailMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostChangeEmail } from '@p4/api-sdk/react';
     *     import type { AuthPostChangeEmailInput, authPostChangeEmail } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostChangeEmail>>;
     *
     *     export function useExample(input: AuthPostChangeEmailInput) {
     *       const mutation = useAuthPostChangeEmail();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__change_email'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/change-password': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Change the password of the user
     * @description Change the password of the user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostChangePassword` |
     *     | Helper | `authPostChangePassword` |
     *     | Input | `AuthPostChangePasswordInput` |
     *     | Options | `authPostChangePasswordMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostChangePassword } from '@p4/api-sdk/react';
     *     import type { AuthPostChangePasswordInput, authPostChangePassword } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostChangePassword>>;
     *
     *     export function useExample(input: AuthPostChangePasswordInput) {
     *       const mutation = useAuthPostChangePassword();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__change_password'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/delete-user': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Delete the user
     * @description Delete the user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostDeleteUser` |
     *     | Helper | `authPostDeleteUser` |
     *     | Input | `AuthPostDeleteUserInput` |
     *     | Options | `authPostDeleteUserMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostDeleteUser } from '@p4/api-sdk/react';
     *     import type { AuthPostDeleteUserInput, authPostDeleteUser } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostDeleteUser>>;
     *
     *     export function useExample(input: AuthPostDeleteUserInput) {
     *       const mutation = useAuthPostDeleteUser();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__delete_user'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/delete-user/callback': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Callback to complete user deletion with verification token
     * @description Callback to complete user deletion with verification token
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Integration**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthGetDeleteUserCallback` |
     *     | Helper | `authGetDeleteUserCallback` |
     *     | Input | `AuthGetDeleteUserCallbackInput` |
     *     | Options | `authGetDeleteUserCallbackQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetDeleteUserCallback } from '@p4/api-sdk/react';
     *     import type { AuthGetDeleteUserCallbackInput, authGetDeleteUserCallback } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authGetDeleteUserCallback>>;
     *     const input: AuthGetDeleteUserCallbackInput = {
     *       "params": {
     *         "query": {
     *           "token": "11111111-1111-4111-8111-111111111111",
     *           "callbackURL": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useAuthGetDeleteUserCallback(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['auth_get__delete_user_callback'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/email-verification-requests': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Gửi lại email xác minh
     * @description Luôn trả thành công để không lộ email nào đã đăng ký.
     *
     *     **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthEmailVerificationRequests` |
     *     | Helper | `postAuthEmailVerificationRequests` |
     *     | Input | `PostAuthEmailVerificationRequestsInput` |
     *     | Options | `postAuthEmailVerificationRequestsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthEmailVerificationRequests } from '@p4/api-sdk/react';
     *     import type { PostAuthEmailVerificationRequestsInput, postAuthEmailVerificationRequests } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAuthEmailVerificationRequests>>;
     *
     *     export function useExample(input: PostAuthEmailVerificationRequestsInput) {
     *       const mutation = usePostAuthEmailVerificationRequests();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_auth_email_verification_requests'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/email-verifications': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Xác minh email bằng token
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthEmailVerifications` |
     *     | Helper | `postAuthEmailVerifications` |
     *     | Input | `PostAuthEmailVerificationsInput` |
     *     | Options | `postAuthEmailVerificationsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthEmailVerifications } from '@p4/api-sdk/react';
     *     import type { PostAuthEmailVerificationsInput, postAuthEmailVerifications } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAuthEmailVerifications>>;
     *
     *     export function useExample(input: PostAuthEmailVerificationsInput) {
     *       const mutation = usePostAuthEmailVerifications();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_auth_email_verifications'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/error': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Displays an error page
     * @description Displays an error page
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthGetError` |
     *     | Helper | `authGetError` |
     *     | Input | `AuthGetErrorInput` |
     *     | Options | `authGetErrorQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetError } from '@p4/api-sdk/react';
     *     import type { AuthGetErrorInput, authGetError } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authGetError>>;
     *     const input: AuthGetErrorInput = {};
     *
     *     export function useExample() {
     *       const result = useAuthGetError(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['auth_get__error'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/get-access-token': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Get a valid access token, doing a refresh if needed
     * @description Get a valid access token, doing a refresh if needed
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostGetAccessToken` |
     *     | Helper | `authPostGetAccessToken` |
     *     | Input | `AuthPostGetAccessTokenInput` |
     *     | Options | `authPostGetAccessTokenMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostGetAccessToken } from '@p4/api-sdk/react';
     *     import type { AuthPostGetAccessTokenInput, authPostGetAccessToken } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostGetAccessToken>>;
     *
     *     export function useExample(input: AuthPostGetAccessTokenInput) {
     *       const mutation = useAuthPostGetAccessToken();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__get_access_token'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/get-session': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Get the current session
     * @description Get the current session
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthGetGetSession` |
     *     | Helper | `authGetGetSession` |
     *     | Input | `AuthGetGetSessionInput` |
     *     | Options | `authGetGetSessionQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetGetSession } from '@p4/api-sdk/react';
     *     import type { AuthGetGetSessionInput, authGetGetSession } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authGetGetSession>>;
     *     const input: AuthGetGetSessionInput = {};
     *
     *     export function useExample() {
     *       const result = useAuthGetGetSession(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['auth_get__get_session'];
    put?: never;
    /**
     * Get the current session
     * @description Get the current session
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostGetSession` |
     *     | Helper | `authPostGetSession` |
     *     | Input | `AuthPostGetSessionInput` |
     *     | Options | `authPostGetSessionMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostGetSession } from '@p4/api-sdk/react';
     *     import type { AuthPostGetSessionInput, authPostGetSession } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostGetSession>>;
     *
     *     export function useExample(input: AuthPostGetSessionInput) {
     *       const mutation = useAuthPostGetSession();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__get_session'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/google': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đăng nhập bằng Google ID token
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthGoogle` |
     *     | Helper | `postAuthGoogle` |
     *     | Input | `PostAuthGoogleInput` |
     *     | Options | `postAuthGoogleMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthGoogle } from '@p4/api-sdk/react';
     *     import type { PostAuthGoogleInput, postAuthGoogle } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAuthGoogle>>;
     *
     *     export function useExample(input: PostAuthGoogleInput) {
     *       const mutation = usePostAuthGoogle();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_auth_google'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/link-social': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Link a social account to the user
     * @description Link a social account to the user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostLinkSocial` |
     *     | Helper | `authPostLinkSocial` |
     *     | Input | `AuthPostLinkSocialInput` |
     *     | Options | `authPostLinkSocialMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostLinkSocial } from '@p4/api-sdk/react';
     *     import type { AuthPostLinkSocialInput, authPostLinkSocial } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostLinkSocial>>;
     *
     *     export function useExample(input: AuthPostLinkSocialInput) {
     *       const mutation = useAuthPostLinkSocial();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__link_social'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/list-accounts': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List all accounts linked to the user
     * @description List all accounts linked to the user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthGetListAccounts` |
     *     | Helper | `authGetListAccounts` |
     *     | Input | `AuthGetListAccountsInput` |
     *     | Options | `authGetListAccountsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetListAccounts } from '@p4/api-sdk/react';
     *     import type { AuthGetListAccountsInput, authGetListAccounts } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authGetListAccounts>>;
     *     const input: AuthGetListAccountsInput = {};
     *
     *     export function useExample() {
     *       const result = useAuthGetListAccounts(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['auth_get__list_accounts'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/list-sessions': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * List all active sessions for the user
     * @description List all active sessions for the user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthGetListSessions` |
     *     | Helper | `authGetListSessions` |
     *     | Input | `AuthGetListSessionsInput` |
     *     | Options | `authGetListSessionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetListSessions } from '@p4/api-sdk/react';
     *     import type { AuthGetListSessionsInput, authGetListSessions } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authGetListSessions>>;
     *     const input: AuthGetListSessionsInput = {};
     *
     *     export function useExample() {
     *       const result = useAuthGetListSessions(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['auth_get__list_sessions'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/login': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đăng nhập bằng email và mật khẩu
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthLogin` |
     *     | Helper | `postAuthLogin` |
     *     | Input | `PostAuthLoginInput` |
     *     | Options | `postAuthLoginMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthLogin } from '@p4/api-sdk/react';
     *     import type { PostAuthLoginInput, postAuthLogin } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAuthLogin>>;
     *
     *     export function useExample(input: PostAuthLoginInput) {
     *       const mutation = usePostAuthLogin();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_auth_login'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/logout': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đăng xuất và thu hồi refresh token
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthLogout` |
     *     | Helper | `postAuthLogout` |
     *     | Input | `PostAuthLogoutInput` |
     *     | Options | `postAuthLogoutMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthLogout } from '@p4/api-sdk/react';
     *     import type { PostAuthLogoutInput, postAuthLogout } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAuthLogout>>;
     *
     *     export function useExample(input: PostAuthLogoutInput) {
     *       const mutation = usePostAuthLogout();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_auth_logout'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/me': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Thông tin người dùng hiện tại
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAuthMe` |
     *     | Helper | `getAuthMe` |
     *     | Input | `GetAuthMeInput` |
     *     | Options | `getAuthMeQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAuthMe } from '@p4/api-sdk/react';
     *     import type { GetAuthMeInput, getAuthMe } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getAuthMe>>;
     *     const input: GetAuthMeInput = {};
     *
     *     export function useExample() {
     *       const result = useGetAuthMe(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_auth_me'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật thông tin người dùng hiện tại
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAuthMe` |
     *     | Helper | `patchAuthMe` |
     *     | Input | `PatchAuthMeInput` |
     *     | Options | `patchAuthMeMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAuthMe } from '@p4/api-sdk/react';
     *     import type { PatchAuthMeInput, patchAuthMe } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAuthMe>>;
     *
     *     export function useExample(input: PatchAuthMeInput) {
     *       const mutation = usePatchAuthMe();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_auth_me'];
    trace?: never;
  };
  '/api/auth/ok': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Check if the API is working
     * @description Check if the API is working
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthGetOk` |
     *     | Helper | `authGetOk` |
     *     | Input | `AuthGetOkInput` |
     *     | Options | `authGetOkQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetOk } from '@p4/api-sdk/react';
     *     import type { AuthGetOkInput, authGetOk } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authGetOk>>;
     *     const input: AuthGetOkInput = {};
     *
     *     export function useExample() {
     *       const result = useAuthGetOk(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['auth_get__ok'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/password': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Đặt hoặc đổi mật khẩu
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAuthPassword` |
     *     | Helper | `patchAuthPassword` |
     *     | Input | `PatchAuthPasswordInput` |
     *     | Options | `patchAuthPasswordMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAuthPassword } from '@p4/api-sdk/react';
     *     import type { PatchAuthPasswordInput, patchAuthPassword } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchAuthPassword>>;
     *
     *     export function useExample(input: PatchAuthPasswordInput) {
     *       const mutation = usePatchAuthPassword();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_auth_password'];
    trace?: never;
  };
  '/api/auth/password-reset-requests': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Yêu cầu đặt lại mật khẩu
     * @description Luôn trả thành công để không lộ email nào đã đăng ký.
     *
     *     **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthPasswordResetRequests` |
     *     | Helper | `postAuthPasswordResetRequests` |
     *     | Input | `PostAuthPasswordResetRequestsInput` |
     *     | Options | `postAuthPasswordResetRequestsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthPasswordResetRequests } from '@p4/api-sdk/react';
     *     import type { PostAuthPasswordResetRequestsInput, postAuthPasswordResetRequests } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAuthPasswordResetRequests>>;
     *
     *     export function useExample(input: PostAuthPasswordResetRequestsInput) {
     *       const mutation = usePostAuthPasswordResetRequests();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_auth_password_reset_requests'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/password-resets': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đặt lại mật khẩu bằng token
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthPasswordResets` |
     *     | Helper | `postAuthPasswordResets` |
     *     | Input | `PostAuthPasswordResetsInput` |
     *     | Options | `postAuthPasswordResetsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthPasswordResets } from '@p4/api-sdk/react';
     *     import type { PostAuthPasswordResetsInput, postAuthPasswordResets } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAuthPasswordResets>>;
     *
     *     export function useExample(input: PostAuthPasswordResetsInput) {
     *       const mutation = usePostAuthPasswordResets();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_auth_password_resets'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/refresh': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Lấy access token mới từ refresh token
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthRefresh` |
     *     | Helper | `postAuthRefresh` |
     *     | Input | `PostAuthRefreshInput` |
     *     | Options | `postAuthRefreshMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthRefresh } from '@p4/api-sdk/react';
     *     import type { PostAuthRefreshInput, postAuthRefresh } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAuthRefresh>>;
     *
     *     export function useExample(input: PostAuthRefreshInput) {
     *       const mutation = usePostAuthRefresh();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_auth_refresh'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/refresh-token': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Refresh the access token using a refresh token
     * @description Refresh the access token using a refresh token
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostRefreshToken` |
     *     | Helper | `authPostRefreshToken` |
     *     | Input | `AuthPostRefreshTokenInput` |
     *     | Options | `authPostRefreshTokenMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostRefreshToken } from '@p4/api-sdk/react';
     *     import type { AuthPostRefreshTokenInput, authPostRefreshToken } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostRefreshToken>>;
     *
     *     export function useExample(input: AuthPostRefreshTokenInput) {
     *       const mutation = useAuthPostRefreshToken();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__refresh_token'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/register': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đăng ký tài khoản khách hàng
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthRegister` |
     *     | Helper | `postAuthRegister` |
     *     | Input | `PostAuthRegisterInput` |
     *     | Options | `postAuthRegisterMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthRegister } from '@p4/api-sdk/react';
     *     import type { PostAuthRegisterInput, postAuthRegister } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postAuthRegister>>;
     *
     *     export function useExample(input: PostAuthRegisterInput) {
     *       const mutation = usePostAuthRegister();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_auth_register'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/request-password-reset': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Send a password reset email to the user
     * @description Send a password reset email to the user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostRequestPasswordReset` |
     *     | Helper | `authPostRequestPasswordReset` |
     *     | Input | `AuthPostRequestPasswordResetInput` |
     *     | Options | `authPostRequestPasswordResetMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostRequestPasswordReset } from '@p4/api-sdk/react';
     *     import type { AuthPostRequestPasswordResetInput, authPostRequestPasswordReset } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostRequestPasswordReset>>;
     *
     *     export function useExample(input: AuthPostRequestPasswordResetInput) {
     *       const mutation = useAuthPostRequestPasswordReset();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__request_password_reset'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/reset-password': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Reset the password for a user
     * @description Reset the password for a user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostResetPassword` |
     *     | Helper | `authPostResetPassword` |
     *     | Input | `AuthPostResetPasswordInput` |
     *     | Options | `authPostResetPasswordMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostResetPassword } from '@p4/api-sdk/react';
     *     import type { AuthPostResetPasswordInput, authPostResetPassword } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostResetPassword>>;
     *
     *     export function useExample(input: AuthPostResetPasswordInput) {
     *       const mutation = useAuthPostResetPassword();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__reset_password'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/reset-password/{token}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Redirects the user to the callback URL with the token
     * @description Redirects the user to the callback URL with the token
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthGetResetPasswordToken` |
     *     | Helper | `authGetResetPasswordToken` |
     *     | Input | `AuthGetResetPasswordTokenInput` |
     *     | Options | `authGetResetPasswordTokenQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetResetPasswordToken } from '@p4/api-sdk/react';
     *     import type { AuthGetResetPasswordTokenInput, authGetResetPasswordToken } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authGetResetPasswordToken>>;
     *     const input: AuthGetResetPasswordTokenInput = {
     *       "params": {
     *         "path": {
     *           "token": "11111111-1111-4111-8111-111111111111"
     *         },
     *         "query": {
     *           "callbackURL": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useAuthGetResetPasswordToken(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['auth_get__reset_password_token_'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/revoke-other-sessions': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Revoke all other sessions for the user except the current one
     * @description Revoke all other sessions for the user except the current one
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostRevokeOtherSessions` |
     *     | Helper | `authPostRevokeOtherSessions` |
     *     | Input | `AuthPostRevokeOtherSessionsInput` |
     *     | Options | `authPostRevokeOtherSessionsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostRevokeOtherSessions } from '@p4/api-sdk/react';
     *     import type { AuthPostRevokeOtherSessionsInput, authPostRevokeOtherSessions } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostRevokeOtherSessions>>;
     *
     *     export function useExample(input: AuthPostRevokeOtherSessionsInput) {
     *       const mutation = useAuthPostRevokeOtherSessions();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__revoke_other_sessions'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/revoke-session': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Revoke a single session
     * @description Revoke a single session
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostRevokeSession` |
     *     | Helper | `authPostRevokeSession` |
     *     | Input | `AuthPostRevokeSessionInput` |
     *     | Options | `authPostRevokeSessionMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostRevokeSession } from '@p4/api-sdk/react';
     *     import type { AuthPostRevokeSessionInput, authPostRevokeSession } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostRevokeSession>>;
     *
     *     export function useExample(input: AuthPostRevokeSessionInput) {
     *       const mutation = useAuthPostRevokeSession();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__revoke_session'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/revoke-sessions': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Revoke all sessions for the user
     * @description Revoke all sessions for the user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostRevokeSessions` |
     *     | Helper | `authPostRevokeSessions` |
     *     | Input | `AuthPostRevokeSessionsInput` |
     *     | Options | `authPostRevokeSessionsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostRevokeSessions } from '@p4/api-sdk/react';
     *     import type { AuthPostRevokeSessionsInput, authPostRevokeSessions } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostRevokeSessions>>;
     *
     *     export function useExample(input: AuthPostRevokeSessionsInput) {
     *       const mutation = useAuthPostRevokeSessions();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__revoke_sessions'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/send-verification-email': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Send a verification email to the user
     * @description Send a verification email to the user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostSendVerificationEmail` |
     *     | Helper | `authPostSendVerificationEmail` |
     *     | Input | `AuthPostSendVerificationEmailInput` |
     *     | Options | `authPostSendVerificationEmailMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostSendVerificationEmail } from '@p4/api-sdk/react';
     *     import type { AuthPostSendVerificationEmailInput, authPostSendVerificationEmail } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostSendVerificationEmail>>;
     *
     *     export function useExample(input: AuthPostSendVerificationEmailInput) {
     *       const mutation = useAuthPostSendVerificationEmail();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__send_verification_email'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/sign-in/email': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Sign in with email and password
     * @description Sign in with email and password
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostSignInEmail` |
     *     | Helper | `authPostSignInEmail` |
     *     | Input | `AuthPostSignInEmailInput` |
     *     | Options | `authPostSignInEmailMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostSignInEmail } from '@p4/api-sdk/react';
     *     import type { AuthPostSignInEmailInput, authPostSignInEmail } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostSignInEmail>>;
     *
     *     export function useExample(input: AuthPostSignInEmailInput) {
     *       const mutation = useAuthPostSignInEmail();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__sign_in_email'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/sign-in/social': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Sign in with a social provider
     * @description Sign in with a social provider
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostSignInSocial` |
     *     | Helper | `authPostSignInSocial` |
     *     | Input | `AuthPostSignInSocialInput` |
     *     | Options | `authPostSignInSocialMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostSignInSocial } from '@p4/api-sdk/react';
     *     import type { AuthPostSignInSocialInput, authPostSignInSocial } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostSignInSocial>>;
     *
     *     export function useExample(input: AuthPostSignInSocialInput) {
     *       const mutation = useAuthPostSignInSocial();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__sign_in_social'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/sign-out': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Sign out the current user
     * @description Sign out the current user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostSignOut` |
     *     | Helper | `authPostSignOut` |
     *     | Input | `AuthPostSignOutInput` |
     *     | Options | `authPostSignOutMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostSignOut } from '@p4/api-sdk/react';
     *     import type { AuthPostSignOutInput, authPostSignOut } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostSignOut>>;
     *
     *     export function useExample(input: AuthPostSignOutInput) {
     *       const mutation = useAuthPostSignOut();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__sign_out'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/sign-up/email': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Sign up a user using email and password
     * @description Sign up a user using email and password
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostSignUpEmail` |
     *     | Helper | `authPostSignUpEmail` |
     *     | Input | `AuthPostSignUpEmailInput` |
     *     | Options | `authPostSignUpEmailMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostSignUpEmail } from '@p4/api-sdk/react';
     *     import type { AuthPostSignUpEmailInput, authPostSignUpEmail } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostSignUpEmail>>;
     *
     *     export function useExample(input: AuthPostSignUpEmailInput) {
     *       const mutation = useAuthPostSignUpEmail();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__sign_up_email'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/unlink-account': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Unlink an account
     * @description Unlink an account
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostUnlinkAccount` |
     *     | Helper | `authPostUnlinkAccount` |
     *     | Input | `AuthPostUnlinkAccountInput` |
     *     | Options | `authPostUnlinkAccountMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostUnlinkAccount } from '@p4/api-sdk/react';
     *     import type { AuthPostUnlinkAccountInput, authPostUnlinkAccount } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostUnlinkAccount>>;
     *
     *     export function useExample(input: AuthPostUnlinkAccountInput) {
     *       const mutation = useAuthPostUnlinkAccount();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__unlink_account'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/update-session': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Update the current session
     * @description Update the current session
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostUpdateSession` |
     *     | Helper | `authPostUpdateSession` |
     *     | Input | `AuthPostUpdateSessionInput` |
     *     | Options | `authPostUpdateSessionMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostUpdateSession } from '@p4/api-sdk/react';
     *     import type { AuthPostUpdateSessionInput, authPostUpdateSession } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostUpdateSession>>;
     *
     *     export function useExample(input: AuthPostUpdateSessionInput) {
     *       const mutation = useAuthPostUpdateSession();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__update_session'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/update-user': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Update the current user
     * @description Update the current user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostUpdateUser` |
     *     | Helper | `authPostUpdateUser` |
     *     | Input | `AuthPostUpdateUserInput` |
     *     | Options | `authPostUpdateUserMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostUpdateUser } from '@p4/api-sdk/react';
     *     import type { AuthPostUpdateUserInput, authPostUpdateUser } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostUpdateUser>>;
     *
     *     export function useExample(input: AuthPostUpdateUserInput) {
     *       const mutation = useAuthPostUpdateUser();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__update_user'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/verify-email': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Verify the email of the user
     * @description Verify the email of the user
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthGetVerifyEmail` |
     *     | Helper | `authGetVerifyEmail` |
     *     | Input | `AuthGetVerifyEmailInput` |
     *     | Options | `authGetVerifyEmailQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetVerifyEmail } from '@p4/api-sdk/react';
     *     import type { AuthGetVerifyEmailInput, authGetVerifyEmail } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authGetVerifyEmail>>;
     *     const input: AuthGetVerifyEmailInput = {
     *       "params": {
     *         "query": {
     *           "token": "11111111-1111-4111-8111-111111111111",
     *           "callbackURL": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useAuthGetVerifyEmail(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['auth_get__verify_email'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/auth/verify-password': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Verify the current user's password
     * @description Verify the current user's password
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useAuthPostVerifyPassword` |
     *     | Helper | `authPostVerifyPassword` |
     *     | Input | `AuthPostVerifyPasswordInput` |
     *     | Options | `authPostVerifyPasswordMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostVerifyPassword } from '@p4/api-sdk/react';
     *     import type { AuthPostVerifyPasswordInput, authPostVerifyPassword } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof authPostVerifyPassword>>;
     *
     *     export function useExample(input: AuthPostVerifyPasswordInput) {
     *       const mutation = useAuthPostVerifyPassword();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['auth_post__verify_password'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/cancellation-requests/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem yêu cầu huỷ
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetCancellationRequestsId` |
     *     | Helper | `getCancellationRequestsId` |
     *     | Input | `GetCancellationRequestsIdInput` |
     *     | Options | `getCancellationRequestsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCancellationRequestsId } from '@p4/api-sdk/react';
     *     import type { GetCancellationRequestsIdInput, getCancellationRequestsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getCancellationRequestsId>>;
     *     const input: GetCancellationRequestsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetCancellationRequestsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_cancellation_requests_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/cancellation-requests/{id}/approve': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Duyệt yêu cầu huỷ
     * @description **Quyền:** `manage:Order`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostCancellationRequestsIdApprove` |
     *     | Helper | `postCancellationRequestsIdApprove` |
     *     | Input | `PostCancellationRequestsIdApproveInput` |
     *     | Options | `postCancellationRequestsIdApproveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCancellationRequestsIdApprove } from '@p4/api-sdk/react';
     *     import type { PostCancellationRequestsIdApproveInput, postCancellationRequestsIdApprove } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postCancellationRequestsIdApprove>>;
     *
     *     export function useExample(input: PostCancellationRequestsIdApproveInput) {
     *       const mutation = usePostCancellationRequestsIdApprove();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_cancellation_requests_id_approve'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/cancellation-requests/{id}/reject': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Từ chối yêu cầu huỷ
     * @description **Quyền:** `manage:Order`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostCancellationRequestsIdReject` |
     *     | Helper | `postCancellationRequestsIdReject` |
     *     | Input | `PostCancellationRequestsIdRejectInput` |
     *     | Options | `postCancellationRequestsIdRejectMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCancellationRequestsIdReject } from '@p4/api-sdk/react';
     *     import type { PostCancellationRequestsIdRejectInput, postCancellationRequestsIdReject } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postCancellationRequestsIdReject>>;
     *
     *     export function useExample(input: PostCancellationRequestsIdRejectInput) {
     *       const mutation = usePostCancellationRequestsIdReject();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_cancellation_requests_id_reject'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/cart': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem giỏ hàng
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetCart` |
     *     | Helper | `getCart` |
     *     | Input | `GetCartInput` |
     *     | Options | `getCartQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCart } from '@p4/api-sdk/react';
     *     import type { GetCartInput, getCart } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getCart>>;
     *     const input: GetCartInput = {};
     *
     *     export function useExample() {
     *       const result = useGetCart(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_cart'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/cart/items': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Thêm SKU vào giỏ
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostCartItems` |
     *     | Helper | `postCartItems` |
     *     | Input | `PostCartItemsInput` |
     *     | Options | `postCartItemsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCartItems } from '@p4/api-sdk/react';
     *     import type { PostCartItemsInput, postCartItems } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postCartItems>>;
     *
     *     export function useExample(input: PostCartItemsInput) {
     *       const mutation = usePostCartItems();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_cart_items'];
    /**
     * Xoá toàn bộ giỏ
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteCartItems` |
     *     | Helper | `deleteCartItems` |
     *     | Input | `DeleteCartItemsInput` |
     *     | Options | `deleteCartItemsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteCartItems } from '@p4/api-sdk/react';
     *     import type { DeleteCartItemsInput, deleteCartItems } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteCartItems>>;
     *
     *     export function useExample(input: DeleteCartItemsInput) {
     *       const mutation = useDeleteCartItems();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_cart_items'];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/cart/items/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /**
     * Xoá một dòng trong giỏ
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteCartItemsId` |
     *     | Helper | `deleteCartItemsId` |
     *     | Input | `DeleteCartItemsIdInput` |
     *     | Options | `deleteCartItemsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteCartItemsId } from '@p4/api-sdk/react';
     *     import type { DeleteCartItemsIdInput, deleteCartItemsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteCartItemsId>>;
     *
     *     export function useExample(input: DeleteCartItemsIdInput) {
     *       const mutation = useDeleteCartItemsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_cart_items_id'];
    options?: never;
    head?: never;
    /**
     * Đổi số lượng một dòng trong giỏ
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchCartItemsId` |
     *     | Helper | `patchCartItemsId` |
     *     | Input | `PatchCartItemsIdInput` |
     *     | Options | `patchCartItemsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchCartItemsId } from '@p4/api-sdk/react';
     *     import type { PatchCartItemsIdInput, patchCartItemsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchCartItemsId>>;
     *
     *     export function useExample(input: PatchCartItemsIdInput) {
     *       const mutation = usePatchCartItemsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_cart_items_id'];
    trace?: never;
  };
  '/api/cart/merge': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Gộp giỏ khách vãng lai sau khi đăng nhập
     * @description **Yêu cầu đăng nhập.** Bắt buộc header `Idempotency-Key`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostCartMerge` |
     *     | Helper | `postCartMerge` |
     *     | Input | `PostCartMergeInput` |
     *     | Options | `postCartMergeMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCartMerge } from '@p4/api-sdk/react';
     *     import type { PostCartMergeInput, postCartMerge } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postCartMerge>>;
     *
     *     export function useExample(input: PostCartMergeInput) {
     *       const mutation = usePostCartMerge();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_cart_merge'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/categories': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách danh mục
     * @description **Công khai.** Không gửi tham số phân trang thì trả toàn bộ dưới dạng mảng, không có `meta`.
     *
     *     Dùng `useCategories`; `useGetCategories` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetCategories` |
     *     | Helper | `getCategories` |
     *     | Input | `GetCategoriesInput` |
     *     | Options | `getCategoriesQueryOptions` |
     *     | Resource hook | `useCategories` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCategories } from '@p4/api-sdk/react';
     *     import type { GetCategoriesInput, getCategories } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getCategories>>;
     *     const input: GetCategoriesInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "name",
     *           "sortOrder": "asc",
     *           "q": "áo",
     *           "description": "all"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useCategories(input.params?.query);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_categories'];
    put?: never;
    /**
     * Tạo danh mục
     * @description **Quyền:** `write:Catalog`.
     *
     *     Dùng `useCreateCategory`; `usePostCategories` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostCategories` |
     *     | Helper | `postCategories` |
     *     | Input | `PostCategoriesInput` |
     *     | Options | `postCategoriesMutationOptions` |
     *     | Resource hook | `useCreateCategory` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCreateCategory } from '@p4/api-sdk/react';
     *     import type { PostCategoriesInput, postCategories } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postCategories>>;
     *     type MutationInput = Parameters<ReturnType<typeof useCreateCategory>['mutateAsync']>[0];
     *
     *     export function useExample(body: MutationInput) {
     *       const mutation = useCreateCategory();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(body);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_categories'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/categories/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết danh mục
     * @description **Công khai.**
     *
     *     Dùng `useCategory`; `useGetCategoriesId` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetCategoriesId` |
     *     | Helper | `getCategoriesId` |
     *     | Input | `GetCategoriesIdInput` |
     *     | Options | `getCategoriesIdQueryOptions` |
     *     | Resource hook | `useCategory` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCategory } from '@p4/api-sdk/react';
     *     import type { GetCategoriesIdInput, getCategoriesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getCategoriesId>>;
     *     const input: GetCategoriesIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useCategory(input.params.path.id);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_categories_id'];
    /**
     * Cập nhật danh mục
     * @description **Quyền:** `write:Catalog`.
     *
     *     Dùng `useUpdateCategory`; `usePutCategoriesId` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePutCategoriesId` |
     *     | Helper | `putCategoriesId` |
     *     | Input | `PutCategoriesIdInput` |
     *     | Options | `putCategoriesIdMutationOptions` |
     *     | Resource hook | `useUpdateCategory` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useUpdateCategory } from '@p4/api-sdk/react';
     *     import type { PutCategoriesIdInput, putCategoriesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof putCategoriesId>>;
     *     type MutationInput = Parameters<ReturnType<typeof useUpdateCategory>['mutateAsync']>[0];
     *
     *     export function useExample(body: MutationInput['body']) {
     *       const mutation = useUpdateCategory();
     *       const submit = (): Promise<Response> => mutation.mutateAsync({ id: "11111111-1111-4111-8111-111111111111", body });
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    put: operations['put_api_categories_id'];
    post?: never;
    /**
     * Xoá danh mục
     * @description **Quyền:** `write:Catalog`.
     *
     *     Dùng `useDeleteCategory`; `useDeleteCategoriesId` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteCategoriesId` |
     *     | Helper | `deleteCategoriesId` |
     *     | Input | `DeleteCategoriesIdInput` |
     *     | Options | `deleteCategoriesIdMutationOptions` |
     *     | Resource hook | `useDeleteCategory` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteCategory } from '@p4/api-sdk/react';
     *     import type { DeleteCategoriesIdInput, deleteCategoriesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteCategoriesId>>;
     *     type MutationInput = Parameters<ReturnType<typeof useDeleteCategory>['mutateAsync']>[0];
     *
     *     export function useExample() {
     *       const mutation = useDeleteCategory();
     *       const submit = (): Promise<Response> => mutation.mutateAsync("11111111-1111-4111-8111-111111111111");
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_categories_id'];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/checkout/quotes': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo báo giá checkout
     * @description Không gửi `items` thì dùng giỏ hàng hiện tại. Giá, giảm giá và phí ship đều do server tính.
     *
     *     **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostCheckoutQuotes` |
     *     | Helper | `postCheckoutQuotes` |
     *     | Input | `PostCheckoutQuotesInput` |
     *     | Options | `postCheckoutQuotesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCheckoutQuotes } from '@p4/api-sdk/react';
     *     import type { PostCheckoutQuotesInput, postCheckoutQuotes } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postCheckoutQuotes>>;
     *
     *     export function useExample(input: PostCheckoutQuotesInput) {
     *       const mutation = usePostCheckoutQuotes();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_checkout_quotes'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/checkout/quotes/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem báo giá checkout
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetCheckoutQuotesId` |
     *     | Helper | `getCheckoutQuotesId` |
     *     | Input | `GetCheckoutQuotesIdInput` |
     *     | Options | `getCheckoutQuotesIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCheckoutQuotesId } from '@p4/api-sdk/react';
     *     import type { GetCheckoutQuotesIdInput, getCheckoutQuotesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getCheckoutQuotesId>>;
     *     const input: GetCheckoutQuotesIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetCheckoutQuotesId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_checkout_quotes_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/collections': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách bộ sưu tập đang hiển thị
     * @description **Công khai.** Không gửi tham số phân trang thì trả toàn bộ dưới dạng mảng, không có `meta`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetCollections` |
     *     | Helper | `getCollections` |
     *     | Input | `GetCollectionsInput` |
     *     | Options | `getCollectionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCollections } from '@p4/api-sdk/react';
     *     import type { GetCollectionsInput, getCollections } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getCollections>>;
     *     const input: GetCollectionsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "key",
     *           "sortOrder": "asc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetCollections(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_collections'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/collections/{slug}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem bộ sưu tập
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetCollectionsSlug` |
     *     | Helper | `getCollectionsSlug` |
     *     | Input | `GetCollectionsSlugInput` |
     *     | Options | `getCollectionsSlugQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCollectionsSlug } from '@p4/api-sdk/react';
     *     import type { GetCollectionsSlugInput, getCollectionsSlug } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getCollectionsSlug>>;
     *     const input: GetCollectionsSlugInput = {
     *       "params": {
     *         "path": {
     *           "slug": "ao-thun-cotton-p4"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetCollectionsSlug(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_collections_slug'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/coupons': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách coupon
     * @description **Quyền:** `read:Promotion`. Không gửi tham số phân trang thì trả toàn bộ dưới dạng mảng, không có `meta`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetCoupons` |
     *     | Helper | `getCoupons` |
     *     | Input | `GetCouponsInput` |
     *     | Options | `getCouponsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCoupons } from '@p4/api-sdk/react';
     *     import type { GetCouponsInput, getCoupons } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getCoupons>>;
     *     const input: GetCouponsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "type": "fixed",
     *           "isActive": "false"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetCoupons(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_coupons'];
    put?: never;
    /**
     * Tạo coupon
     * @description **Quyền:** `write:Promotion`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostCoupons` |
     *     | Helper | `postCoupons` |
     *     | Input | `PostCouponsInput` |
     *     | Options | `postCouponsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCoupons } from '@p4/api-sdk/react';
     *     import type { PostCouponsInput, postCoupons } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postCoupons>>;
     *
     *     export function useExample(input: PostCouponsInput) {
     *       const mutation = usePostCoupons();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_coupons'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/coupons/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /**
     * Cập nhật coupon
     * @description **Quyền:** `write:Promotion`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePutCouponsId` |
     *     | Helper | `putCouponsId` |
     *     | Input | `PutCouponsIdInput` |
     *     | Options | `putCouponsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutCouponsId } from '@p4/api-sdk/react';
     *     import type { PutCouponsIdInput, putCouponsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof putCouponsId>>;
     *
     *     export function useExample(input: PutCouponsIdInput) {
     *       const mutation = usePutCouponsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    put: operations['put_api_coupons_id'];
    post?: never;
    /**
     * Xoá coupon
     * @description **Quyền:** `write:Promotion`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteCouponsId` |
     *     | Helper | `deleteCouponsId` |
     *     | Input | `DeleteCouponsIdInput` |
     *     | Options | `deleteCouponsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteCouponsId } from '@p4/api-sdk/react';
     *     import type { DeleteCouponsIdInput, deleteCouponsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteCouponsId>>;
     *
     *     export function useExample(input: DeleteCouponsIdInput) {
     *       const mutation = useDeleteCouponsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_coupons_id'];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/coupons/preview': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Xem trước số tiền giảm của coupon
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostCouponsPreview` |
     *     | Helper | `postCouponsPreview` |
     *     | Input | `PostCouponsPreviewInput` |
     *     | Options | `postCouponsPreviewMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCouponsPreview } from '@p4/api-sdk/react';
     *     import type { PostCouponsPreviewInput, postCouponsPreview } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postCouponsPreview>>;
     *
     *     export function useExample(input: PostCouponsPreviewInput) {
     *       const mutation = usePostCouponsPreview();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_coupons_preview'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/dashboard/stats': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Số liệu tổng quan
     * @description **Quyền:** `read:Report`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetDashboardStats` |
     *     | Helper | `getDashboardStats` |
     *     | Input | `GetDashboardStatsInput` |
     *     | Options | `getDashboardStatsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetDashboardStats } from '@p4/api-sdk/react';
     *     import type { GetDashboardStatsInput, getDashboardStats } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getDashboardStats>>;
     *     const input: GetDashboardStatsInput = {};
     *
     *     export function useExample() {
     *       const result = useGetDashboardStats(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_dashboard_stats'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/exchanges/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết yêu cầu đổi hàng
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetExchangesId` |
     *     | Helper | `getExchangesId` |
     *     | Input | `GetExchangesIdInput` |
     *     | Options | `getExchangesIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetExchangesId } from '@p4/api-sdk/react';
     *     import type { GetExchangesIdInput, getExchangesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getExchangesId>>;
     *     const input: GetExchangesIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetExchangesId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_exchanges_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/exchanges/{id}/approve': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Duyệt đổi hàng
     * @description **Quyền:** `manage:Return`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostExchangesIdApprove` |
     *     | Helper | `postExchangesIdApprove` |
     *     | Input | `PostExchangesIdApproveInput` |
     *     | Options | `postExchangesIdApproveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostExchangesIdApprove } from '@p4/api-sdk/react';
     *     import type { PostExchangesIdApproveInput, postExchangesIdApprove } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postExchangesIdApprove>>;
     *
     *     export function useExample(input: PostExchangesIdApproveInput) {
     *       const mutation = usePostExchangesIdApprove();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_exchanges_id_approve'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/exchanges/{id}/create-replacement': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo đơn thay thế
     * @description Gọi lặp không tạo đơn thứ hai.
     *
     *     **Quyền:** `manage:Return`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostExchangesIdCreateReplacement` |
     *     | Helper | `postExchangesIdCreateReplacement` |
     *     | Input | `PostExchangesIdCreateReplacementInput` |
     *     | Options | `postExchangesIdCreateReplacementMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostExchangesIdCreateReplacement } from '@p4/api-sdk/react';
     *     import type { PostExchangesIdCreateReplacementInput, postExchangesIdCreateReplacement } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postExchangesIdCreateReplacement>>;
     *
     *     export function useExample(input: PostExchangesIdCreateReplacementInput) {
     *       const mutation = usePostExchangesIdCreateReplacement();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_exchanges_id_create_replacement'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/exchanges/{id}/reject': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Từ chối đổi hàng
     * @description **Quyền:** `manage:Return`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostExchangesIdReject` |
     *     | Helper | `postExchangesIdReject` |
     *     | Input | `PostExchangesIdRejectInput` |
     *     | Options | `postExchangesIdRejectMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostExchangesIdReject } from '@p4/api-sdk/react';
     *     import type { PostExchangesIdRejectInput, postExchangesIdReject } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postExchangesIdReject>>;
     *
     *     export function useExample(input: PostExchangesIdRejectInput) {
     *       const mutation = usePostExchangesIdReject();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_exchanges_id_reject'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/exchanges/mine': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Yêu cầu đổi hàng của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetExchangesMine` |
     *     | Helper | `getExchangesMine` |
     *     | Input | `GetExchangesMineInput` |
     *     | Options | `getExchangesMineQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetExchangesMine } from '@p4/api-sdk/react';
     *     import type { GetExchangesMineInput, getExchangesMine } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getExchangesMine>>;
     *     const input: GetExchangesMineInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "status": "approved",
     *           "orderId": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetExchangesMine(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_exchanges_mine'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/files/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /**
     * Xoá file
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteFilesId` |
     *     | Helper | `deleteFilesId` |
     *     | Input | `DeleteFilesIdInput` |
     *     | Options | `deleteFilesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteFilesId } from '@p4/api-sdk/react';
     *     import type { DeleteFilesIdInput, deleteFilesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteFilesId>>;
     *
     *     export function useExample(input: DeleteFilesIdInput) {
     *       const mutation = useDeleteFilesId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_files_id'];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/files/{id}/download': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Tải file riêng tư
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetFilesIdDownload` |
     *     | Helper | `getFilesIdDownload` |
     *     | Input | `GetFilesIdDownloadInput` |
     *     | Options | `getFilesIdDownloadQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetFilesIdDownload } from '@p4/api-sdk/react';
     *     import type { GetFilesIdDownloadInput, getFilesIdDownload } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getFilesIdDownload>>;
     *     const input: GetFilesIdDownloadInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetFilesIdDownload(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_files_id_download'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/files/sign-upload-url': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Lấy URL ký upload Cloudinary
     * @description **Quyền:** `write:Catalog`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetFilesSignUploadUrl` |
     *     | Helper | `getFilesSignUploadUrl` |
     *     | Input | `GetFilesSignUploadUrlInput` |
     *     | Options | `getFilesSignUploadUrlQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetFilesSignUploadUrl } from '@p4/api-sdk/react';
     *     import type { GetFilesSignUploadUrlInput, getFilesSignUploadUrl } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getFilesSignUploadUrl>>;
     *     const input: GetFilesSignUploadUrlInput = {
     *       "params": {
     *         "query": {
     *           "name": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetFilesSignUploadUrl(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_files_sign_upload_url'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/files/sign-upload-urls': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Lấy nhiều URL ký upload Cloudinary
     * @description **Quyền:** `write:Catalog`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetFilesSignUploadUrls` |
     *     | Helper | `getFilesSignUploadUrls` |
     *     | Input | `GetFilesSignUploadUrlsInput` |
     *     | Options | `getFilesSignUploadUrlsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetFilesSignUploadUrls } from '@p4/api-sdk/react';
     *     import type { GetFilesSignUploadUrlsInput, getFilesSignUploadUrls } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getFilesSignUploadUrls>>;
     *     const input: GetFilesSignUploadUrlsInput = {
     *       "params": {
     *         "query": {
     *           "names": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetFilesSignUploadUrls(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_files_sign_upload_urls'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/files/uploads': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo upload ticket
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostFilesUploads` |
     *     | Helper | `postFilesUploads` |
     *     | Input | `PostFilesUploadsInput` |
     *     | Options | `postFilesUploadsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostFilesUploads } from '@p4/api-sdk/react';
     *     import type { PostFilesUploadsInput, postFilesUploads } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postFilesUploads>>;
     *
     *     export function useExample(input: PostFilesUploadsInput) {
     *       const mutation = usePostFilesUploads();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_files_uploads'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/files/uploads/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem upload ticket
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetFilesUploadsId` |
     *     | Helper | `getFilesUploadsId` |
     *     | Input | `GetFilesUploadsIdInput` |
     *     | Options | `getFilesUploadsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetFilesUploadsId } from '@p4/api-sdk/react';
     *     import type { GetFilesUploadsIdInput, getFilesUploadsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getFilesUploadsId>>;
     *     const input: GetFilesUploadsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetFilesUploadsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_files_uploads_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/files/uploads/{id}/complete': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Hoàn tất upload
     * @description Server kiểm tra file trên Cloudinary khớp ticket về owner, purpose và kích thước.
     *
     *     **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostFilesUploadsIdComplete` |
     *     | Helper | `postFilesUploadsIdComplete` |
     *     | Input | `PostFilesUploadsIdCompleteInput` |
     *     | Options | `postFilesUploadsIdCompleteMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostFilesUploadsIdComplete } from '@p4/api-sdk/react';
     *     import type { PostFilesUploadsIdCompleteInput, postFilesUploadsIdComplete } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postFilesUploadsIdComplete>>;
     *
     *     export function useExample(input: PostFilesUploadsIdCompleteInput) {
     *       const mutation = usePostFilesUploadsIdComplete();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_files_uploads_id_complete'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/files/uploads/batch': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo upload ticket cho nhiều file
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostFilesUploadsBatch` |
     *     | Helper | `postFilesUploadsBatch` |
     *     | Input | `PostFilesUploadsBatchInput` |
     *     | Options | `postFilesUploadsBatchMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostFilesUploadsBatch } from '@p4/api-sdk/react';
     *     import type { PostFilesUploadsBatchInput, postFilesUploadsBatch } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postFilesUploadsBatch>>;
     *
     *     export function useExample(input: PostFilesUploadsBatchInput) {
     *       const mutation = usePostFilesUploadsBatch();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_files_uploads_batch'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/files/uploads/batch/complete': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Hoàn tất upload nhiều file
     * @description Worker kiểm tra từng file; file lỗi không ảnh hưởng các file còn lại.
     *
     *     **Yêu cầu đăng nhập.** Bắt buộc header `Idempotency-Key`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostFilesUploadsBatchComplete` |
     *     | Helper | `postFilesUploadsBatchComplete` |
     *     | Input | `PostFilesUploadsBatchCompleteInput` |
     *     | Options | `postFilesUploadsBatchCompleteMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostFilesUploadsBatchComplete } from '@p4/api-sdk/react';
     *     import type { PostFilesUploadsBatchCompleteInput, postFilesUploadsBatchComplete } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postFilesUploadsBatchComplete>>;
     *
     *     export function useExample(input: PostFilesUploadsBatchCompleteInput) {
     *       const mutation = usePostFilesUploadsBatchComplete();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_files_uploads_batch_complete'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/internal/metrics': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Metrics vận hành
     * @description **Quyền:** `read:System`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Operations**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetInternalMetrics` |
     *     | Helper | `getInternalMetrics` |
     *     | Input | `GetInternalMetricsInput` |
     *     | Options | `getInternalMetricsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetInternalMetrics } from '@p4/api-sdk/react';
     *     import type { GetInternalMetricsInput, getInternalMetrics } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getInternalMetrics>>;
     *     const input: GetInternalMetricsInput = {};
     *
     *     export function useExample() {
     *       const result = useGetInternalMetrics(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_internal_metrics'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/me/capabilities': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Quyền của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     Dùng `useCapabilities`; `useGetMeCapabilities` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetMeCapabilities` |
     *     | Helper | `getMeCapabilities` |
     *     | Input | `GetMeCapabilitiesInput` |
     *     | Options | `getMeCapabilitiesQueryOptions` |
     *     | Resource hook | `useCapabilities` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCapabilities } from '@p4/api-sdk/react';
     *     import type { GetMeCapabilitiesInput, getMeCapabilities } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getMeCapabilities>>;
     *     const input: GetMeCapabilitiesInput = {};
     *
     *     export function useExample() {
     *       const result = useCapabilities('88888888-8888-4888-8888-888888888888');
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_me_capabilities'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/me/email-change-requests': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Yêu cầu đổi email
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostMeEmailChangeRequests` |
     *     | Helper | `postMeEmailChangeRequests` |
     *     | Input | `PostMeEmailChangeRequestsInput` |
     *     | Options | `postMeEmailChangeRequestsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostMeEmailChangeRequests } from '@p4/api-sdk/react';
     *     import type { PostMeEmailChangeRequestsInput, postMeEmailChangeRequests } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postMeEmailChangeRequests>>;
     *
     *     export function useExample(input: PostMeEmailChangeRequestsInput) {
     *       const mutation = usePostMeEmailChangeRequests();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_me_email_change_requests'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/me/email-changes/confirm': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Xác nhận đổi email bằng token
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostMeEmailChangesConfirm` |
     *     | Helper | `postMeEmailChangesConfirm` |
     *     | Input | `PostMeEmailChangesConfirmInput` |
     *     | Options | `postMeEmailChangesConfirmMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostMeEmailChangesConfirm } from '@p4/api-sdk/react';
     *     import type { PostMeEmailChangesConfirmInput, postMeEmailChangesConfirm } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postMeEmailChangesConfirm>>;
     *
     *     export function useExample(input: PostMeEmailChangesConfirmInput) {
     *       const mutation = usePostMeEmailChangesConfirm();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_me_email_changes_confirm'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/me/notification-preferences': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem tuỳ chọn nhận thông báo
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetMeNotificationPreferences` |
     *     | Helper | `getMeNotificationPreferences` |
     *     | Input | `GetMeNotificationPreferencesInput` |
     *     | Options | `getMeNotificationPreferencesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetMeNotificationPreferences } from '@p4/api-sdk/react';
     *     import type { GetMeNotificationPreferencesInput, getMeNotificationPreferences } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getMeNotificationPreferences>>;
     *     const input: GetMeNotificationPreferencesInput = {};
     *
     *     export function useExample() {
     *       const result = useGetMeNotificationPreferences(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_me_notification_preferences'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật tuỳ chọn nhận thông báo
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchMeNotificationPreferences` |
     *     | Helper | `patchMeNotificationPreferences` |
     *     | Input | `PatchMeNotificationPreferencesInput` |
     *     | Options | `patchMeNotificationPreferencesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchMeNotificationPreferences } from '@p4/api-sdk/react';
     *     import type { PatchMeNotificationPreferencesInput, patchMeNotificationPreferences } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchMeNotificationPreferences>>;
     *
     *     export function useExample(input: PatchMeNotificationPreferencesInput) {
     *       const mutation = usePatchMeNotificationPreferences();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_me_notification_preferences'];
    trace?: never;
  };
  '/api/me/preferences': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem tuỳ chọn của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetMePreferences` |
     *     | Helper | `getMePreferences` |
     *     | Input | `GetMePreferencesInput` |
     *     | Options | `getMePreferencesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetMePreferences } from '@p4/api-sdk/react';
     *     import type { GetMePreferencesInput, getMePreferences } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getMePreferences>>;
     *     const input: GetMePreferencesInput = {};
     *
     *     export function useExample() {
     *       const result = useGetMePreferences(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_me_preferences'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật tuỳ chọn của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchMePreferences` |
     *     | Helper | `patchMePreferences` |
     *     | Input | `PatchMePreferencesInput` |
     *     | Options | `patchMePreferencesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchMePreferences } from '@p4/api-sdk/react';
     *     import type { PatchMePreferencesInput, patchMePreferences } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchMePreferences>>;
     *
     *     export function useExample(input: PatchMePreferencesInput) {
     *       const mutation = usePatchMePreferences();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_me_preferences'];
    trace?: never;
  };
  '/api/me/profile': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem hồ sơ của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetMeProfile` |
     *     | Helper | `getMeProfile` |
     *     | Input | `GetMeProfileInput` |
     *     | Options | `getMeProfileQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetMeProfile } from '@p4/api-sdk/react';
     *     import type { GetMeProfileInput, getMeProfile } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getMeProfile>>;
     *     const input: GetMeProfileInput = {};
     *
     *     export function useExample() {
     *       const result = useGetMeProfile(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_me_profile'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật hồ sơ của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchMeProfile` |
     *     | Helper | `patchMeProfile` |
     *     | Input | `PatchMeProfileInput` |
     *     | Options | `patchMeProfileMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchMeProfile } from '@p4/api-sdk/react';
     *     import type { PatchMeProfileInput, patchMeProfile } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchMeProfile>>;
     *
     *     export function useExample(input: PatchMeProfileInput) {
     *       const mutation = usePatchMeProfile();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_me_profile'];
    trace?: never;
  };
  '/api/me/sessions': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách phiên đăng nhập của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetMeSessions` |
     *     | Helper | `getMeSessions` |
     *     | Input | `GetMeSessionsInput` |
     *     | Options | `getMeSessionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetMeSessions } from '@p4/api-sdk/react';
     *     import type { GetMeSessionsInput, getMeSessions } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getMeSessions>>;
     *     const input: GetMeSessionsInput = {};
     *
     *     export function useExample() {
     *       const result = useGetMeSessions(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_me_sessions'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/me/sessions/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /**
     * Thu hồi một phiên đăng nhập
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteMeSessionsId` |
     *     | Helper | `deleteMeSessionsId` |
     *     | Input | `DeleteMeSessionsIdInput` |
     *     | Options | `deleteMeSessionsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteMeSessionsId } from '@p4/api-sdk/react';
     *     import type { DeleteMeSessionsIdInput, deleteMeSessionsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteMeSessionsId>>;
     *
     *     export function useExample(input: DeleteMeSessionsIdInput) {
     *       const mutation = useDeleteMeSessionsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_me_sessions_id'];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/me/sessions/revoke-others': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Thu hồi mọi phiên khác
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostMeSessionsRevokeOthers` |
     *     | Helper | `postMeSessionsRevokeOthers` |
     *     | Input | `PostMeSessionsRevokeOthersInput` |
     *     | Options | `postMeSessionsRevokeOthersMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostMeSessionsRevokeOthers } from '@p4/api-sdk/react';
     *     import type { PostMeSessionsRevokeOthersInput, postMeSessionsRevokeOthers } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postMeSessionsRevokeOthers>>;
     *
     *     export function useExample(input: PostMeSessionsRevokeOthersInput) {
     *       const mutation = usePostMeSessionsRevokeOthers();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_me_sessions_revoke_others'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/navigation/{placement}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem điều hướng đang hiển thị
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetNavigationPlacement` |
     *     | Helper | `getNavigationPlacement` |
     *     | Input | `GetNavigationPlacementInput` |
     *     | Options | `getNavigationPlacementQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetNavigationPlacement } from '@p4/api-sdk/react';
     *     import type { GetNavigationPlacementInput, getNavigationPlacement } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getNavigationPlacement>>;
     *     const input: GetNavigationPlacementInput = {
     *       "params": {
     *         "path": {
     *           "placement": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetNavigationPlacement(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_navigation_placement'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/notifications': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Hộp thư thông báo của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetNotifications` |
     *     | Helper | `getNotifications` |
     *     | Input | `GetNotificationsInput` |
     *     | Options | `getNotificationsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetNotifications } from '@p4/api-sdk/react';
     *     import type { GetNotificationsInput, getNotifications } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getNotifications>>;
     *     const input: GetNotificationsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "readStatus": "all",
     *           "type": "11111111-1111-4111-8111-111111111111",
     *           "createdFrom": "11111111-1111-4111-8111-111111111111",
     *           "createdTo": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetNotifications(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_notifications'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/notifications/{id}/read': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đánh dấu đã đọc một thông báo
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostNotificationsIdRead` |
     *     | Helper | `postNotificationsIdRead` |
     *     | Input | `PostNotificationsIdReadInput` |
     *     | Options | `postNotificationsIdReadMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostNotificationsIdRead } from '@p4/api-sdk/react';
     *     import type { PostNotificationsIdReadInput, postNotificationsIdRead } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postNotificationsIdRead>>;
     *
     *     export function useExample(input: PostNotificationsIdReadInput) {
     *       const mutation = usePostNotificationsIdRead();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_notifications_id_read'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/notifications/read-all': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đánh dấu đã đọc tất cả
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostNotificationsReadAll` |
     *     | Helper | `postNotificationsReadAll` |
     *     | Input | `PostNotificationsReadAllInput` |
     *     | Options | `postNotificationsReadAllMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostNotificationsReadAll } from '@p4/api-sdk/react';
     *     import type { PostNotificationsReadAllInput, postNotificationsReadAll } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postNotificationsReadAll>>;
     *
     *     export function useExample(input: PostNotificationsReadAllInput) {
     *       const mutation = usePostNotificationsReadAll();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_notifications_read_all'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/notifications/unread-count': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Số thông báo chưa đọc
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetNotificationsUnreadCount` |
     *     | Helper | `getNotificationsUnreadCount` |
     *     | Input | `GetNotificationsUnreadCountInput` |
     *     | Options | `getNotificationsUnreadCountQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetNotificationsUnreadCount } from '@p4/api-sdk/react';
     *     import type { GetNotificationsUnreadCountInput, getNotificationsUnreadCount } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getNotificationsUnreadCount>>;
     *     const input: GetNotificationsUnreadCountInput = {};
     *
     *     export function useExample() {
     *       const result = useGetNotificationsUnreadCount(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_notifications_unread_count'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/order-items/{id}/reviews': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đánh giá sản phẩm đã mua
     * @description Item phải đã giao và thuộc người mua; đánh giá chờ kiểm duyệt.
     *
     *     **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrderItemsIdReviews` |
     *     | Helper | `postOrderItemsIdReviews` |
     *     | Input | `PostOrderItemsIdReviewsInput` |
     *     | Options | `postOrderItemsIdReviewsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrderItemsIdReviews } from '@p4/api-sdk/react';
     *     import type { PostOrderItemsIdReviewsInput, postOrderItemsIdReviews } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postOrderItemsIdReviews>>;
     *
     *     export function useExample(input: PostOrderItemsIdReviewsInput) {
     *       const mutation = usePostOrderItemsIdReviews();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_order_items_id_reviews'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách đơn hàng (Admin)
     * @description **Quyền:** `read:Order`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetOrders` |
     *     | Helper | `getOrders` |
     *     | Input | `GetOrdersInput` |
     *     | Options | `getOrdersQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrders } from '@p4/api-sdk/react';
     *     import type { GetOrdersInput, getOrders } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getOrders>>;
     *     const input: GetOrdersInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "status": "cancelled",
     *           "paymentStatus": "failed",
     *           "shipmentStatus": "cancelled",
     *           "createdFrom": "11111111-1111-4111-8111-111111111111",
     *           "createdTo": "11111111-1111-4111-8111-111111111111",
     *           "minTotal": 0,
     *           "maxTotal": 0
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetOrders(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_orders'];
    put?: never;
    /**
     * Đặt đơn
     * @description Nên gửi `quoteId` từ `POST /api/checkout/quotes`: server khoá tồn kho, kiểm tra lại quote và chống tạo đơn trùng. Luồng cũ gửi `items` theo `productId` vẫn được giữ cho client hiện tại; khi có `quoteId` các field khác bị bỏ qua.
     *
     *     **Vai trò:** user. Bắt buộc header `Idempotency-Key`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrders` |
     *     | Helper | `postOrders` |
     *     | Input | `PostOrdersInput` |
     *     | Options | `postOrdersMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrders } from '@p4/api-sdk/react';
     *     import type { PostOrdersInput, postOrders } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postOrders>>;
     *
     *     export function useExample(input: PostOrdersInput) {
     *       const mutation = usePostOrders();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_orders'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết đơn hàng
     * @description **Vai trò:** user, admin.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetOrdersId` |
     *     | Helper | `getOrdersId` |
     *     | Input | `GetOrdersIdInput` |
     *     | Options | `getOrdersIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrdersId } from '@p4/api-sdk/react';
     *     import type { GetOrdersIdInput, getOrdersId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getOrdersId>>;
     *     const input: GetOrdersIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetOrdersId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_orders_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}/cancel': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Huỷ đơn
     * @description **Vai trò:** user, admin.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdCancel` |
     *     | Helper | `postOrdersIdCancel` |
     *     | Input | `PostOrdersIdCancelInput` |
     *     | Options | `postOrdersIdCancelMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdCancel } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdCancelInput, postOrdersIdCancel } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postOrdersIdCancel>>;
     *
     *     export function useExample(input: PostOrdersIdCancelInput) {
     *       const mutation = usePostOrdersIdCancel();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_orders_id_cancel'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}/cancellation-requests': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Yêu cầu huỷ một phần hoặc toàn bộ đơn
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdCancellationRequests` |
     *     | Helper | `postOrdersIdCancellationRequests` |
     *     | Input | `PostOrdersIdCancellationRequestsInput` |
     *     | Options | `postOrdersIdCancellationRequestsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdCancellationRequests } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdCancellationRequestsInput, postOrdersIdCancellationRequests } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postOrdersIdCancellationRequests>>;
     *
     *     export function useExample(input: PostOrdersIdCancellationRequestsInput) {
     *       const mutation = usePostOrdersIdCancellationRequests();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_orders_id_cancellation_requests'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}/confirm': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Xác nhận đơn
     * @description **Quyền:** `manage:Order`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdConfirm` |
     *     | Helper | `postOrdersIdConfirm` |
     *     | Input | `PostOrdersIdConfirmInput` |
     *     | Options | `postOrdersIdConfirmMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdConfirm } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdConfirmInput, postOrdersIdConfirm } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postOrdersIdConfirm>>;
     *
     *     export function useExample(input: PostOrdersIdConfirmInput) {
     *       const mutation = usePostOrdersIdConfirm();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_orders_id_confirm'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}/events': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Lịch sử trạng thái đơn
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetOrdersIdEvents` |
     *     | Helper | `getOrdersIdEvents` |
     *     | Input | `GetOrdersIdEventsInput` |
     *     | Options | `getOrdersIdEventsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrdersIdEvents } from '@p4/api-sdk/react';
     *     import type { GetOrdersIdEventsInput, getOrdersIdEvents } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getOrdersIdEvents>>;
     *     const input: GetOrdersIdEventsInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         },
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "asc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetOrdersIdEvents(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_orders_id_events'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}/exchanges': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo yêu cầu đổi hàng
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdExchanges` |
     *     | Helper | `postOrdersIdExchanges` |
     *     | Input | `PostOrdersIdExchangesInput` |
     *     | Options | `postOrdersIdExchangesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdExchanges } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdExchangesInput, postOrdersIdExchanges } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postOrdersIdExchanges>>;
     *
     *     export function useExample(input: PostOrdersIdExchangesInput) {
     *       const mutation = usePostOrdersIdExchanges();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_orders_id_exchanges'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}/payment-attempts': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo lần thanh toán
     * @description **Yêu cầu đăng nhập.** Bắt buộc header `Idempotency-Key`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdPaymentAttempts` |
     *     | Helper | `postOrdersIdPaymentAttempts` |
     *     | Input | `PostOrdersIdPaymentAttemptsInput` |
     *     | Options | `postOrdersIdPaymentAttemptsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdPaymentAttempts } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdPaymentAttemptsInput, postOrdersIdPaymentAttempts } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postOrdersIdPaymentAttempts>>;
     *
     *     export function useExample(input: PostOrdersIdPaymentAttemptsInput) {
     *       const mutation = usePostOrdersIdPaymentAttempts();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_orders_id_payment_attempts'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}/payments': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách lần thanh toán của đơn
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetOrdersIdPayments` |
     *     | Helper | `getOrdersIdPayments` |
     *     | Input | `GetOrdersIdPaymentsInput` |
     *     | Options | `getOrdersIdPaymentsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrdersIdPayments } from '@p4/api-sdk/react';
     *     import type { GetOrdersIdPaymentsInput, getOrdersIdPayments } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getOrdersIdPayments>>;
     *     const input: GetOrdersIdPaymentsInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetOrdersIdPayments(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_orders_id_payments'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}/refunds': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo yêu cầu hoàn tiền
     * @description Chỉ tạo yêu cầu `pending`; tiền và tồn kho được xử lý ở bước riêng.
     *
     *     **Quyền:** `manage:Refund`. Bắt buộc header `Idempotency-Key`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdRefunds` |
     *     | Helper | `postOrdersIdRefunds` |
     *     | Input | `PostOrdersIdRefundsInput` |
     *     | Options | `postOrdersIdRefundsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdRefunds } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdRefundsInput, postOrdersIdRefunds } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postOrdersIdRefunds>>;
     *
     *     export function useExample(input: PostOrdersIdRefundsInput) {
     *       const mutation = usePostOrdersIdRefunds();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_orders_id_refunds'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}/returns': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo yêu cầu trả hàng
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdReturns` |
     *     | Helper | `postOrdersIdReturns` |
     *     | Input | `PostOrdersIdReturnsInput` |
     *     | Options | `postOrdersIdReturnsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdReturns } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdReturnsInput, postOrdersIdReturns } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postOrdersIdReturns>>;
     *
     *     export function useExample(input: PostOrdersIdReturnsInput) {
     *       const mutation = usePostOrdersIdReturns();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_orders_id_returns'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}/shipments': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách kiện hàng của đơn
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetOrdersIdShipments` |
     *     | Helper | `getOrdersIdShipments` |
     *     | Input | `GetOrdersIdShipmentsInput` |
     *     | Options | `getOrdersIdShipmentsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrdersIdShipments } from '@p4/api-sdk/react';
     *     import type { GetOrdersIdShipmentsInput, getOrdersIdShipments } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getOrdersIdShipments>>;
     *     const input: GetOrdersIdShipmentsInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetOrdersIdShipments(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_orders_id_shipments'];
    put?: never;
    /**
     * Tạo kiện hàng
     * @description Một đơn có thể tách nhiều kiện; không chia vượt số lượng đã đặt.
     *
     *     **Quyền:** `manage:Fulfillment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdShipments` |
     *     | Helper | `postOrdersIdShipments` |
     *     | Input | `PostOrdersIdShipmentsInput` |
     *     | Options | `postOrdersIdShipmentsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdShipments } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdShipmentsInput, postOrdersIdShipments } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postOrdersIdShipments>>;
     *
     *     export function useExample(input: PostOrdersIdShipmentsInput) {
     *       const mutation = usePostOrdersIdShipments();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_orders_id_shipments'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/{id}/start-processing': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Bắt đầu xử lý đơn
     * @description **Quyền:** `manage:Order`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdStartProcessing` |
     *     | Helper | `postOrdersIdStartProcessing` |
     *     | Input | `PostOrdersIdStartProcessingInput` |
     *     | Options | `postOrdersIdStartProcessingMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdStartProcessing } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdStartProcessingInput, postOrdersIdStartProcessing } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postOrdersIdStartProcessing>>;
     *
     *     export function useExample(input: PostOrdersIdStartProcessingInput) {
     *       const mutation = usePostOrdersIdStartProcessing();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_orders_id_start_processing'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/orders/mine': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Đơn hàng của tôi
     * @description **Vai trò:** user, admin.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetOrdersMine` |
     *     | Helper | `getOrdersMine` |
     *     | Input | `GetOrdersMineInput` |
     *     | Options | `getOrdersMineQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrdersMine } from '@p4/api-sdk/react';
     *     import type { GetOrdersMineInput, getOrdersMine } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getOrdersMine>>;
     *     const input: GetOrdersMineInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "status": "cancelled",
     *           "paymentStatus": "failed",
     *           "shipmentStatus": "cancelled",
     *           "createdFrom": "11111111-1111-4111-8111-111111111111",
     *           "createdTo": "11111111-1111-4111-8111-111111111111",
     *           "minTotal": 0,
     *           "maxTotal": 0
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetOrdersMine(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_orders_mine'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/pages/{slug}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem trang CMS đã xuất bản
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetPagesSlug` |
     *     | Helper | `getPagesSlug` |
     *     | Input | `GetPagesSlugInput` |
     *     | Options | `getPagesSlugQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPagesSlug } from '@p4/api-sdk/react';
     *     import type { GetPagesSlugInput, getPagesSlug } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getPagesSlug>>;
     *     const input: GetPagesSlugInput = {
     *       "params": {
     *         "path": {
     *           "slug": "ao-thun-cotton-p4"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetPagesSlug(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_pages_slug'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/payments/{id}/mock-pay': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Giả lập thanh toán (mock)
     * @description Chỉ có ngoài production.
     *
     *     **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostPaymentsIdMockPay` |
     *     | Helper | `postPaymentsIdMockPay` |
     *     | Input | `PostPaymentsIdMockPayInput` |
     *     | Options | `postPaymentsIdMockPayMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostPaymentsIdMockPay } from '@p4/api-sdk/react';
     *     import type { PostPaymentsIdMockPayInput, postPaymentsIdMockPay } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postPaymentsIdMockPay>>;
     *
     *     export function useExample(input: PostPaymentsIdMockPayInput) {
     *       const mutation = usePostPaymentsIdMockPay();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_payments_id_mock_pay'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/payments/webhook/stripe': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Webhook Stripe
     * @description Yêu cầu raw body và `Stripe-Signature`. Event trùng được bỏ qua.
     *
     *     **Xác thực bằng chữ ký Stripe**, không dùng bearer token.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Integration**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostPaymentsWebhookStripe` |
     *     | Helper | `postPaymentsWebhookStripe` |
     *     | Input | `PostPaymentsWebhookStripeInput` |
     *     | Options | `postPaymentsWebhookStripeMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostPaymentsWebhookStripe } from '@p4/api-sdk/react';
     *     import type { PostPaymentsWebhookStripeInput, postPaymentsWebhookStripe } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postPaymentsWebhookStripe>>;
     *
     *     export function useExample(input: PostPaymentsWebhookStripeInput) {
     *       const mutation = usePostPaymentsWebhookStripe();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_payments_webhook_stripe'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/policies/current': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chính sách đang hiệu lực
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetPoliciesCurrent` |
     *     | Helper | `getPoliciesCurrent` |
     *     | Input | `GetPoliciesCurrentInput` |
     *     | Options | `getPoliciesCurrentQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPoliciesCurrent } from '@p4/api-sdk/react';
     *     import type { GetPoliciesCurrentInput, getPoliciesCurrent } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getPoliciesCurrent>>;
     *     const input: GetPoliciesCurrentInput = {};
     *
     *     export function useExample() {
     *       const result = useGetPoliciesCurrent(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_policies_current'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/post-categories': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách chuyên mục bài viết
     * @description **Công khai.** Không gửi tham số phân trang thì trả toàn bộ dưới dạng mảng, không có `meta`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetPostCategories` |
     *     | Helper | `getPostCategories` |
     *     | Input | `GetPostCategoriesInput` |
     *     | Options | `getPostCategoriesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPostCategories } from '@p4/api-sdk/react';
     *     import type { GetPostCategoriesInput, getPostCategories } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getPostCategories>>;
     *     const input: GetPostCategoriesInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "name",
     *           "sortOrder": "asc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetPostCategories(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_post_categories'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/post-tags': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách thẻ bài viết
     * @description **Công khai.** Không gửi tham số phân trang thì trả toàn bộ dưới dạng mảng, không có `meta`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetPostTags` |
     *     | Helper | `getPostTags` |
     *     | Input | `GetPostTagsInput` |
     *     | Options | `getPostTagsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPostTags } from '@p4/api-sdk/react';
     *     import type { GetPostTagsInput, getPostTags } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getPostTags>>;
     *     const input: GetPostTagsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "name",
     *           "sortOrder": "asc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetPostTags(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_post_tags'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/posts': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách bài viết đã xuất bản
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetPosts` |
     *     | Helper | `getPosts` |
     *     | Input | `GetPostsInput` |
     *     | Options | `getPostsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPosts } from '@p4/api-sdk/react';
     *     import type { GetPostsInput, getPosts } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getPosts>>;
     *     const input: GetPostsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "taxonomyId": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetPosts(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_posts'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/posts/{slug}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem bài viết đã xuất bản
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetPostsSlug` |
     *     | Helper | `getPostsSlug` |
     *     | Input | `GetPostsSlugInput` |
     *     | Options | `getPostsSlugQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPostsSlug } from '@p4/api-sdk/react';
     *     import type { GetPostsSlugInput, getPostsSlug } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getPostsSlug>>;
     *     const input: GetPostsSlugInput = {
     *       "params": {
     *         "path": {
     *           "slug": "ao-thun-cotton-p4"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetPostsSlug(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_posts_slug'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/processes': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách process của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetProcesses` |
     *     | Helper | `getProcesses` |
     *     | Input | `GetProcessesInput` |
     *     | Options | `getProcessesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProcesses } from '@p4/api-sdk/react';
     *     import type { GetProcessesInput, getProcesses } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getProcesses>>;
     *     const input: GetProcessesInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetProcesses(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_processes'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/processes/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem trạng thái process
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetProcessesId` |
     *     | Helper | `getProcessesId` |
     *     | Input | `GetProcessesIdInput` |
     *     | Options | `getProcessesIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProcessesId } from '@p4/api-sdk/react';
     *     import type { GetProcessesIdInput, getProcessesId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getProcessesId>>;
     *     const input: GetProcessesIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetProcessesId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_processes_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/processes/{id}/cancel': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Huỷ process
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostProcessesIdCancel` |
     *     | Helper | `postProcessesIdCancel` |
     *     | Input | `PostProcessesIdCancelInput` |
     *     | Options | `postProcessesIdCancelMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostProcessesIdCancel } from '@p4/api-sdk/react';
     *     import type { PostProcessesIdCancelInput, postProcessesIdCancel } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postProcessesIdCancel>>;
     *
     *     export function useExample(input: PostProcessesIdCancelInput) {
     *       const mutation = usePostProcessesIdCancel();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_processes_id_cancel'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/processes/{id}/confirm': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Xác nhận áp dụng import
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostProcessesIdConfirm` |
     *     | Helper | `postProcessesIdConfirm` |
     *     | Input | `PostProcessesIdConfirmInput` |
     *     | Options | `postProcessesIdConfirmMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostProcessesIdConfirm } from '@p4/api-sdk/react';
     *     import type { PostProcessesIdConfirmInput, postProcessesIdConfirm } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postProcessesIdConfirm>>;
     *
     *     export function useExample(input: PostProcessesIdConfirmInput) {
     *       const mutation = usePostProcessesIdConfirm();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_processes_id_confirm'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/processes/{id}/download': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Tải file kết quả của process
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetProcessesIdDownload` |
     *     | Helper | `getProcessesIdDownload` |
     *     | Input | `GetProcessesIdDownloadInput` |
     *     | Options | `getProcessesIdDownloadQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProcessesIdDownload } from '@p4/api-sdk/react';
     *     import type { GetProcessesIdDownloadInput, getProcessesIdDownload } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getProcessesIdDownload>>;
     *     const input: GetProcessesIdDownloadInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetProcessesIdDownload(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_processes_id_download'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/processes/{id}/items': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Kết quả và lỗi từng dòng/từng file
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetProcessesIdItems` |
     *     | Helper | `getProcessesIdItems` |
     *     | Input | `GetProcessesIdItemsInput` |
     *     | Options | `getProcessesIdItemsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProcessesIdItems } from '@p4/api-sdk/react';
     *     import type { GetProcessesIdItemsInput, getProcessesIdItems } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getProcessesIdItems>>;
     *     const input: GetProcessesIdItemsInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         },
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "index",
     *           "sortOrder": "asc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetProcessesIdItems(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_processes_id_items'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/products': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách sản phẩm
     * @description Storefront chỉ liệt kê sản phẩm status=active có ít nhất một SKU active đủ điều kiện. Giá, size, color và availability phải khớp trên cùng SKU; không ghép điều kiện từ nhiều SKU. size được viết HOA, color viết thường. q tìm chuỗi con literal trong tên hoặc mô tả. Product.price là giá cơ sở; filter giá dùng giá SKU. Sort price/stock dùng trường Product, không phải riêng SKU khớp filter.
     *
     *     **Công khai.**
     *
     *     Dùng `useStorefrontProducts`; `useGetProducts` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetProducts` |
     *     | Helper | `getProducts` |
     *     | Input | `GetProductsInput` |
     *     | Options | `getProductsQueryOptions` |
     *     | Resource hook | `useStorefrontProducts` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useStorefrontProducts } from '@p4/api-sdk/react';
     *     import type { StorefrontProductListQuery, getProducts } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getProducts>>;
     *     const query: StorefrontProductListQuery = {
     *       "page": 1,
     *       "pageSize": 10,
     *       "sortBy": "createdAt",
     *       "sortOrder": "asc",
     *       "q": "áo",
     *       "categoryId": "11111111-1111-4111-8111-111111111111",
     *       "size": "M",
     *       "color": "black",
     *       "availability": "in_stock",
     *       "minRating": 4,
     *       "minPrice": 100000,
     *       "maxPrice": 500000,
     *       "minStock": 0,
     *       "maxStock": 100
     *     };
     *
     *     export function useExample() {
     *       const result = useStorefrontProducts(query);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_products'];
    put?: never;
    /**
     * Tạo sản phẩm
     * @description **Quyền:** `write:Catalog`.
     *
     *     Dùng `useCreateProduct`; `usePostProducts` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostProducts` |
     *     | Helper | `postProducts` |
     *     | Input | `PostProductsInput` |
     *     | Options | `postProductsMutationOptions` |
     *     | Resource hook | `useCreateProduct` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCreateProduct } from '@p4/api-sdk/react';
     *     import type { PostProductsInput, postProducts } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postProducts>>;
     *     type MutationInput = Parameters<ReturnType<typeof useCreateProduct>['mutateAsync']>[0];
     *
     *     export function useExample(body: MutationInput) {
     *       const mutation = useCreateProduct();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(body);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_products'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/products/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết sản phẩm
     * @description **Công khai.**
     *
     *     Dùng `useStorefrontProduct`; `useGetProductsId` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetProductsId` |
     *     | Helper | `getProductsId` |
     *     | Input | `GetProductsIdInput` |
     *     | Options | `getProductsIdQueryOptions` |
     *     | Resource hook | `useStorefrontProduct` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useStorefrontProduct } from '@p4/api-sdk/react';
     *     import type { GetProductsIdInput, getProductsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getProductsId>>;
     *     const input: GetProductsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useStorefrontProduct(input.params.path.id);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_products_id'];
    /**
     * Cập nhật sản phẩm
     * @description **Quyền:** `write:Catalog`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePutProductsId` |
     *     | Helper | `putProductsId` |
     *     | Input | `PutProductsIdInput` |
     *     | Options | `putProductsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutProductsId } from '@p4/api-sdk/react';
     *     import type { PutProductsIdInput, putProductsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof putProductsId>>;
     *
     *     export function useExample(input: PutProductsIdInput) {
     *       const mutation = usePutProductsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    put: operations['put_api_products_id'];
    post?: never;
    /**
     * Xoá sản phẩm
     * @description **Quyền:** `write:Catalog`.
     *
     *     Dùng `useDeleteProduct`; `useDeleteProductsId` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteProductsId` |
     *     | Helper | `deleteProductsId` |
     *     | Input | `DeleteProductsIdInput` |
     *     | Options | `deleteProductsIdMutationOptions` |
     *     | Resource hook | `useDeleteProduct` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteProduct } from '@p4/api-sdk/react';
     *     import type { DeleteProductsIdInput, deleteProductsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteProductsId>>;
     *     type MutationInput = Parameters<ReturnType<typeof useDeleteProduct>['mutateAsync']>[0];
     *
     *     export function useExample() {
     *       const mutation = useDeleteProduct();
     *       const submit = (): Promise<Response> => mutation.mutateAsync("11111111-1111-4111-8111-111111111111");
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_products_id'];
    options?: never;
    head?: never;
    /**
     * Cập nhật sản phẩm
     * @description **Quyền:** `write:Catalog`.
     *
     *     Dùng `useUpdateProduct`; `usePatchProductsId` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchProductsId` |
     *     | Helper | `patchProductsId` |
     *     | Input | `PatchProductsIdInput` |
     *     | Options | `patchProductsIdMutationOptions` |
     *     | Resource hook | `useUpdateProduct` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useUpdateProduct } from '@p4/api-sdk/react';
     *     import type { PatchProductsIdInput, patchProductsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchProductsId>>;
     *     type MutationInput = Parameters<ReturnType<typeof useUpdateProduct>['mutateAsync']>[0];
     *
     *     export function useExample(body: MutationInput['body']) {
     *       const mutation = useUpdateProduct();
     *       const submit = (): Promise<Response> => mutation.mutateAsync({ id: "11111111-1111-4111-8111-111111111111", body });
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_products_id'];
    trace?: never;
  };
  '/api/products/{id}/images': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Thêm ảnh sản phẩm
     * @description **Quyền:** `write:Catalog`.
     *
     *     Dùng `useAddProductImage`; `usePostProductsIdImages` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostProductsIdImages` |
     *     | Helper | `postProductsIdImages` |
     *     | Input | `PostProductsIdImagesInput` |
     *     | Options | `postProductsIdImagesMutationOptions` |
     *     | Resource hook | `useAddProductImage` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAddProductImage } from '@p4/api-sdk/react';
     *     import type { PostProductsIdImagesInput, postProductsIdImages } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postProductsIdImages>>;
     *     type MutationInput = Parameters<ReturnType<typeof useAddProductImage>['mutateAsync']>[0];
     *
     *     export function useExample(body: MutationInput['body']) {
     *       const mutation = useAddProductImage();
     *       const submit = (): Promise<Response> => mutation.mutateAsync({ id: "11111111-1111-4111-8111-111111111111", body });
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_products_id_images'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/products/{id}/images/{imageId}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /**
     * Xoá ảnh sản phẩm
     * @description **Quyền:** `write:Catalog`.
     *
     *     Dùng `useRemoveProductImage`; `useDeleteProductsIdImagesImageId` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteProductsIdImagesImageId` |
     *     | Helper | `deleteProductsIdImagesImageId` |
     *     | Input | `DeleteProductsIdImagesImageIdInput` |
     *     | Options | `deleteProductsIdImagesImageIdMutationOptions` |
     *     | Resource hook | `useRemoveProductImage` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useRemoveProductImage } from '@p4/api-sdk/react';
     *     import type { DeleteProductsIdImagesImageIdInput, deleteProductsIdImagesImageId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteProductsIdImagesImageId>>;
     *     type MutationInput = Parameters<ReturnType<typeof useRemoveProductImage>['mutateAsync']>[0];
     *
     *     export function useExample() {
     *       const mutation = useRemoveProductImage();
     *       const submit = (): Promise<Response> => mutation.mutateAsync({ id: "11111111-1111-4111-8111-111111111111", imageId: "11111111-1111-4111-8111-111111111111" });
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_products_id_images_imageId'];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/products/{id}/publication': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Đổi trạng thái xuất bản sản phẩm
     * @description **Quyền:** `write:Catalog`.
     *
     *     Dùng `useUpdateProductPublication`; `usePatchProductsIdPublication` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchProductsIdPublication` |
     *     | Helper | `patchProductsIdPublication` |
     *     | Input | `PatchProductsIdPublicationInput` |
     *     | Options | `patchProductsIdPublicationMutationOptions` |
     *     | Resource hook | `useUpdateProductPublication` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useUpdateProductPublication } from '@p4/api-sdk/react';
     *     import type { PatchProductsIdPublicationInput, patchProductsIdPublication } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchProductsIdPublication>>;
     *     type MutationInput = Parameters<ReturnType<typeof useUpdateProductPublication>['mutateAsync']>[0];
     *
     *     export function useExample(body: MutationInput['body']) {
     *       const mutation = useUpdateProductPublication();
     *       const submit = (): Promise<Response> => mutation.mutateAsync({ id: "11111111-1111-4111-8111-111111111111", body });
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_products_id_publication'];
    trace?: never;
  };
  '/api/products/{id}/review-summary': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Tổng hợp điểm đánh giá của sản phẩm
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetProductsIdReviewSummary` |
     *     | Helper | `getProductsIdReviewSummary` |
     *     | Input | `GetProductsIdReviewSummaryInput` |
     *     | Options | `getProductsIdReviewSummaryQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProductsIdReviewSummary } from '@p4/api-sdk/react';
     *     import type { GetProductsIdReviewSummaryInput, getProductsIdReviewSummary } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getProductsIdReviewSummary>>;
     *     const input: GetProductsIdReviewSummaryInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetProductsIdReviewSummary(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_products_id_review_summary'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/products/{id}/reviews': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách đánh giá của sản phẩm
     * @description **Công khai.** Không gửi tham số phân trang thì trả toàn bộ dưới dạng mảng, không có `meta`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetProductsIdReviews` |
     *     | Helper | `getProductsIdReviews` |
     *     | Input | `GetProductsIdReviewsInput` |
     *     | Options | `getProductsIdReviewsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProductsIdReviews } from '@p4/api-sdk/react';
     *     import type { GetProductsIdReviewsInput, getProductsIdReviews } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getProductsIdReviews>>;
     *     const input: GetProductsIdReviewsInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         },
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "rating": 5
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetProductsIdReviews(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_products_id_reviews'];
    put?: never;
    /**
     * Đánh giá sản phẩm (luồng cũ)
     * @description **Vai trò:** user, admin.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostProductsIdReviews` |
     *     | Helper | `postProductsIdReviews` |
     *     | Input | `PostProductsIdReviewsInput` |
     *     | Options | `postProductsIdReviewsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostProductsIdReviews } from '@p4/api-sdk/react';
     *     import type { PostProductsIdReviewsInput, postProductsIdReviews } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postProductsIdReviews>>;
     *
     *     export function useExample(input: PostProductsIdReviewsInput) {
     *       const mutation = usePostProductsIdReviews();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_products_id_reviews'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/products/{id}/reviews/{reviewId}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /**
     * Xoá đánh giá
     * @description **Vai trò:** user, admin.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteProductsIdReviewsReviewId` |
     *     | Helper | `deleteProductsIdReviewsReviewId` |
     *     | Input | `DeleteProductsIdReviewsReviewIdInput` |
     *     | Options | `deleteProductsIdReviewsReviewIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteProductsIdReviewsReviewId } from '@p4/api-sdk/react';
     *     import type { DeleteProductsIdReviewsReviewIdInput, deleteProductsIdReviewsReviewId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteProductsIdReviewsReviewId>>;
     *
     *     export function useExample(input: DeleteProductsIdReviewsReviewIdInput) {
     *       const mutation = useDeleteProductsIdReviewsReviewId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_products_id_reviews_reviewId'];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/products/{id}/variants': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách SKU đang bán của sản phẩm
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetProductsIdVariants` |
     *     | Helper | `getProductsIdVariants` |
     *     | Input | `GetProductsIdVariantsInput` |
     *     | Options | `getProductsIdVariantsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProductsIdVariants } from '@p4/api-sdk/react';
     *     import type { GetProductsIdVariantsInput, getProductsIdVariants } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getProductsIdVariants>>;
     *     const input: GetProductsIdVariantsInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetProductsIdVariants(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_products_id_variants'];
    put?: never;
    /**
     * Tạo SKU
     * @description **Quyền:** `write:Catalog`.
     *
     *     Dùng `useCreateProductVariant`; `usePostProductsIdVariants` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostProductsIdVariants` |
     *     | Helper | `postProductsIdVariants` |
     *     | Input | `PostProductsIdVariantsInput` |
     *     | Options | `postProductsIdVariantsMutationOptions` |
     *     | Resource hook | `useCreateProductVariant` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCreateProductVariant } from '@p4/api-sdk/react';
     *     import type { PostProductsIdVariantsInput, postProductsIdVariants } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postProductsIdVariants>>;
     *     type MutationInput = Parameters<ReturnType<typeof useCreateProductVariant>['mutateAsync']>[0];
     *
     *     export function useExample(body: MutationInput['body']) {
     *       const mutation = useCreateProductVariant();
     *       const submit = (): Promise<Response> => mutation.mutateAsync({ id: "11111111-1111-4111-8111-111111111111", body });
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_products_id_variants'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/products/{id}/variants/{variantId}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Cập nhật SKU
     * @description Không nhận `stock`, `onHand`, `reserved`: tồn kho chỉ đổi qua ledger ở nhóm inventory.
     *
     *     **Quyền:** `write:Catalog`.
     *
     *     Dùng `useUpdateProductVariant`; `usePatchProductsIdVariantsVariantId` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchProductsIdVariantsVariantId` |
     *     | Helper | `patchProductsIdVariantsVariantId` |
     *     | Input | `PatchProductsIdVariantsVariantIdInput` |
     *     | Options | `patchProductsIdVariantsVariantIdMutationOptions` |
     *     | Resource hook | `useUpdateProductVariant` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useUpdateProductVariant } from '@p4/api-sdk/react';
     *     import type { PatchProductsIdVariantsVariantIdInput, patchProductsIdVariantsVariantId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchProductsIdVariantsVariantId>>;
     *     type MutationInput = Parameters<ReturnType<typeof useUpdateProductVariant>['mutateAsync']>[0];
     *
     *     export function useExample(body: MutationInput['body']) {
     *       const mutation = useUpdateProductVariant();
     *       const submit = (): Promise<Response> => mutation.mutateAsync({ id: "11111111-1111-4111-8111-111111111111", variantId: "11111111-1111-4111-8111-111111111111", body });
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_products_id_variants_variantId'];
    trace?: never;
  };
  '/api/products/{id}/variants/{variantId}/images': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Gán ảnh cho SKU
     * @description **Quyền:** `write:Catalog`.
     *
     *     Dùng `useUpdateProductVariantImages`; `usePatchProductsIdVariantsVariantIdImages` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchProductsIdVariantsVariantIdImages` |
     *     | Helper | `patchProductsIdVariantsVariantIdImages` |
     *     | Input | `PatchProductsIdVariantsVariantIdImagesInput` |
     *     | Options | `patchProductsIdVariantsVariantIdImagesMutationOptions` |
     *     | Resource hook | `useUpdateProductVariantImages` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useUpdateProductVariantImages } from '@p4/api-sdk/react';
     *     import type { PatchProductsIdVariantsVariantIdImagesInput, patchProductsIdVariantsVariantIdImages } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchProductsIdVariantsVariantIdImages>>;
     *     type MutationInput = Parameters<ReturnType<typeof useUpdateProductVariantImages>['mutateAsync']>[0];
     *
     *     export function useExample(body: MutationInput['body']) {
     *       const mutation = useUpdateProductVariantImages();
     *       const submit = (): Promise<Response> => mutation.mutateAsync({ id: "11111111-1111-4111-8111-111111111111", variantId: "11111111-1111-4111-8111-111111111111", body });
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_products_id_variants_variantId_images'];
    trace?: never;
  };
  '/api/products/by-slug/{slug}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Xem sản phẩm theo slug
     * @description Slug cũ được chuyển sang sản phẩm hiện tại qua bản ghi redirect.
     *
     *     **Công khai.**
     *
     *     Dùng `useProductBySlug`; `useGetProductsBySlugSlug` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetProductsBySlugSlug` |
     *     | Helper | `getProductsBySlugSlug` |
     *     | Input | `GetProductsBySlugSlugInput` |
     *     | Options | `getProductsBySlugSlugQueryOptions` |
     *     | Resource hook | `useProductBySlug` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useProductBySlug } from '@p4/api-sdk/react';
     *     import type { GetProductsBySlugSlugInput, getProductsBySlugSlug } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getProductsBySlugSlug>>;
     *     const input: GetProductsBySlugSlugInput = {
     *       "params": {
     *         "path": {
     *           "slug": "ao-thun-cotton-p4"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useProductBySlug(input.params.path.slug);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_products_by_slug_slug'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/products/facets': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Bộ lọc khả dụng của sản phẩm
     * @description Mỗi nhóm bỏ qua filter của chính nó: `sizes` bỏ `size`, `colors` bỏ `color`, `categories` bỏ `categoryId`, `range.minPrice/maxPrice` bỏ `minPrice`/`maxPrice`; các filter khác vẫn áp dụng và filter variant phải khớp trên cùng một variant active. `range.total` đếm sản phẩm khớp mọi filter (kể cả giá), bằng `meta.total` của `GET /api/products` cùng query. Giá trị `default` (variant không có size/màu thật) không được liệt kê. Một request đủ cho cả bộ lọc.
     *
     *     **Công khai.**
     *
     *     Dùng `useStorefrontProductFacets`; `useGetProductsFacets` là hook sinh tự động mức thấp.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetProductsFacets` |
     *     | Helper | `getProductsFacets` |
     *     | Input | `GetProductsFacetsInput` |
     *     | Options | `getProductsFacetsQueryOptions` |
     *     | Resource hook | `useStorefrontProductFacets` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useStorefrontProductFacets } from '@p4/api-sdk/react';
     *     import type { StorefrontProductFacetsQuery, getProductsFacets } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getProductsFacets>>;
     *     const query: StorefrontProductFacetsQuery = {
     *       "page": 1,
     *       "pageSize": 10,
     *       "sortBy": "createdAt",
     *       "sortOrder": "asc",
     *       "q": "áo",
     *       "categoryId": "11111111-1111-4111-8111-111111111111",
     *       "size": "M",
     *       "color": "black",
     *       "availability": "in_stock",
     *       "minRating": 4,
     *       "minPrice": 100000,
     *       "maxPrice": 500000,
     *       "minStock": 0,
     *       "maxStock": 100
     *     };
     *
     *     export function useExample() {
     *       const result = useStorefrontProductFacets(query);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_products_facets'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/refunds': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách hoàn tiền
     * @description **Quyền:** `read:Refund`. Không gửi tham số phân trang thì trả toàn bộ dưới dạng mảng, không có `meta`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetRefunds` |
     *     | Helper | `getRefunds` |
     *     | Input | `GetRefundsInput` |
     *     | Options | `getRefundsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetRefunds } from '@p4/api-sdk/react';
     *     import type { GetRefundsInput, getRefunds } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getRefunds>>;
     *     const input: GetRefundsInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "orderId": "11111111-1111-4111-8111-111111111111",
     *           "status": "completed",
     *           "minAmount": 0,
     *           "maxAmount": 0,
     *           "createdFrom": "11111111-1111-4111-8111-111111111111",
     *           "createdTo": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetRefunds(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_refunds'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/refunds/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết hoàn tiền
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetRefundsId` |
     *     | Helper | `getRefundsId` |
     *     | Input | `GetRefundsIdInput` |
     *     | Options | `getRefundsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetRefundsId } from '@p4/api-sdk/react';
     *     import type { GetRefundsIdInput, getRefundsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getRefundsId>>;
     *     const input: GetRefundsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetRefundsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_refunds_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/returns/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết yêu cầu trả hàng
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetReturnsId` |
     *     | Helper | `getReturnsId` |
     *     | Input | `GetReturnsIdInput` |
     *     | Options | `getReturnsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetReturnsId } from '@p4/api-sdk/react';
     *     import type { GetReturnsIdInput, getReturnsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getReturnsId>>;
     *     const input: GetReturnsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetReturnsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_returns_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/returns/{id}/approve': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Duyệt trả hàng
     * @description **Quyền:** `manage:Return`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostReturnsIdApprove` |
     *     | Helper | `postReturnsIdApprove` |
     *     | Input | `PostReturnsIdApproveInput` |
     *     | Options | `postReturnsIdApproveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdApprove } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdApproveInput, postReturnsIdApprove } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postReturnsIdApprove>>;
     *
     *     export function useExample(input: PostReturnsIdApproveInput) {
     *       const mutation = usePostReturnsIdApprove();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_returns_id_approve'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/returns/{id}/complete': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Hoàn tất trả hàng
     * @description **Quyền:** `manage:Return`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostReturnsIdComplete` |
     *     | Helper | `postReturnsIdComplete` |
     *     | Input | `PostReturnsIdCompleteInput` |
     *     | Options | `postReturnsIdCompleteMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdComplete } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdCompleteInput, postReturnsIdComplete } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postReturnsIdComplete>>;
     *
     *     export function useExample(input: PostReturnsIdCompleteInput) {
     *       const mutation = usePostReturnsIdComplete();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_returns_id_complete'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/returns/{id}/in-transit': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đánh dấu hàng trả đang về
     * @description **Quyền:** `manage:Return`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostReturnsIdInTransit` |
     *     | Helper | `postReturnsIdInTransit` |
     *     | Input | `PostReturnsIdInTransitInput` |
     *     | Options | `postReturnsIdInTransitMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdInTransit } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdInTransitInput, postReturnsIdInTransit } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postReturnsIdInTransit>>;
     *
     *     export function useExample(input: PostReturnsIdInTransitInput) {
     *       const mutation = usePostReturnsIdInTransit();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_returns_id_in_transit'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/returns/{id}/inspect': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Kiểm tra hàng trả
     * @description Chỉ số lượng `saleableQuantity` được cộng lại tồn kho.
     *
     *     **Quyền:** `manage:Return`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostReturnsIdInspect` |
     *     | Helper | `postReturnsIdInspect` |
     *     | Input | `PostReturnsIdInspectInput` |
     *     | Options | `postReturnsIdInspectMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdInspect } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdInspectInput, postReturnsIdInspect } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postReturnsIdInspect>>;
     *
     *     export function useExample(input: PostReturnsIdInspectInput) {
     *       const mutation = usePostReturnsIdInspect();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_returns_id_inspect'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/returns/{id}/receive': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đánh dấu đã nhận hàng trả
     * @description **Quyền:** `manage:Return`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostReturnsIdReceive` |
     *     | Helper | `postReturnsIdReceive` |
     *     | Input | `PostReturnsIdReceiveInput` |
     *     | Options | `postReturnsIdReceiveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdReceive } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdReceiveInput, postReturnsIdReceive } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postReturnsIdReceive>>;
     *
     *     export function useExample(input: PostReturnsIdReceiveInput) {
     *       const mutation = usePostReturnsIdReceive();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_returns_id_receive'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/returns/{id}/reject': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Từ chối trả hàng
     * @description **Quyền:** `manage:Return`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostReturnsIdReject` |
     *     | Helper | `postReturnsIdReject` |
     *     | Input | `PostReturnsIdRejectInput` |
     *     | Options | `postReturnsIdRejectMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdReject } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdRejectInput, postReturnsIdReject } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postReturnsIdReject>>;
     *
     *     export function useExample(input: PostReturnsIdRejectInput) {
     *       const mutation = usePostReturnsIdReject();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_returns_id_reject'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/returns/mine': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Yêu cầu trả hàng của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetReturnsMine` |
     *     | Helper | `getReturnsMine` |
     *     | Input | `GetReturnsMineInput` |
     *     | Options | `getReturnsMineQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetReturnsMine } from '@p4/api-sdk/react';
     *     import type { GetReturnsMineInput, getReturnsMine } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getReturnsMine>>;
     *     const input: GetReturnsMineInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "status": "approved",
     *           "orderId": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetReturnsMine(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_returns_mine'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/reviews/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    /**
     * Sửa đánh giá của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchReviewsId` |
     *     | Helper | `patchReviewsId` |
     *     | Input | `PatchReviewsIdInput` |
     *     | Options | `patchReviewsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchReviewsId } from '@p4/api-sdk/react';
     *     import type { PatchReviewsIdInput, patchReviewsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof patchReviewsId>>;
     *
     *     export function useExample(input: PatchReviewsIdInput) {
     *       const mutation = usePatchReviewsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    patch: operations['patch_api_reviews_id'];
    trace?: never;
  };
  '/api/reviews/{id}/moderation': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Kiểm duyệt đánh giá
     * @description **Quyền:** `moderate:Review`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostReviewsIdModeration` |
     *     | Helper | `postReviewsIdModeration` |
     *     | Input | `PostReviewsIdModerationInput` |
     *     | Options | `postReviewsIdModerationMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReviewsIdModeration } from '@p4/api-sdk/react';
     *     import type { PostReviewsIdModerationInput, postReviewsIdModeration } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postReviewsIdModeration>>;
     *
     *     export function useExample(input: PostReviewsIdModerationInput) {
     *       const mutation = usePostReviewsIdModeration();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_reviews_id_moderation'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/reviews/{id}/reply': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /**
     * Phản hồi đánh giá
     * @description **Quyền:** `reply:Review`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePutReviewsIdReply` |
     *     | Helper | `putReviewsIdReply` |
     *     | Input | `PutReviewsIdReplyInput` |
     *     | Options | `putReviewsIdReplyMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutReviewsIdReply } from '@p4/api-sdk/react';
     *     import type { PutReviewsIdReplyInput, putReviewsIdReply } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof putReviewsIdReply>>;
     *
     *     export function useExample(input: PutReviewsIdReplyInput) {
     *       const mutation = usePutReviewsIdReply();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    put: operations['put_api_reviews_id_reply'];
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/reviews/{id}/reports': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Báo cáo đánh giá vi phạm
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostReviewsIdReports` |
     *     | Helper | `postReviewsIdReports` |
     *     | Input | `PostReviewsIdReportsInput` |
     *     | Options | `postReviewsIdReportsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReviewsIdReports } from '@p4/api-sdk/react';
     *     import type { PostReviewsIdReportsInput, postReviewsIdReports } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postReviewsIdReports>>;
     *
     *     export function useExample(input: PostReviewsIdReportsInput) {
     *       const mutation = usePostReviewsIdReports();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_reviews_id_reports'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/search/suggestions': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Gợi ý tìm kiếm
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetSearchSuggestions` |
     *     | Helper | `getSearchSuggestions` |
     *     | Input | `GetSearchSuggestionsInput` |
     *     | Options | `getSearchSuggestionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetSearchSuggestions } from '@p4/api-sdk/react';
     *     import type { GetSearchSuggestionsInput, getSearchSuggestions } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getSearchSuggestions>>;
     *     const input: GetSearchSuggestionsInput = {
     *       "params": {
     *         "query": {
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetSearchSuggestions(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_search_suggestions'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shipments/{id}/cancel': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Huỷ kiện hàng
     * @description **Quyền:** `manage:Fulfillment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostShipmentsIdCancel` |
     *     | Helper | `postShipmentsIdCancel` |
     *     | Input | `PostShipmentsIdCancelInput` |
     *     | Options | `postShipmentsIdCancelMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdCancel } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdCancelInput, postShipmentsIdCancel } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postShipmentsIdCancel>>;
     *
     *     export function useExample(input: PostShipmentsIdCancelInput) {
     *       const mutation = usePostShipmentsIdCancel();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_shipments_id_cancel'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shipments/{id}/deliver': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đánh dấu đã giao
     * @description Với COD, giao xong chưa đồng nghĩa đã thu tiền; xác nhận riêng qua `cod-collection`.
     *
     *     **Quyền:** `manage:Fulfillment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostShipmentsIdDeliver` |
     *     | Helper | `postShipmentsIdDeliver` |
     *     | Input | `PostShipmentsIdDeliverInput` |
     *     | Options | `postShipmentsIdDeliverMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdDeliver } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdDeliverInput, postShipmentsIdDeliver } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postShipmentsIdDeliver>>;
     *
     *     export function useExample(input: PostShipmentsIdDeliverInput) {
     *       const mutation = usePostShipmentsIdDeliver();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_shipments_id_deliver'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shipments/{id}/events': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Lịch sử trạng thái kiện hàng
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetShipmentsIdEvents` |
     *     | Helper | `getShipmentsIdEvents` |
     *     | Input | `GetShipmentsIdEventsInput` |
     *     | Options | `getShipmentsIdEventsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetShipmentsIdEvents } from '@p4/api-sdk/react';
     *     import type { GetShipmentsIdEventsInput, getShipmentsIdEvents } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getShipmentsIdEvents>>;
     *     const input: GetShipmentsIdEventsInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetShipmentsIdEvents(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_shipments_id_events'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shipments/{id}/fail': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đánh dấu giao thất bại
     * @description **Quyền:** `manage:Fulfillment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostShipmentsIdFail` |
     *     | Helper | `postShipmentsIdFail` |
     *     | Input | `PostShipmentsIdFailInput` |
     *     | Options | `postShipmentsIdFailMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdFail } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdFailInput, postShipmentsIdFail } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postShipmentsIdFail>>;
     *
     *     export function useExample(input: PostShipmentsIdFailInput) {
     *       const mutation = usePostShipmentsIdFail();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_shipments_id_fail'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shipments/{id}/handover': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Bàn giao cho đơn vị vận chuyển
     * @description **Quyền:** `manage:Fulfillment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostShipmentsIdHandover` |
     *     | Helper | `postShipmentsIdHandover` |
     *     | Input | `PostShipmentsIdHandoverInput` |
     *     | Options | `postShipmentsIdHandoverMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdHandover } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdHandoverInput, postShipmentsIdHandover } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postShipmentsIdHandover>>;
     *
     *     export function useExample(input: PostShipmentsIdHandoverInput) {
     *       const mutation = usePostShipmentsIdHandover();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_shipments_id_handover'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shipments/{id}/lose': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đánh dấu thất lạc
     * @description **Quyền:** `manage:Fulfillment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostShipmentsIdLose` |
     *     | Helper | `postShipmentsIdLose` |
     *     | Input | `PostShipmentsIdLoseInput` |
     *     | Options | `postShipmentsIdLoseMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdLose } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdLoseInput, postShipmentsIdLose } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postShipmentsIdLose>>;
     *
     *     export function useExample(input: PostShipmentsIdLoseInput) {
     *       const mutation = usePostShipmentsIdLose();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_shipments_id_lose'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shipments/{id}/out-for-delivery': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đánh dấu đang giao
     * @description **Quyền:** `manage:Fulfillment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostShipmentsIdOutForDelivery` |
     *     | Helper | `postShipmentsIdOutForDelivery` |
     *     | Input | `PostShipmentsIdOutForDeliveryInput` |
     *     | Options | `postShipmentsIdOutForDeliveryMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdOutForDelivery } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdOutForDeliveryInput, postShipmentsIdOutForDelivery } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postShipmentsIdOutForDelivery>>;
     *
     *     export function useExample(input: PostShipmentsIdOutForDeliveryInput) {
     *       const mutation = usePostShipmentsIdOutForDelivery();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_shipments_id_out_for_delivery'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shipments/{id}/pack': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đóng gói kiện hàng
     * @description **Quyền:** `manage:Fulfillment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostShipmentsIdPack` |
     *     | Helper | `postShipmentsIdPack` |
     *     | Input | `PostShipmentsIdPackInput` |
     *     | Options | `postShipmentsIdPackMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdPack } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdPackInput, postShipmentsIdPack } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postShipmentsIdPack>>;
     *
     *     export function useExample(input: PostShipmentsIdPackInput) {
     *       const mutation = usePostShipmentsIdPack();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_shipments_id_pack'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shipments/{id}/ready': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đánh dấu sẵn sàng giao
     * @description **Quyền:** `manage:Fulfillment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostShipmentsIdReady` |
     *     | Helper | `postShipmentsIdReady` |
     *     | Input | `PostShipmentsIdReadyInput` |
     *     | Options | `postShipmentsIdReadyMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdReady } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdReadyInput, postShipmentsIdReady } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postShipmentsIdReady>>;
     *
     *     export function useExample(input: PostShipmentsIdReadyInput) {
     *       const mutation = usePostShipmentsIdReady();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_shipments_id_ready'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shipments/{id}/return': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đánh dấu hoàn về
     * @description **Quyền:** `manage:Fulfillment`.
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Admin**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostShipmentsIdReturn` |
     *     | Helper | `postShipmentsIdReturn` |
     *     | Input | `PostShipmentsIdReturnInput` |
     *     | Options | `postShipmentsIdReturnMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdReturn } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdReturnInput, postShipmentsIdReturn } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postShipmentsIdReturn>>;
     *
     *     export function useExample(input: PostShipmentsIdReturnInput) {
     *       const mutation = usePostShipmentsIdReturn();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_shipments_id_return'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shipping/quotes': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tính phí vận chuyển
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostShippingQuotes` |
     *     | Helper | `postShippingQuotes` |
     *     | Input | `PostShippingQuotesInput` |
     *     | Options | `postShippingQuotesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShippingQuotes } from '@p4/api-sdk/react';
     *     import type { PostShippingQuotesInput, postShippingQuotes } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postShippingQuotes>>;
     *
     *     export function useExample(input: PostShippingQuotesInput) {
     *       const mutation = usePostShippingQuotes();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_shipping_quotes'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/shop/config': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Cấu hình shop công khai
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetShopConfig` |
     *     | Helper | `getShopConfig` |
     *     | Input | `GetShopConfigInput` |
     *     | Options | `getShopConfigQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetShopConfig } from '@p4/api-sdk/react';
     *     import type { GetShopConfigInput, getShopConfig } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getShopConfig>>;
     *     const input: GetShopConfigInput = {};
     *
     *     export function useExample() {
     *       const result = useGetShopConfig(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_shop_config'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/staff/invitations/accept': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Chấp nhận lời mời nhân viên
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostStaffInvitationsAccept` |
     *     | Helper | `postStaffInvitationsAccept` |
     *     | Input | `PostStaffInvitationsAcceptInput` |
     *     | Options | `postStaffInvitationsAcceptMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostStaffInvitationsAccept } from '@p4/api-sdk/react';
     *     import type { PostStaffInvitationsAcceptInput, postStaffInvitationsAccept } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postStaffInvitationsAccept>>;
     *
     *     export function useExample(input: PostStaffInvitationsAcceptInput) {
     *       const mutation = usePostStaffInvitationsAccept();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_staff_invitations_accept'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/stock-alert-subscriptions': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đăng ký báo còn hàng
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostStockAlertSubscriptions` |
     *     | Helper | `postStockAlertSubscriptions` |
     *     | Input | `PostStockAlertSubscriptionsInput` |
     *     | Options | `postStockAlertSubscriptionsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostStockAlertSubscriptions } from '@p4/api-sdk/react';
     *     import type { PostStockAlertSubscriptionsInput, postStockAlertSubscriptions } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postStockAlertSubscriptions>>;
     *
     *     export function useExample(input: PostStockAlertSubscriptionsInput) {
     *       const mutation = usePostStockAlertSubscriptions();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_stock_alert_subscriptions'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/stock-alert-subscriptions/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    post?: never;
    /**
     * Huỷ đăng ký báo còn hàng
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteStockAlertSubscriptionsId` |
     *     | Helper | `deleteStockAlertSubscriptionsId` |
     *     | Input | `DeleteStockAlertSubscriptionsIdInput` |
     *     | Options | `deleteStockAlertSubscriptionsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteStockAlertSubscriptionsId } from '@p4/api-sdk/react';
     *     import type { DeleteStockAlertSubscriptionsIdInput, deleteStockAlertSubscriptionsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteStockAlertSubscriptionsId>>;
     *
     *     export function useExample(input: DeleteStockAlertSubscriptionsIdInput) {
     *       const mutation = useDeleteStockAlertSubscriptionsId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_stock_alert_subscriptions_id'];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/stock-alert-subscriptions/mine': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Đăng ký báo còn hàng của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetStockAlertSubscriptionsMine` |
     *     | Helper | `getStockAlertSubscriptionsMine` |
     *     | Input | `GetStockAlertSubscriptionsMineInput` |
     *     | Options | `getStockAlertSubscriptionsMineQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetStockAlertSubscriptionsMine } from '@p4/api-sdk/react';
     *     import type { GetStockAlertSubscriptionsMineInput, getStockAlertSubscriptionsMine } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getStockAlertSubscriptionsMine>>;
     *     const input: GetStockAlertSubscriptionsMineInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetStockAlertSubscriptionsMine(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_stock_alert_subscriptions_mine'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/storefront/home': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Dữ liệu trang chủ Storefront
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetStorefrontHome` |
     *     | Helper | `getStorefrontHome` |
     *     | Input | `GetStorefrontHomeInput` |
     *     | Options | `getStorefrontHomeQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetStorefrontHome } from '@p4/api-sdk/react';
     *     import type { GetStorefrontHomeInput, getStorefrontHome } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getStorefrontHome>>;
     *     const input: GetStorefrontHomeInput = {};
     *
     *     export function useExample() {
     *       const result = useGetStorefrontHome(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_storefront_home'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/support/tickets': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Tạo ticket hỗ trợ
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostSupportTickets` |
     *     | Helper | `postSupportTickets` |
     *     | Input | `PostSupportTicketsInput` |
     *     | Options | `postSupportTicketsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostSupportTickets } from '@p4/api-sdk/react';
     *     import type { PostSupportTicketsInput, postSupportTickets } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postSupportTickets>>;
     *
     *     export function useExample(input: PostSupportTicketsInput) {
     *       const mutation = usePostSupportTickets();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_support_tickets'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/support/tickets/{id}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Chi tiết ticket
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetSupportTicketsId` |
     *     | Helper | `getSupportTicketsId` |
     *     | Input | `GetSupportTicketsIdInput` |
     *     | Options | `getSupportTicketsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetSupportTicketsId } from '@p4/api-sdk/react';
     *     import type { GetSupportTicketsIdInput, getSupportTicketsId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getSupportTicketsId>>;
     *     const input: GetSupportTicketsIdInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetSupportTicketsId(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_support_tickets_id'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/support/tickets/{id}/close': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    put?: never;
    /**
     * Đóng ticket
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostSupportTicketsIdClose` |
     *     | Helper | `postSupportTicketsIdClose` |
     *     | Input | `PostSupportTicketsIdCloseInput` |
     *     | Options | `postSupportTicketsIdCloseMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostSupportTicketsIdClose } from '@p4/api-sdk/react';
     *     import type { PostSupportTicketsIdCloseInput, postSupportTicketsIdClose } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postSupportTicketsIdClose>>;
     *
     *     export function useExample(input: PostSupportTicketsIdCloseInput) {
     *       const mutation = usePostSupportTicketsIdClose();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_support_tickets_id_close'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/support/tickets/{id}/messages': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Tin nhắn của ticket
     * @description Khách không thấy ghi chú nội bộ.
     *
     *     **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetSupportTicketsIdMessages` |
     *     | Helper | `getSupportTicketsIdMessages` |
     *     | Input | `GetSupportTicketsIdMessagesInput` |
     *     | Options | `getSupportTicketsIdMessagesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetSupportTicketsIdMessages } from '@p4/api-sdk/react';
     *     import type { GetSupportTicketsIdMessagesInput, getSupportTicketsIdMessages } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getSupportTicketsIdMessages>>;
     *     const input: GetSupportTicketsIdMessagesInput = {
     *       "params": {
     *         "path": {
     *           "id": "11111111-1111-4111-8111-111111111111"
     *         },
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "asc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetSupportTicketsIdMessages(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_support_tickets_id_messages'];
    put?: never;
    /**
     * Gửi tin nhắn vào ticket
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostSupportTicketsIdMessages` |
     *     | Helper | `postSupportTicketsIdMessages` |
     *     | Input | `PostSupportTicketsIdMessagesInput` |
     *     | Options | `postSupportTicketsIdMessagesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostSupportTicketsIdMessages } from '@p4/api-sdk/react';
     *     import type { PostSupportTicketsIdMessagesInput, postSupportTicketsIdMessages } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof postSupportTicketsIdMessages>>;
     *
     *     export function useExample(input: PostSupportTicketsIdMessagesInput) {
     *       const mutation = usePostSupportTicketsIdMessages();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    post: operations['post_api_support_tickets_id_messages'];
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/support/tickets/mine': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Ticket của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetSupportTicketsMine` |
     *     | Helper | `getSupportTicketsMine` |
     *     | Input | `GetSupportTicketsMineInput` |
     *     | Options | `getSupportTicketsMineQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetSupportTicketsMine } from '@p4/api-sdk/react';
     *     import type { GetSupportTicketsMineInput, getSupportTicketsMine } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getSupportTicketsMine>>;
     *     const input: GetSupportTicketsMineInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo",
     *           "status": "closed",
     *           "category": "order",
     *           "assigneeId": "11111111-1111-4111-8111-111111111111",
     *           "orderId": "11111111-1111-4111-8111-111111111111"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetSupportTicketsMine(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_support_tickets_mine'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/wishlist': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Danh sách yêu thích của tôi
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetWishlist` |
     *     | Helper | `getWishlist` |
     *     | Input | `GetWishlistInput` |
     *     | Options | `getWishlistQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetWishlist } from '@p4/api-sdk/react';
     *     import type { GetWishlistInput, getWishlist } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getWishlist>>;
     *     const input: GetWishlistInput = {
     *       "params": {
     *         "query": {
     *           "page": 1,
     *           "pageSize": 10,
     *           "sortBy": "createdAt",
     *           "sortOrder": "desc",
     *           "q": "áo"
     *         }
     *       }
     *     };
     *
     *     export function useExample() {
     *       const result = useGetWishlist(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_api_wishlist'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/api/wishlist/items/{productId}': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    get?: never;
    /**
     * Thêm sản phẩm vào yêu thích
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePutWishlistItemsProductId` |
     *     | Helper | `putWishlistItemsProductId` |
     *     | Input | `PutWishlistItemsProductIdInput` |
     *     | Options | `putWishlistItemsProductIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutWishlistItemsProductId } from '@p4/api-sdk/react';
     *     import type { PutWishlistItemsProductIdInput, putWishlistItemsProductId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof putWishlistItemsProductId>>;
     *
     *     export function useExample(input: PutWishlistItemsProductIdInput) {
     *       const mutation = usePutWishlistItemsProductId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    put: operations['put_api_wishlist_items_productId'];
    post?: never;
    /**
     * Bỏ sản phẩm khỏi yêu thích
     * @description **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteWishlistItemsProductId` |
     *     | Helper | `deleteWishlistItemsProductId` |
     *     | Input | `DeleteWishlistItemsProductIdInput` |
     *     | Options | `deleteWishlistItemsProductIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteWishlistItemsProductId } from '@p4/api-sdk/react';
     *     import type { DeleteWishlistItemsProductIdInput, deleteWishlistItemsProductId } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof deleteWishlistItemsProductId>>;
     *
     *     export function useExample(input: DeleteWishlistItemsProductIdInput) {
     *       const mutation = useDeleteWishlistItemsProductId();
     *       const submit = (): Promise<Response> => mutation.mutateAsync(input);
     *       return { ...mutation, submit };
     *     }
     *     ```
     */
    delete: operations['delete_api_wishlist_items_productId'];
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/health': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Kiểm tra sức khoẻ service
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Operations**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetHealth` |
     *     | Helper | `getHealth` |
     *     | Input | `GetHealthInput` |
     *     | Options | `getHealthQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetHealth } from '@p4/api-sdk/react';
     *     import type { GetHealthInput, getHealth } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getHealth>>;
     *     const input: GetHealthInput = {};
     *
     *     export function useExample() {
     *       const result = useGetHealth(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_health'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/health/live': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Liveness probe
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Operations**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetHealthLive` |
     *     | Helper | `getHealthLive` |
     *     | Input | `GetHealthLiveInput` |
     *     | Options | `getHealthLiveQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetHealthLive } from '@p4/api-sdk/react';
     *     import type { GetHealthLiveInput, getHealthLive } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getHealthLive>>;
     *     const input: GetHealthLiveInput = {};
     *
     *     export function useExample() {
     *       const result = useGetHealthLive(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_health_live'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
  '/health/ready': {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    /**
     * Readiness probe (kiểm tra kết nối DB)
     * @description **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Operations**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetHealthReady` |
     *     | Helper | `getHealthReady` |
     *     | Input | `GetHealthReadyInput` |
     *     | Options | `getHealthReadyQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper/input từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetHealthReady } from '@p4/api-sdk/react';
     *     import type { GetHealthReadyInput, getHealthReady } from '@p4/api-sdk/shared';
     *
     *     type Response = Awaited<ReturnType<typeof getHealthReady>>;
     *     const input: GetHealthReadyInput = {};
     *
     *     export function useExample() {
     *       const result = useGetHealthReady(input);
     *       const response: Response | undefined = result.data;
     *       // response?.data: dữ liệu; response?.meta: phân trang nếu operation có meta.
     *       return { ...result, response };
     *     }
     *     ```
     */
    get: operations['get_health_ready'];
    put?: never;
    post?: never;
    delete?: never;
    options?: never;
    head?: never;
    patch?: never;
    trace?: never;
  };
}

export type webhooks = Record<string, never>;

export interface components {
  schemas: {
    AbilityRule: {
      action:
        | 'read'
        | 'write'
        | 'manage'
        | 'publish'
        | 'moderate'
        | 'reply'
        | 'export'
        | '*'
        | ('*' | 'export' | 'manage' | 'moderate' | 'publish' | 'read' | 'reply' | 'write')[];
      conditions?: {
        [key: string]: components['schemas']['JsonValue'];
      };
      inverted?: boolean;
      subject:
        | 'System'
        | 'Staff'
        | 'Customer'
        | 'AuditLog'
        | 'Catalog'
        | 'Inventory'
        | 'Settings'
        | 'Promotion'
        | 'Order'
        | 'Payment'
        | 'Fulfillment'
        | 'Return'
        | 'Refund'
        | 'Review'
        | 'Content'
        | 'Support'
        | 'Notification'
        | 'Report'
        | 'all'
        | (
            | 'AuditLog'
            | 'Catalog'
            | 'Content'
            | 'Customer'
            | 'Fulfillment'
            | 'Inventory'
            | 'Notification'
            | 'Order'
            | 'Payment'
            | 'Promotion'
            | 'Refund'
            | 'Report'
            | 'Return'
            | 'Review'
            | 'Settings'
            | 'Staff'
            | 'Support'
            | 'System'
            | 'all'
          )[];
    };
    /** @enum {string} */
    AccountStatus: 'active' | 'blocked' | 'closed';
    Address: {
      city: string;
      fullName: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      isDefault: boolean;
      line1: string;
      phone: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
    };
    ApiError: {
      /** @description Mã lỗi nghiệp vụ ổn định nếu có. */
      code?: string;
      /** @description Map tên field (có thể là đường dẫn lồng như variants.create.0.price) tới mảng thông báo string[] khi validation lỗi. Các lỗi nghiệp vụ khác có thể chứa metadata khác; SDK ánh xạ mảng thông báo vào ApiSdkError.fieldErrors. */
      extensions?: {
        [key: string]: unknown;
      };
      /** @description Thông báo lỗi để hiển thị; dùng getErrorMessage(error, fallback) trong SDK. */
      message: string;
    };
    Auth_Account: {
      accessToken?: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      accessTokenExpiresAt?: string;
      accountId: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      readonly id: string;
      idToken?: string;
      password?: string;
      providerId: string;
      refreshToken?: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      refreshTokenExpiresAt?: string;
      scope?: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      updatedAt: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
    };
    Auth_Session: {
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      expiresAt: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      readonly id: string;
      ipAddress?: string;
      token: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      updatedAt: string;
      userAgent?: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
    };
    Auth_User: {
      /** @default active */
      readonly accountStatus: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      email: string;
      /** @default false */
      readonly emailVerified: boolean;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      readonly id: string;
      image?: string;
      name: string;
      /** @default user */
      readonly role: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      updatedAt: string;
    };
    Auth_Verification: {
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      expiresAt: string;
      readonly id: string;
      identifier: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      updatedAt: string;
      value: string;
    };
    CancellationRequest: {
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      items: components['schemas']['OrderQuantityInput'][];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string;
      reason: string;
      resolution: string | null;
      /** @enum {string} */
      status: 'approved' | 'rejected' | 'requested';
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      version: number;
    };
    Cart: {
      currency: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      items: components['schemas']['CartItem'][];
      subtotal: number;
      version: number;
    };
    CartItem: {
      available: number;
      color: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      productId: string | null;
      productName: string;
      productSlug: string | null;
      quantity: number;
      size: string;
      sku: string;
      thumbnailUrl: string;
      unitPrice: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      variantId: string;
      warnings: components['schemas']['CartWarning'][];
    };
    CartLineInput: {
      quantity: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      variantId: string;
    };
    /** @enum {string} */
    CartWarning: 'insufficient_stock' | 'price_changed' | 'unavailable';
    Category: {
      description: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      name: string;
      slug: string;
    };
    CategoryInput: {
      description?: string;
      name: string;
      slug: string;
    };
    CheckoutQuote: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      addressId: string | null;
      currency: string;
      discount: components['schemas']['DiscountResult'];
      discountAmount: number;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      expiresAt: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      items: components['schemas']['QuoteItemSnapshot'][];
      policyVersion: number;
      reservationTtlSeconds: number;
      returnWindowDays: number;
      shipping: components['schemas']['ShippingQuote'];
      shippingAddress: components['schemas']['ShippingAddressInput'];
      shippingFee: number;
      /** @enum {string} */
      status: 'active' | 'consumed' | 'expired';
      subtotal: number;
      total: number;
    };
    CheckoutQuoteSnapshot: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      addressId: string | null;
      currency: string;
      discount: components['schemas']['DiscountResult'];
      discountAmount: number;
      items: components['schemas']['QuoteItemSnapshot'][];
      policyVersion: number;
      reservationTtlSeconds: number;
      returnWindowDays: number;
      shipping: components['schemas']['ShippingQuote'];
      shippingAddress: components['schemas']['ShippingAddressInput'];
      shippingFee: number;
      subtotal: number;
      total: number;
    };
    CommerceSettings: {
      quoteTtlSeconds: number;
      reservationTtlSeconds: number;
      returnWindowDays: number;
      version: number;
    };
    ContentBlock:
      | {
          text: string;
          /** @enum {string} */
          type: 'heading' | 'paragraph';
        }
      | {
          alt: string;
          /**
           * Format: uuid
           * @description Định danh UUID.
           */
          fileId: string;
          /** @enum {string} */
          type: 'image';
        }
      | {
          href: string;
          label: string;
          /** @enum {string} */
          type: 'link';
        };
    ContentEntry: {
      body: components['schemas']['ContentBlock'][];
      excerpt: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      kind: components['schemas']['ContentKind'];
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      publishedAt: string | null;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      scheduledAt: string | null;
      seoDescription: string;
      seoTitle: string;
      slug: string;
      status: components['schemas']['ContentStatus'];
      taxonomyIds: string[];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      thumbnailFileId: string | null;
      title: string;
      version: number;
    };
    /** @enum {string} */
    ContentKind: 'page' | 'post';
    /** @enum {string} */
    ContentStatus: 'archived' | 'draft' | 'published' | 'scheduled';
    Coupon: {
      categoryIds?: string[];
      code: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      endsAt?: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      isActive: boolean;
      maxDiscount?: number | null;
      minOrderAmount: number;
      perUserLimit?: number | null;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      startsAt?: string | null;
      type: components['schemas']['CouponType'];
      usageLimit?: number | null;
      usedCount: number;
      value: number;
      variantIds?: string[];
      version?: number;
    };
    /** @enum {string} */
    CouponType: 'fixed' | 'percent';
    DashboardStats: {
      lowStockProducts: components['schemas']['Product'][];
      orderCount: number;
      totalRevenue: number;
    };
    DiscountResult: {
      allocations: number[];
      amount: number;
      code: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      couponId: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      promotionId: string | null;
      ruleVersion: number | null;
    };
    ExchangeLine: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderItemId: string;
      quantity: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      variantId: string;
    };
    ExchangeRequest: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      items: components['schemas']['ExchangeLine'][];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string;
      originalRefundAmount: number | null;
      priceDifference: number | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      quoteId: string | null;
      reason: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      refundId: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      replacementOrderId: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      returnId: string;
      /** @enum {string} */
      settlementPolicy: 'refund_and_repurchase';
      status: components['schemas']['ExchangeStatus'];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      version: number;
    };
    /** @enum {string} */
    ExchangeStatus:
      | 'approved'
      | 'awaiting_return'
      | 'cancelled'
      | 'completed'
      | 'rejected'
      | 'replacement_processing'
      | 'requested'
      | 'return_received';
    FulfillmentShipment: {
      carrier: string | null;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      deliveredAt: string | null;
      fulfillmentStatus: components['schemas']['FulfillmentStatus'];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      items: {
        /**
         * Format: uuid
         * @description Định danh UUID.
         */
        id: string;
        /**
         * Format: uuid
         * @description Định danh UUID.
         */
        orderItemId: string;
        quantity: number;
      }[];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      shippedAt: string | null;
      trackingCode: string | null;
      version: number;
    };
    /** @enum {string} */
    FulfillmentStatus:
      | 'cancelled'
      | 'delivered'
      | 'delivery_failed'
      | 'in_transit'
      | 'lost'
      | 'out_for_delivery'
      | 'packed'
      | 'pending_pack'
      | 'ready_for_pickup'
      | 'returned';
    InventoryBalance: {
      available: number;
      barcode: string | null;
      color: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      imageIds: string[];
      images?: {
        /**
         * Format: uuid
         * @description Định danh UUID.
         */
        fileId: string;
        storageId: string;
        url: string;
      }[];
      isDefault: boolean;
      onHand: number;
      price: number;
      productId: string;
      reserved: number;
      size: string;
      sku: string;
      /** @enum {string} */
      status: 'active' | 'inactive';
      version: number;
    };
    /** @enum {string} */
    InventoryMovementKind:
      | 'adjust'
      | 'commit'
      | 'opening'
      | 'receipt'
      | 'release'
      | 'reserve'
      | 'return';
    JsonValue: JsonValue;
    LoginResponse: {
      refreshToken: string;
      token: string;
      user: components['schemas']['User'];
    };
    MerchandisingEntry: {
      active: boolean;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      endsAt: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      key: string;
      payload: components['schemas']['MerchandisingPayload'];
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      startsAt: string | null;
      version: number;
    };
    MerchandisingPayload:
      | {
          /** @enum {string} */
          kind: 'collection';
          productIds: string[];
          title: string;
        }
      | {
          href: string;
          /** @enum {string} */
          kind: 'banner';
          /** @enum {string} */
          placement: 'home' | 'shop';
          /**
           * Format: uuid
           * @description Định danh UUID.
           */
          thumbnailFileId: string;
          title: string;
        }
      | {
          items: components['schemas']['NavigationItem'][];
          /** @enum {string} */
          kind: 'navigation';
        }
      | {
          /** @enum {string} */
          kind: 'home';
          sections: {
            /**
             * Format: uuid
             * @description Định danh UUID.
             */
            entryId: string;
            id: string;
            /** @enum {string} */
            type: 'banner' | 'collection';
          }[];
        };
    NavigationItem: {
      children: components['schemas']['NavigationItem'][];
      href: string;
      id: string;
      label: string;
    };
    Notification: {
      body: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      href: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      readAt: string | null;
      title: string;
      type: string;
    };
    NotificationPreferences: {
      marketingEmail: boolean;
      stockEmail: boolean;
      transactionalEmail: boolean;
      version: number;
    };
    Order: {
      coupon?: components['schemas']['OrderCouponInfo'] | null;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      currency?: string;
      discountAmount: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      items: components['schemas']['OrderItem'][];
      /** @enum {string} */
      lifecycleStatus?:
        | 'cancelled'
        | 'completed'
        | 'confirmed'
        | 'pending_confirmation'
        | 'processing';
      payment?: components['schemas']['Payment'] | null;
      shipment?: components['schemas']['Shipment'] | null;
      shippingAddress?: components['schemas']['ShippingAddressInput'] | null;
      shippingFee: number;
      snapshot?: components['schemas']['CheckoutQuoteSnapshot'] | null;
      status: components['schemas']['OrderStatus'];
      subtotal: number;
      total: number;
      userEmail: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      version?: number;
    };
    OrderCouponInfo: {
      code: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      couponId: string;
      discountAmount: number;
    };
    OrderItem: {
      cancelledQuantity?: number;
      color?: string;
      discountAmount?: number;
      fulfilledQuantity?: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id?: string;
      lineTotal?: number;
      productId: string;
      productName: string;
      quantity: number;
      returnedQuantity?: number;
      size?: string;
      sku?: string;
      thumbnailUrl?: string;
      unitPrice: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      variantId?: string | null;
    };
    /** @enum {string} */
    OrderLifecycleStatus:
      | 'cancelled'
      | 'completed'
      | 'confirmed'
      | 'pending_confirmation'
      | 'processing';
    OrderQuantityInput: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderItemId: string;
      quantity: number;
    };
    /** @enum {string} */
    OrderStatus: 'cancelled' | 'completed' | 'paid' | 'pending' | 'shipping';
    PaginationMeta: {
      /** @description Trang hiện tại, bắt đầu từ 1. */
      page: number;
      /** @description Số phần tử tối đa mỗi trang. */
      pageSize: number;
      /** @description Tổng số phần tử khớp filter trước phân trang. */
      total: number;
      /** @description Tổng số trang = ceil(total / pageSize); 0 khi không có kết quả. */
      totalPages: number;
    };
    Payment: {
      amount: number;
      checkoutUrl?: string;
      externalId?: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      paidAt?: string | null;
      provider: components['schemas']['PaymentProvider'];
      status: components['schemas']['PaymentStatus'];
    };
    PaymentAttempt: {
      amount: number;
      checkoutUrl: string | null;
      currency: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      expiresAt: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      paidAt: string | null;
      provider: components['schemas']['PaymentProvider'];
      /** @enum {string} */
      reconciliation: 'duplicate_charge' | 'late_paid' | 'matched' | 'mismatch' | 'unreconciled';
      status: components['schemas']['PaymentAttemptStatus'];
      version: number;
    };
    /** @enum {string} */
    PaymentAttemptStatus: 'cancelled' | 'expired' | 'failed' | 'paid' | 'pending' | 'processing';
    /** @enum {string} */
    PaymentProvider: 'cod' | 'mock' | 'stripe';
    /** @enum {string} */
    PaymentStatus: 'failed' | 'paid' | 'pending';
    Product: {
      brand: string;
      careInstructions: string;
      /** @description Danh mục nhúng để hiển thị; null khi sản phẩm không thuộc danh mục. */
      category?: components['schemas']['Category'] | null;
      /**
       * Format: uuid
       * @description UUID danh mục hoặc null khi không có danh mục.
       */
      categoryId?: string | null;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      description: string;
      id: string;
      /** @description Gallery có thứ tự sortOrder, không lặp ảnh đại diện; mỗi ảnh gồm id, fileId, storageId và url. */
      images?: components['schemas']['ProductImage'][];
      material: string;
      name: string;
      /** @description Giá cơ sở của sản phẩm, số nguyên VND. Đồng bộ tồn kho cập nhật về giá thấp nhất của SKU active; filter giá và facets luôn dùng giá SKU, không dùng trực tiếp trường này. */
      price: number;
      seoDescription: string;
      seoTitle: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      sizeGuideId: string | null;
      slug: string;
      /** @description Trạng thái xuất bản draft/active/inactive/archived. Storefront list chỉ trả active và có ít nhất một SKU active đủ điều kiện lọc. */
      status: components['schemas']['ProductPublicationStatus'];
      /** @description Tồn khả dụng tổng hợp: tổng (onHand - reserved) của mọi SKU active sau đồng bộ ledger; không phải tồn của riêng SKU đang lọc. */
      stock: number;
      /** @description Ảnh đại diện { fileId, url, storageId } hoặc null. fileId là UUID; storageId là chuỗi storage, không phải UUID. */
      thumbnail: {
        /**
         * Format: uuid
         * @description Định danh UUID.
         */
        fileId: string;
        storageId: string;
        url: string;
      } | null;
      /**
       * Format: uuid
       * @description UUID file ảnh đại diện hoặc null.
       */
      thumbnailId?: string | null;
      /** @description URL hiển thị: ưu tiên thumbnail, rồi ảnh gallery đầu tiên, hoặc chuỗi rỗng nếu không có ảnh. */
      thumbnailUrl: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      updatedAt: string;
      version: number;
    };
    ProductImage: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      fileId: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      sortOrder: number;
      storageId: string;
      url: string;
    };
    /** @enum {string} */
    ProductPublicationStatus: 'active' | 'archived' | 'draft' | 'inactive';
    ProductVariant: {
      /** @description Tồn khả dụng của SKU = onHand - reserved; > 0 là còn hàng. */
      available: number;
      /** @description Mã vạch hoặc null. */
      barcode: string | null;
      /** @description Màu của SKU, dùng chữ thường khi lọc. */
      color: string;
      /**
       * Format: uuid
       * @description UUID của SKU.
       */
      id: string;
      /** @description Danh sách UUID file ảnh của SKU. */
      imageIds: string[];
      /** @description Ảnh SKU theo thứ tự, chứa fileId, url và storageId. */
      images?: {
        /**
         * Format: uuid
         * @description Định danh UUID.
         */
        fileId: string;
        storageId: string;
        url: string;
      }[];
      /** @description SKU mặc định của sản phẩm. */
      isDefault: boolean;
      /** @description Giá bán riêng SKU, số nguyên VND; dùng cho lọc giá và range facets. */
      price: number;
      /** @description ID sản phẩm cha (cột STRING). */
      productId: string;
      /** @description Size của SKU, dùng chữ HOA khi lọc. */
      size: string;
      /** @description Mã SKU duy nhất. */
      sku: string;
      /**
       * @description active: đang bán; inactive: ngừng bán. Storefront chỉ trả SKU active.
       * @enum {string}
       */
      status: 'active' | 'inactive';
      /** @description Version snapshot để gửi expectedVersion khi cập nhật. */
      version: number;
    };
    ProductVariantChanges: {
      create?: components['schemas']['VariantInput'][];
      delete?: string[];
      update?: {
        barcode?: string | null;
        color?: string;
        expectedVersion?: number;
        id: string;
        imageIds?: string[];
        imageStorageIds?: string[];
        isDefault?: boolean;
        price?: number;
        size?: string;
        sku?: string;
        /** @enum {string} */
        status?: 'active' | 'inactive';
      }[];
    };
    Promotion: {
      categoryIds: string[];
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      endsAt: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      isActive: boolean;
      maxDiscount: number | null;
      minOrderAmount: number;
      name: string;
      priority: number;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      startsAt: string | null;
      type: components['schemas']['CouponType'];
      value: number;
      variantIds: string[];
      version: number;
    };
    QuoteItemSnapshot: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      categoryId: string | null;
      color: string;
      discountAmount: number;
      lineTotal: number;
      productId: string;
      productName: string;
      quantity: number;
      size: string;
      sku: string;
      thumbnailUrl: string;
      unitPrice: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      variantId: string;
    };
    Refund: {
      amount: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      attemptId: string | null;
      attemptNumber: number;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      externalId: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      manualReference: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      paymentId: string;
      processingStatus: components['schemas']['RefundAttemptStatus'];
      reason?: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      returnId: string | null;
      status: components['schemas']['RefundStatus'];
      version: number;
    };
    /** @enum {string} */
    RefundAttemptStatus: 'cancelled' | 'failed' | 'processing' | 'requested' | 'succeeded';
    /** @enum {string} */
    RefundStatus: 'completed' | 'failed' | 'pending';
    ReportExport: {
      downloadUrl: string | null;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      expiresAt: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      report: components['schemas']['ReportKind'];
      /** @enum {string} */
      status: 'failed' | 'pending' | 'ready';
    };
    /** @enum {string} */
    ReportKind: 'inventory' | 'orders' | 'products' | 'sales';
    ReportQuery: {
      from: string;
      timezone: string;
      to: string;
    };
    ReturnInspection: {
      damagedQuantity: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderItemId: string;
      saleableQuantity: number;
    };
    ReturnRequest: {
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      evidenceIds: string[];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      inspection: components['schemas']['ReturnInspection'][] | null;
      items: components['schemas']['OrderQuantityInput'][];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string;
      reason: string;
      resolution: string | null;
      status: components['schemas']['ReturnStatus'];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      version: number;
    };
    /** @enum {string} */
    ReturnStatus:
      | 'approved'
      | 'cancelled'
      | 'completed'
      | 'in_transit'
      | 'inspected'
      | 'received'
      | 'rejected'
      | 'requested';
    Review: {
      comment: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      imageIds?: string[];
      /** @enum {string} */
      moderationStatus?: 'hidden' | 'pending' | 'published';
      productId: string;
      rating: number;
      reply?: string | null;
      userEmail?: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      verifiedPurchase?: boolean;
      version?: number;
    };
    /** @enum {string} */
    Role: 'admin' | 'user';
    Shipment: {
      carrier?: string | null;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      deliveredAt?: string | null;
      fulfillmentStatus: components['schemas']['FulfillmentStatus'];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      shippedAt?: string | null;
      status: components['schemas']['ShipmentStatus'];
      trackingCode?: string | null;
      version: number;
    };
    /** @enum {string} */
    ShipmentStatus: 'cancelled' | 'delivered' | 'pending' | 'shipped';
    ShippingAddressInput: {
      city: string;
      fullName: string;
      line1: string;
      phone: string;
    };
    ShippingMethod: {
      active: boolean;
      cities: string[];
      codEnabled: boolean;
      estimatedDays: number;
      fee: number;
      freeAbove: number | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      name: string;
      version: number;
    };
    ShippingQuote: {
      codEnabled: boolean;
      currency: string;
      estimatedDays: number;
      fee: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      methodId: string;
      methodName: string;
      methodVersion: number;
    };
    ShopSettings: {
      currency: string;
      defaultLocale: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      logoFileId: string | null;
      logoUrl: string;
      name: string;
      supportEmail: string;
      supportPhone: string;
      timezone: string;
      version: number;
    };
    SizeGuide: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      measurements: components['schemas']['JsonValue'];
      name: string;
      version: number;
    };
    SupportMessage: {
      attachmentIds: string[];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      authorId: string;
      body: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      internal: boolean;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      ticketId: string;
    };
    SupportTicket: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      assigneeId: string | null;
      category: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string | null;
      status: components['schemas']['SupportTicketStatus'];
      subject: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      version: number;
    };
    /** @enum {string} */
    SupportTicketStatus: 'closed' | 'in_progress' | 'open' | 'resolved';
    UpdatePasswordInput: {
      currentPassword?: string;
      newPassword: string;
    };
    UpdateProfileInput: {
      avatarStorageId?: string;
      displayName?: string;
      phone?: string | null;
    };
    UploadTicket: {
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      expiresAt: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      fileId: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      maxBytes: number;
      private: boolean;
      /** @enum {string} */
      purpose: 'avatar' | 'blog' | 'product' | 'return' | 'review' | 'support';
      resourceId: string | null;
      /** @enum {string} */
      status: 'completed' | 'pending' | 'rejected';
    };
    User: {
      /** @enum {string} */
      accountStatus?: 'active' | 'blocked' | 'closed';
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      avatarId?: string | null;
      avatarUrl?: string;
      displayName?: string | null;
      email: string;
      emailVerified?: boolean;
      hasPassword?: boolean;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      locale?: string;
      phone?: string | null;
      role: components['schemas']['Role'];
      /** @enum {string|null} */
      staffRole?:
        | 'administrator'
        | 'catalog'
        | 'content'
        | 'fulfillment'
        | 'owner'
        | 'support'
        | null;
      timezone?: string;
      version?: number;
    };
    VariantInput: {
      barcode?: string | null;
      color: string;
      imageIds?: string[];
      imageStorageIds?: string[];
      isDefault?: boolean;
      price: number;
      size: string;
      sku: string;
      /** @enum {string} */
      status?: 'active' | 'inactive';
      stock?: number;
    };
  };
  responses: {
    /** @description Xung đột version, trạng thái, tồn kho, quota, quote hoặc idempotency. */
    Conflict: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiError'];
      };
    };
    /** @description Không đủ quyền hoặc không sở hữu tài nguyên. */
    Forbidden: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiError'];
      };
    };
    /** @description Không tìm thấy tài nguyên hoặc actor không được xem. */
    NotFound: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiError'];
      };
    };
    /** @description Vượt giới hạn tần suất; làm theo header Retry-After. */
    RateLimited: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiError'];
      };
    };
    /** @description Access token hoặc phiên không hợp lệ/đã hết hạn. */
    Unauthorized: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        'application/json': components['schemas']['ApiError'];
      };
    };
    /** @description Dữ liệu không hợp lệ; `extensions` map từng field với thông báo lỗi. */
    ValidationError: {
      headers: {
        [name: string]: unknown;
      };
      content: {
        /**
         * @example {
         *       "message": "Dữ liệu không hợp lệ",
         *       "extensions": {
         *         "minPrice": [
         *           "Giá tối thiểu phải lớn hơn hoặc bằng 0."
         *         ],
         *         "categoryId": [
         *           "Danh mục phải là UUID hợp lệ."
         *         ]
         *       }
         *     }
         */
        'application/json': components['schemas']['ApiError'];
      };
    };
  };
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}

export type $defs = Record<string, never>;

export interface operations {
  get_api_addresses: {
    parameters: {
      query?: {
        city?: string;
        isDefault?: 'false' | 'true';
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'fullName' | 'city' | 'isDefault' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Address'][];
            message?: string;
            meta?: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_addresses: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          city: string;
          fullName: string;
          isDefault?: boolean;
          line1: string;
          phone: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Address'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  put_api_addresses_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          city?: string;
          fullName?: string;
          isDefault?: boolean;
          line1?: string;
          phone?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Address'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_addresses_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Address'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_addresses_id_default: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Address'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_audit_logs: {
    parameters: {
      query?: {
        action?: string;
        actorId?: string;
        createdFrom?: string;
        createdTo?: string;
        outcome?: 'failure' | 'success';
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        requestId?: string;
        resourceId?: string;
        resourceType?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'action' | 'resourceType';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              action: string;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              actorId: string | null;
              changes: components['schemas']['JsonValue'];
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              id: string;
              /** @enum {string} */
              outcome: 'failure' | 'success';
              reason: string | null;
              requestId: string | null;
              resourceId: string;
              resourceType: string;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_audit_logs_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              action: string;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              actorId: string | null;
              changes: components['schemas']['JsonValue'];
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              id: string;
              /** @enum {string} */
              outcome: 'failure' | 'success';
              reason: string | null;
              requestId: string | null;
              resourceId: string;
              resourceType: string;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_banners: {
    parameters: {
      query?: {
        active?: 'false' | 'true';
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'key' | 'active' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_banners: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          active: boolean;
          href: string;
          key: string;
          /** @enum {string} */
          placement: 'home' | 'shop';
          thumbnailFileId: string;
          title: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_banners_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_banners_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          active: boolean;
          expectedVersion: number;
          href: string;
          key: string;
          /** @enum {string} */
          placement: 'home' | 'shop';
          thumbnailFileId: string;
          title: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_collections: {
    parameters: {
      query?: {
        active?: 'false' | 'true';
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'key' | 'active' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_collections: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          active: boolean;
          key: string;
          productIds: string[];
          title: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_collections_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_collections_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          active: boolean;
          expectedVersion: number;
          key: string;
          productIds: string[];
          title: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_coupons_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Coupon'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_coupons_id_redemptions: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'amount';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              amount: number;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              couponId: string;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              id: string;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              orderId: string;
              ruleVersion: number;
              /** @enum {string} */
              status: 'committed' | 'released' | 'reserved';
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              userId: string;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_customers: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'email' | 'displayName' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accountStatus: components['schemas']['AccountStatus'];
              displayName: string | null;
              email: string;
              id: string;
              role: components['schemas']['Role'];
              /** @enum {string|null} */
              staffRole:
                | 'administrator'
                | 'catalog'
                | 'content'
                | 'fulfillment'
                | 'owner'
                | 'support'
                | null;
              version: number;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_customers_id_status: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @enum {string} */
          accountStatus: 'active' | 'blocked';
          expectedVersion: number;
          reason: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accountStatus: components['schemas']['AccountStatus'];
              id: string;
              /** @enum {string|null} */
              staffRole:
                | 'administrator'
                | 'catalog'
                | 'content'
                | 'fulfillment'
                | 'owner'
                | 'support'
                | null;
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_exchanges: {
    parameters: {
      query?: {
        orderId?: string;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'status';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?:
          | 'approved'
          | 'awaiting_return'
          | 'cancelled'
          | 'completed'
          | 'rejected'
          | 'replacement_processing'
          | 'requested'
          | 'return_received';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ExchangeRequest'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_exports: {
    parameters: {
      query?: never;
      header: {
        /** @description Dùng lại đúng key khi retry cùng payload; khác payload sẽ trả 409. */
        'Idempotency-Key': string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          /** @enum {string} */
          format?: 'csv' | 'xlsx';
          /** @description Bộ lọc theo allowlist của từng resource; field lạ bị từ chối. */
          query?: {
            [key: string]: string | number | boolean | null;
          };
          /** @enum {string} */
          resource?:
            | 'categories'
            | 'inventory'
            | 'orders'
            | 'products'
            | 'sales-report'
            | 'variants';
        };
      };
    };
    responses: {
      /** @description Đã nhận; theo dõi qua process trả về. */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              errorCode: string | null;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              failed: number;
              id: string;
              /** @enum {string} */
              kind: 'data.export' | 'data.import' | 'media.batch';
              /** @enum {string} */
              phase: 'apply' | 'generate' | 'validate' | 'verify';
              processed: number;
              progress: number;
              result: {
                downloadUrl: string | null;
                failed: number;
                resourceIds: string[];
                succeeded: number;
                total: number;
              } | null;
              /** @enum {string} */
              state:
                | 'awaiting_confirmation'
                | 'cancelled'
                | 'completed'
                | 'completed_with_errors'
                | 'failed'
                | 'queued'
                | 'running';
              succeeded: number;
              total: number;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              updatedAt: string;
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_home_layout: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_home_layout: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion?: number;
          sections: {
            entryId: string;
            id: string;
            /** @enum {string} */
            type: 'banner' | 'collection';
          }[];
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_import_templates_resource: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        resource: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              columns: string[];
              format: string;
              notes: string;
              /** @enum {string} */
              resource: 'categories' | 'inventory' | 'products' | 'variants';
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_imports_resource: {
    parameters: {
      query?: never;
      header: {
        /** @description Dùng lại đúng key khi retry cùng payload; khác payload sẽ trả 409. */
        'Idempotency-Key': string;
      };
      path: {
        resource: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'multipart/form-data': {
          /** Format: binary */
          file: string;
        };
      };
    };
    responses: {
      /** @description Đã nhận; theo dõi qua process trả về. */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              errorCode: string | null;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              failed: number;
              id: string;
              /** @enum {string} */
              kind: 'data.export' | 'data.import' | 'media.batch';
              /** @enum {string} */
              phase: 'apply' | 'generate' | 'validate' | 'verify';
              processed: number;
              progress: number;
              result: {
                downloadUrl: string | null;
                failed: number;
                resourceIds: string[];
                succeeded: number;
                total: number;
              } | null;
              /** @enum {string} */
              state:
                | 'awaiting_confirmation'
                | 'cancelled'
                | 'completed'
                | 'completed_with_errors'
                | 'failed'
                | 'queued'
                | 'running';
              succeeded: number;
              total: number;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              updatedAt: string;
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_inventory: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        productId?: string;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'sku' | 'price' | 'onHand' | 'reserved' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'active' | 'inactive';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['InventoryBalance'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_inventory_adjustments: {
    parameters: {
      query?: never;
      header: {
        /** @description Dùng lại đúng key khi retry cùng payload; khác payload sẽ trả 409. */
        'Idempotency-Key': string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          quantity: number;
          reason: string;
          variantId: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              replayed: boolean;
              result: components['schemas']['JsonValue'];
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_inventory_movements: {
    parameters: {
      query?: {
        createdFrom?: string;
        createdTo?: string;
        kind?: 'adjust' | 'commit' | 'opening' | 'receipt' | 'release' | 'reserve' | 'return';
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'quantity';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        variantId?: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              actorId: string | null;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              id: string;
              kind: components['schemas']['InventoryMovementKind'];
              onHandAfter: number;
              onHandDelta: number;
              quantity: number;
              reason: string;
              reference: string;
              reservedAfter: number;
              reservedDelta: number;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              variantId: string;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_inventory_receipts: {
    parameters: {
      query?: never;
      header: {
        /** @description Dùng lại đúng key khi retry cùng payload; khác payload sẽ trả 409. */
        'Idempotency-Key': string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          quantity: number;
          reason: string;
          variantId: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              replayed: boolean;
              result: components['schemas']['JsonValue'];
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_inventory_reconciliation: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              consistent: boolean;
              discrepancies: {
                id: string;
              }[];
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_jobs: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'attempts';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'dead_letter' | 'delivered' | 'pending' | 'processing';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              aggregateId: string;
              aggregateType: string;
              attempts: number;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              availableAt: string;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              deliveredAt: string | null;
              id: string;
              lastErrorCode: string | null;
              leaseUntil: string | null;
              /** @enum {string} */
              status: 'dead_letter' | 'delivered' | 'pending' | 'processing';
              type: string;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_jobs_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              aggregateId: string;
              aggregateType: string;
              attempts: {
                attempt: number;
                /**
                 * Format: date-time
                 * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
                 */
                created_at: string;
                error_code: string | null;
                id: string;
                status: string;
              }[];
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              availableAt: string;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              deliveredAt: string | null;
              id: string;
              lastErrorCode: string | null;
              leaseUntil: string | null;
              /** @enum {string} */
              status: 'dead_letter' | 'delivered' | 'pending' | 'processing';
              type: string;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_jobs_id_retry: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              aggregateId: string;
              aggregateType: string;
              attempts: number;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              availableAt: string;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              deliveredAt: string | null;
              id: string;
              lastErrorCode: string | null;
              leaseUntil: string | null;
              /** @enum {string} */
              status: 'dead_letter' | 'delivered' | 'pending' | 'processing';
              type: string;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_navigation_placement: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        placement: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_navigation_placement: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        placement: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion?: number;
          items: components['schemas']['NavigationItem'][];
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['MerchandisingEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_notification_templates: {
    parameters: {
      query?: {
        locale?: 'en' | 'vi';
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'type' | 'locale' | 'updatedAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        type?: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              body: string;
              id: string;
              locale: string;
              subject: string;
              type: string;
              version: number;
            }[];
            message?: string;
            meta?: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  put_api_admin_notification_templates: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          body: string;
          expectedVersion?: number;
          /** @enum {string} */
          locale: 'en' | 'vi';
          subject: string;
          /** @enum {string} */
          type:
            | 'order.confirmed'
            | 'order.placed'
            | 'order.shipment_delivered'
            | 'refund.succeeded'
            | 'stock.available'
            | 'support.message';
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              body: string;
              id: string;
              locale: string;
              subject: string;
              type: string;
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_operations_inventory_reconciliation: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              consistent: boolean;
              discrepancies: {
                id: string;
              }[];
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_pages: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'title' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'archived' | 'draft' | 'published' | 'scheduled';
        taxonomyId?: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_pages: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          body: components['schemas']['ContentBlock'][];
          excerpt?: string;
          seoDescription?: string;
          seoTitle?: string;
          slug: string;
          taxonomyIds?: string[];
          thumbnailFileId?: string;
          title: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_pages_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_pages_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          body: components['schemas']['ContentBlock'][];
          excerpt?: string;
          expectedVersion: number;
          seoDescription?: string;
          seoTitle?: string;
          slug: string;
          taxonomyIds?: string[];
          thumbnailFileId?: string;
          title: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_pages_id_archive: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_pages_id_publish: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          scheduledAt?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_pages_id_revisions: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'version' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              id: string;
              snapshot: components['schemas']['ContentEntry'];
              version: number;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_payments_id_cod_collection: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          amount: number;
          reference: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data:
              | {
                  accepted: boolean;
                  duplicate?: null;
                  late?: null;
                  reason: string;
                  replayed?: null;
                }
              | {
                  accepted: boolean;
                  duplicate?: null;
                  late?: null;
                  reason?: null;
                  replayed: boolean;
                }
              | {
                  accepted: boolean;
                  duplicate: boolean;
                  late: boolean;
                  reason?: null;
                  replayed?: null;
                };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_payments_id_reconcile: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data:
              | {
                  accepted: boolean;
                  duplicate?: null;
                  late?: null;
                  reason: string;
                  replayed?: null;
                }
              | {
                  accepted: boolean;
                  duplicate?: null;
                  late?: null;
                  reason?: null;
                  replayed: boolean;
                }
              | {
                  accepted: boolean;
                  duplicate: boolean;
                  late: boolean;
                  reason?: null;
                  replayed?: null;
                };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_post_categories: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          name: string;
          slug: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              name: string;
              slug: string;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_post_categories_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          name: string;
          slug: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              name: string;
              slug: string;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_post_tags: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          name: string;
          slug: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              name: string;
              slug: string;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_post_tags_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          name: string;
          slug: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              name: string;
              slug: string;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_posts: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'title' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'archived' | 'draft' | 'published' | 'scheduled';
        taxonomyId?: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_posts: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          body: components['schemas']['ContentBlock'][];
          excerpt?: string;
          seoDescription?: string;
          seoTitle?: string;
          slug: string;
          taxonomyIds?: string[];
          thumbnailFileId?: string;
          title: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_posts_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_posts_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          body: components['schemas']['ContentBlock'][];
          excerpt?: string;
          expectedVersion: number;
          seoDescription?: string;
          seoTitle?: string;
          slug: string;
          taxonomyIds?: string[];
          thumbnailFileId?: string;
          title: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_posts_id_archive: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_posts_id_publish: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          scheduledAt?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ContentEntry'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_posts_id_revisions: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'version' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              id: string;
              snapshot: components['schemas']['ContentEntry'];
              version: number;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_products: {
    parameters: {
      query?: {
        availability?: 'in_stock' | 'out_of_stock';
        categoryId?: string[];
        color?: string[];
        maxPrice?: number;
        maxStock?: number;
        minPrice?: number;
        minRating?: number;
        minStock?: number;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        size?: string[];
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'name' | 'price' | 'stock' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'active' | 'archived' | 'draft' | 'inactive';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Product'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_products_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Product'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_products_id_variants: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ProductVariant'][];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_promotions: {
    parameters: {
      query?: {
        isActive?: 'false' | 'true';
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'name' | 'priority' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Promotion'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_promotions: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          isActive?: boolean;
          maxDiscount?: number;
          minOrderAmount?: number;
          name: string;
          priority?: number;
          /** @enum {string} */
          type: 'fixed' | 'percent';
          value: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Promotion'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_promotions_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Promotion'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_promotions_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          isActive?: boolean;
          maxDiscount?: number;
          minOrderAmount?: number;
          name: string;
          priority?: number;
          /** @enum {string} */
          type: 'fixed' | 'percent';
          value: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Promotion'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_refunds_id_manual_confirmation: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          amount: number;
          expectedVersion: number;
          reference: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Refund'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_refunds_id_reconcile: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Refund'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_refunds_id_retry: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Refund'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_report_exports: {
    parameters: {
      query?: never;
      header: {
        /** @description Dùng lại đúng key khi retry cùng payload; khác payload sẽ trả 409. */
        'Idempotency-Key': string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @enum {string} */
          report: 'inventory' | 'orders' | 'products' | 'sales';
        };
      };
    };
    responses: {
      /** @description Đã nhận; theo dõi qua process trả về. */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReportExport'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_report_exports_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReportExport'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_report_exports_id_download: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description File riêng tư, chỉ chủ sở hữu tải được. */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/octet-stream': string;
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_reports_inventory: {
    parameters: {
      query: {
        /** @description Thời điểm bắt đầu theo UTC, ví dụ 2026-01-01T00:00:00Z. */
        from: string;
        /** @description Múi giờ IANA để nhóm dữ liệu. */
        timezone?: string;
        /** @description Thời điểm kết thúc theo UTC, sau `from` và cách tối đa 366 ngày. */
        to: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              definition: string;
              range: components['schemas']['ReportQuery'];
              rows: {
                [key: string]: (string | number) | null;
              }[];
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_reports_orders: {
    parameters: {
      query: {
        /** @description Thời điểm bắt đầu theo UTC, ví dụ 2026-01-01T00:00:00Z. */
        from: string;
        /** @description Múi giờ IANA để nhóm dữ liệu. */
        timezone?: string;
        /** @description Thời điểm kết thúc theo UTC, sau `from` và cách tối đa 366 ngày. */
        to: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              definition: string;
              range: components['schemas']['ReportQuery'];
              rows: {
                [key: string]: (string | number) | null;
              }[];
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_reports_products: {
    parameters: {
      query: {
        /** @description Thời điểm bắt đầu theo UTC, ví dụ 2026-01-01T00:00:00Z. */
        from: string;
        /** @description Múi giờ IANA để nhóm dữ liệu. */
        timezone?: string;
        /** @description Thời điểm kết thúc theo UTC, sau `from` và cách tối đa 366 ngày. */
        to: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              definition: string;
              range: components['schemas']['ReportQuery'];
              rows: {
                [key: string]: (string | number) | null;
              }[];
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_reports_sales: {
    parameters: {
      query: {
        /** @description Thời điểm bắt đầu theo UTC, ví dụ 2026-01-01T00:00:00Z. */
        from: string;
        /** @description Múi giờ IANA để nhóm dữ liệu. */
        timezone?: string;
        /** @description Thời điểm kết thúc theo UTC, sau `from` và cách tối đa 366 ngày. */
        to: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              definition: string;
              range: components['schemas']['ReportQuery'];
              rows: {
                [key: string]: (string | number) | null;
              }[];
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_returns: {
    parameters: {
      query?: {
        orderId?: string;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'status';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?:
          | 'approved'
          | 'cancelled'
          | 'completed'
          | 'in_transit'
          | 'inspected'
          | 'received'
          | 'rejected'
          | 'requested';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReturnRequest'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_reviews: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        productId?: string;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        rating?: number;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'rating' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'hidden' | 'pending' | 'published';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Review'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_roles: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /** @description Map từ vai trò sang danh sách quyền. */
            data: {
              [key: string]: string[];
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_settings_commerce: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['CommerceSettings'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_settings_commerce: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          quoteTtlSeconds: number;
          reservationTtlSeconds: number;
          returnWindowDays: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['CommerceSettings'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_settings_shop: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ShopSettings'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_settings_shop: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @enum {string} */
          defaultLocale: 'en' | 'vi';
          expectedVersion: number;
          logoFileId?: string;
          name: string;
          supportEmail: string;
          supportPhone: string;
          timezone: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ShopSettings'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_shipping_methods: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'name' | 'fee' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ShippingMethod'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_shipping_methods: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          active: boolean;
          cities: string[];
          codEnabled: boolean;
          estimatedDays: number;
          fee: number;
          freeAbove?: number;
          name: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ShippingMethod'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_shipping_methods_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ShippingMethod'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_shipping_methods_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          active: boolean;
          cities: string[];
          codEnabled: boolean;
          estimatedDays: number;
          expectedVersion: number;
          fee: number;
          freeAbove?: number;
          name: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ShippingMethod'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_size_guides: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'name' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SizeGuide'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_size_guides: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          measurements: ({
            size: string;
          } & {
            [key: string]: number;
          })[];
          name: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SizeGuide'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_size_guides_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SizeGuide'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_size_guides_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          measurements: ({
            size: string;
          } & {
            [key: string]: number;
          })[];
          name: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SizeGuide'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_staff: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'email' | 'displayName' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accountStatus: components['schemas']['AccountStatus'];
              displayName: string | null;
              email: string;
              id: string;
              role: components['schemas']['Role'];
              /** @enum {string|null} */
              staffRole:
                | 'administrator'
                | 'catalog'
                | 'content'
                | 'fulfillment'
                | 'owner'
                | 'support'
                | null;
              version: number;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_staff_id_role: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reason: string;
          /** @enum {string} */
          staffRole: 'administrator' | 'catalog' | 'content' | 'fulfillment' | 'owner' | 'support';
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accountStatus: components['schemas']['AccountStatus'];
              id: string;
              /** @enum {string|null} */
              staffRole:
                | 'administrator'
                | 'catalog'
                | 'content'
                | 'fulfillment'
                | 'owner'
                | 'support'
                | null;
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_admin_staff_id_status: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @enum {string} */
          accountStatus: 'active' | 'blocked';
          expectedVersion: number;
          reason: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accountStatus: components['schemas']['AccountStatus'];
              id: string;
              /** @enum {string|null} */
              staffRole:
                | 'administrator'
                | 'catalog'
                | 'content'
                | 'fulfillment'
                | 'owner'
                | 'support'
                | null;
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_staff_invitations: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** Format: email */
          email: string;
          /** @enum {string} */
          staffRole: 'administrator' | 'catalog' | 'content' | 'fulfillment' | 'owner' | 'support';
        };
      };
    };
    responses: {
      /** @description Đã nhận; theo dõi qua process trả về. */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accepted: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_support_tickets: {
    parameters: {
      query?: {
        assigneeId?: string;
        category?: 'order' | 'other' | 'payment' | 'product' | 'return';
        orderId?: string;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'subject' | 'status';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'closed' | 'in_progress' | 'open' | 'resolved';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SupportTicket'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_admin_support_tickets_id_assign: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          assigneeId: string;
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SupportTicket'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_system_contracts: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              policy: {
                currency: string;
                idempotencyTtlHours: number;
                maxPageSize: number;
                moneyUnit: string;
                quoteTtlSeconds: number;
                reservationTtlSeconds: number;
                returnWindowDays: number;
                timezone: string;
              };
              /** @description Theo từng loại: map từ trạng thái hiện tại sang các trạng thái được chuyển tới. */
              transitions: {
                [key: string]: {
                  [key: string]: string[];
                };
              };
              version: string;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_admin_variants: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        productId?: string;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'sku' | 'price' | 'onHand' | 'reserved' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'active' | 'inactive';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['InventoryBalance'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  auth_get__account_info: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            account: {
              accountId: string;
              id: string;
              providerId: string;
            };
            data: {
              [key: string]: unknown;
            };
            user: {
              email?: string | null;
              emailVerified: boolean;
              image?: string;
              name?: string;
            };
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_get__callback_id_: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__callback_id_: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          code?: string;
          device_id?: string;
          error?: string;
          error_description?: string;
          iss?: string;
          state?: string;
          user?: string;
        };
      };
    };
    responses: {
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__change_email: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @description The URL to redirect to after email verification */
          callbackURL?: string;
          /** @description The new email address to set must be a valid email address */
          newEmail: string;
        };
      };
    };
    responses: {
      /** @description Email change request processed successfully */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /**
             * @description Status message of the email change process
             * @enum {string|null}
             */
            message?: 'Email updated' | 'Verification email sent' | null;
            /** @description Indicates if the request was successful */
            status: boolean;
            user?: components['schemas']['Auth_User'];
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__change_password: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @description The current password is required */
          currentPassword: string;
          /** @description The new password to set */
          newPassword: string;
          /** @description Must be a boolean value */
          revokeOtherSessions?: boolean;
        };
      };
    };
    responses: {
      /** @description Password successfully changed */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /** @description New session token if other sessions were revoked */
            token?: string | null;
            user: {
              /**
               * Format: date-time
               * @description When the user was created
               */
              createdAt: string;
              /**
               * Format: email
               * @description The email address of the user
               */
              email: string;
              /** @description Whether the email has been verified */
              emailVerified: boolean;
              /**
               * Format: uuid
               * @description The unique identifier of the user
               */
              id: string;
              /**
               * Format: uri
               * @description The profile image URL of the user
               */
              image?: string | null;
              /** @description The name of the user */
              name: string;
              /**
               * Format: date-time
               * @description When the user was last updated
               */
              updatedAt: string;
            };
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__delete_user: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          /** @description The callback URL to redirect to after the user is deleted */
          callbackURL?: string;
          /** @description The user's password. Required if session is not fresh */
          password?: string;
          /** @description The deletion verification token */
          token?: string;
        };
      };
    };
    responses: {
      /** @description User deletion processed successfully */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /**
             * @description Status message of the deletion process
             * @enum {string}
             */
            message: 'User deleted' | 'Verification email sent';
            /** @description Indicates if the operation was successful */
            success: boolean;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_get__delete_user_callback: {
    parameters: {
      query?: {
        callbackURL?: string;
        token?: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description User successfully deleted */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /**
             * @description Confirmation message
             * @enum {string}
             */
            message: 'User deleted';
            /** @description Indicates if the deletion was successful */
            success: boolean;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  post_api_auth_email_verification_requests: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** Format: email */
          email: string;
        };
      };
    };
    responses: {
      /** @description Đã nhận; theo dõi qua process trả về. */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accepted: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_auth_email_verifications: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          token: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              verified: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  auth_get__error: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'text/html': string;
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__get_access_token: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json':
          | {
              /** @description The Better Auth account ID */
              accountId: string;
              /** @description The user ID associated with the account */
              userId?: string;
            }
          | {
              /**
               * @description Select the current OAuth account from its signed cookie
               * @enum {unknown}
               */
              useAccountCookie: true;
              /** @description The user ID associated with the account */
              userId?: string;
            };
      };
    };
    responses: {
      /** @description A Valid access token */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            accessToken?: string;
            /**
             * Format: date-time
             * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
             */
            accessTokenExpiresAt?: string;
            idToken?: string;
            tokenType?: string;
          };
        };
      };
      /** @description Invalid refresh token or provider configuration */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_get__get_session: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            session: components['schemas']['Auth_Session'];
            user: components['schemas']['Auth_User'];
          } | null;
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__get_session: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': Record<string, never>;
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            session: components['schemas']['Auth_Session'];
            user: components['schemas']['Auth_User'];
          } | null;
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  post_api_auth_google: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          credential: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['LoginResponse'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  auth_post__link_social: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          additionalData?: {
            [key: string]: unknown;
          };
          /** @description Extra query parameters to append to the provider authorization URL (e.g. Cognito identity_provider, Google hd). */
          additionalParams?: {
            [key: string]: string;
          };
          /** @description The URL to redirect to after the user has signed in */
          callbackURL?: string;
          /** @description Disable automatic redirection to the provider. Useful for handling the redirection yourself */
          disableRedirect?: boolean;
          /** @description The URL to redirect to if there is an error during the link process */
          errorCallbackURL?: string;
          idToken?: {
            accessToken?: string;
            nonce?: string;
            refreshToken?: string;
            token: string;
          };
          /** @description The login hint to use for the authorization code request */
          loginHint?: string;
          provider:
            | (
                | 'apple'
                | 'atlassian'
                | 'cloudflare'
                | 'cognito'
                | 'discord'
                | 'facebook'
                | 'figma'
                | 'github'
                | 'microsoft'
                | 'google'
                | 'huggingface'
                | 'slack'
                | 'spotify'
                | 'twitch'
                | 'twitter'
                | 'dropbox'
                | 'kick'
                | 'linear'
                | 'linkedin'
                | 'gitlab'
                | 'tiktok'
                | 'reddit'
                | 'roblox'
                | 'salesforce'
                | 'vk'
                | 'zoom'
                | 'notion'
                | 'kakao'
                | 'naver'
                | 'line'
                | 'paybin'
                | 'paypal'
                | 'polar'
                | 'railway'
                | 'vercel'
                | 'wechat'
              )
            | string;
          requestSignUp?: boolean;
          /** @description Additional scopes to request from the provider */
          scopes?: string[];
        };
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /** @description Indicates if the user should be redirected to the authorization URL */
            redirect: boolean;
            status?: boolean;
            /** @description The authorization URL to redirect the user to */
            url?: string;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_get__list_accounts: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            accountId: string;
            /**
             * Format: date-time
             * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
             */
            createdAt: string;
            id: string;
            providerId: string;
            scopes: string[];
            /**
             * Format: date-time
             * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
             */
            updatedAt: string;
            /**
             * Format: uuid
             * @description Định danh UUID.
             */
            userId: string;
          }[];
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_get__list_sessions: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': components['schemas']['Auth_Session'][];
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  post_api_auth_login: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          email: string;
          password: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['LoginResponse'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_auth_logout: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          refreshToken?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              ok: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_auth_me: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              user: components['schemas']['User'];
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_auth_me: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['UpdateProfileInput'];
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              user: components['schemas']['User'];
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  auth_get__ok: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description API is working */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /** @description Indicates if the API is working */
            ok: boolean;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  patch_api_auth_password: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['UpdatePasswordInput'];
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              changed: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_auth_password_reset_requests: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** Format: email */
          email: string;
        };
      };
    };
    responses: {
      /** @description Đã nhận; theo dõi qua process trả về. */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accepted: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_auth_password_resets: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          password: string;
          token: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              changed: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_auth_refresh: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          refreshToken: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['LoginResponse'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  auth_post__refresh_token: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json':
          | {
              /** @description The Better Auth account ID */
              accountId: string;
              /** @description The user ID associated with the account */
              userId?: string;
            }
          | {
              /**
               * @description Select the current OAuth account from its signed cookie
               * @enum {unknown}
               */
              useAccountCookie: true;
              /** @description The user ID associated with the account */
              userId?: string;
            };
      };
    };
    responses: {
      /** @description Access token refreshed successfully */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            accessToken?: string;
            /**
             * Format: date-time
             * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
             */
            accessTokenExpiresAt?: string;
            idToken?: string;
            refreshToken?: string;
            /**
             * Format: date-time
             * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
             */
            refreshTokenExpiresAt?: string;
            tokenType?: string;
          };
        };
      };
      /** @description Invalid refresh token or provider configuration */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  post_api_auth_register: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          displayName: string;
          /** Format: email */
          email: string;
          password: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accepted: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  auth_post__request_password_reset: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @description The email address of the user to send a password reset email to */
          email: string;
          /** @description The URL to redirect the user to reset their password. If the token isn't valid or expired, it'll be redirected with a query parameter `?error=INVALID_TOKEN`. If the token is valid, it'll be redirected with a query parameter `?token=VALID_TOKEN */
          redirectTo?: string;
        };
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
            status?: boolean;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__reset_password: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @description The new password to set */
          newPassword: string;
          /** @description The token to reset the password */
          token?: string;
        };
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            status?: boolean;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_get__reset_password_token_: {
    parameters: {
      query: {
        /** @description The URL to redirect the user to reset their password */
        callbackURL: string;
      };
      header?: never;
      path: {
        /** @description The token to reset the password */
        token: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            token?: string;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__revoke_other_sessions: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': Record<string, never>;
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /** @description Indicates if all other sessions were revoked successfully */
            status: boolean;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__revoke_session: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          /** @description The token to revoke */
          token: string;
        };
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /** @description Indicates if the session was revoked successfully */
            status: boolean;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__revoke_sessions: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': Record<string, never>;
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /** @description Indicates if all sessions were revoked successfully */
            status: boolean;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__send_verification_email: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          /**
           * @description The URL to use for email verification callback
           * @example https://example.com/callback
           */
          callbackURL?: string | null;
          /**
           * @description The email to send the verification email to
           * @example user@example.com
           */
          email: string;
        };
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /**
             * @description Indicates if the email was sent successfully
             * @example true
             */
            status?: boolean;
          };
        };
      };
      /** @description Bad Request */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /**
             * @description Error message
             * @example Verification email isn't enabled
             */
            message?: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__sign_in_email: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @description Callback URL to use as a redirect for email verification */
          callbackURL?: string;
          /** @description Email of the user */
          email: string;
          /** @description Password of the user */
          password: string;
          /** @description If this is false, the session will not be remembered. Default is `true`. */
          rememberMe?: boolean;
        };
      };
    };
    responses: {
      /** @description Success - Returns either session details or redirect URL */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /** @enum {boolean} */
            redirect: false;
            /** @description Session token */
            token: string;
            url?: string | null;
            user: components['schemas']['Auth_User'];
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__sign_in_social: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          additionalData?: {
            [key: string]: unknown;
          };
          /** @description Extra query parameters to append to the provider authorization URL (e.g. Cognito identity_provider, Google hd). */
          additionalParams?: {
            [key: string]: string;
          };
          /** @description Callback URL to redirect to after the user has signed in */
          callbackURL?: string;
          /** @description Disable automatic redirection to the provider. Useful for handling the redirection yourself */
          disableRedirect?: boolean;
          /** @description Callback URL to redirect to if an error happens */
          errorCallbackURL?: string;
          idToken?: {
            /** @description Access token from the provider */
            accessToken?: string;
            /** @description Expiry date of the token */
            expiresAt?: number;
            /** @description Nonce used to generate the token */
            nonce?: string;
            /** @description Refresh token from the provider */
            refreshToken?: string;
            /** @description ID token from the provider */
            token: string;
            /** @description The user object from the provider. Only available for some providers like Apple. */
            user?: {
              email?: string;
              name?: {
                firstName?: string;
                lastName?: string;
              };
            };
          };
          /** @description The login hint to use for the authorization code request */
          loginHint?: string;
          newUserCallbackURL?: string;
          provider:
            | (
                | 'apple'
                | 'atlassian'
                | 'cloudflare'
                | 'cognito'
                | 'discord'
                | 'facebook'
                | 'figma'
                | 'github'
                | 'microsoft'
                | 'google'
                | 'huggingface'
                | 'slack'
                | 'spotify'
                | 'twitch'
                | 'twitter'
                | 'dropbox'
                | 'kick'
                | 'linear'
                | 'linkedin'
                | 'gitlab'
                | 'tiktok'
                | 'reddit'
                | 'roblox'
                | 'salesforce'
                | 'vk'
                | 'zoom'
                | 'notion'
                | 'kakao'
                | 'naver'
                | 'line'
                | 'paybin'
                | 'paypal'
                | 'polar'
                | 'railway'
                | 'vercel'
                | 'wechat'
              )
            | string;
          /** @description Explicitly request sign-up. Useful when disableImplicitSignUp is true for this provider */
          requestSignUp?: boolean;
          /** @description Array of scopes to request from the provider. This will override the default scopes passed. */
          scopes?: string[];
        };
      };
    };
    responses: {
      /** @description Success - Returns session details (idToken branch) or an authorize URL (redirect branch) */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            redirect: boolean;
            token?: string;
            url?: string;
            user?: components['schemas']['Auth_User'];
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__sign_out: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          /** @description The URL to redirect to after provider logout */
          callbackURL?: string;
          /** @description Return the provider logout URL without redirecting */
          disableRedirect?: boolean;
          /** @description State to pass to the provider logout endpoint */
          state?: string;
        };
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /** @description Whether the client should redirect to the provider logout URL */
            redirect?: boolean;
            success?: boolean;
            /** @description Provider logout URL when RP-initiated logout is available */
            url?: string;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__sign_up_email: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          /** @description The URL to use for email verification callback */
          callbackURL?: string;
          /** @description The email of the user */
          email: string;
          /** @description The profile image URL of the user */
          image?: string;
          /** @description The name of the user */
          name: string;
          /** @description The password of the user */
          password: string;
          /** @description If this is false, the session will not be remembered. Default is `true`. */
          rememberMe?: boolean;
        };
      };
    };
    responses: {
      /** @description Successfully created user */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /** @description Authentication token for the session */
            token?: string | null;
            user: {
              /**
               * Format: date-time
               * @description When the user was created
               */
              createdAt: string;
              /**
               * Format: email
               * @description The email address of the user
               */
              email: string;
              /** @description Whether the email has been verified */
              emailVerified: boolean;
              /**
               * Format: uuid
               * @description The unique identifier of the user
               */
              id: string;
              /**
               * Format: uri
               * @description The profile image URL of the user
               */
              image?: string | null;
              /** @description The name of the user */
              name: string;
              /**
               * Format: date-time
               * @description When the user was last updated
               */
              updatedAt: string;
            };
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Unprocessable Entity. User already exists or failed to create user. */
      422: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__unlink_account: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @description The Better Auth account ID to unlink */
          accountId: string;
        };
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            status?: boolean;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__update_session: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          [key: string]: unknown;
        };
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            session?: components['schemas']['Auth_Session'];
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__update_user: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          /** @description The image of the user */
          image?: string | null;
          /** @description The name of the user */
          name?: string;
        };
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            user?: components['schemas']['Auth_User'];
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_get__verify_email: {
    parameters: {
      query: {
        /** @description The URL to redirect to after email verification */
        callbackURL?: string;
        /** @description The token to verify the email */
        token: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            /** @description Indicates if the email was verified successfully */
            status: boolean;
            user: components['schemas']['Auth_User'];
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  auth_post__verify_password: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @description The password to verify */
          password: string;
        };
      };
    };
    responses: {
      /** @description Success */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            status?: boolean;
          };
        };
      };
      /** @description Bad Request. Usually due to missing parameters, or invalid parameters. */
      400: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Unauthorized. Due to missing or invalid authentication. */
      401: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message: string;
          };
        };
      };
      /** @description Forbidden. You do not have permission to access this resource or to perform this action. */
      403: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Not Found. The requested resource was not found. */
      404: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Too Many Requests. You have exceeded the rate limit. Try again later. */
      429: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
      /** @description Internal Server Error. This is a problem with the server that you cannot fix. */
      500: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            message?: string;
          };
        };
      };
    };
  };
  get_api_cancellation_requests_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['CancellationRequest'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_cancellation_requests_id_approve: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reason?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['CancellationRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_cancellation_requests_id_reject: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reason?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['CancellationRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_cart: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Cart'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_cart_items: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          quantity: number;
          /** Format: uuid */
          variantId: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Cart'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_cart_items: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Cart'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_cart_items_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Cart'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_cart_items_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          quantity: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Cart'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_cart_merge: {
    parameters: {
      query?: never;
      header: {
        /** @description Dùng lại đúng key khi retry cùng payload; khác payload sẽ trả 409. */
        'Idempotency-Key': string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          items?: components['schemas']['CartLineInput'][];
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              replayed: boolean;
              result: components['schemas']['JsonValue'];
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_categories: {
    parameters: {
      query?: {
        /** @description all: tất cả; has: mô tả không rỗng sau trim; none: mô tả rỗng sau trim. */
        description?: 'all' | 'has' | 'none';
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Tìm chuỗi con literal trong name, slug hoặc description, không phân biệt hoa thường. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'name' | 'slug' | 'description';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": [
           *         {
           *           "id": "22222222-2222-4222-8222-222222222222",
           *           "name": "Áo thun",
           *           "slug": "ao-thun",
           *           "description": "Áo thun cotton hằng ngày"
           *         }
           *       ],
           *       "meta": {
           *         "page": 1,
           *         "pageSize": 10,
           *         "total": 1,
           *         "totalPages": 1
           *       }
           *     }
           */
          'application/json': {
            data: components['schemas']['Category'][];
            message?: string;
            meta?: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_categories: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': components['schemas']['CategoryInput'] & {
          description?: string;
          name: string;
          slug: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Category'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_categories_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Category'];
            message?: string;
          };
        };
      };
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  put_api_categories_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          description?: string;
          name?: string;
          slug?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Category'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_categories_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Category'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_checkout_quotes: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          addressId?: string;
          couponCode?: string;
          items?: components['schemas']['CartLineInput'][];
          shippingMethodId?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['CheckoutQuote'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_checkout_quotes_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['CheckoutQuote'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_collections: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'key' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: (
              | {
                  href?: null;
                  id: string;
                  items?: null;
                  placement?: null;
                  products: components['schemas']['Product'][];
                  sections?: null;
                  slug: string;
                  thumbnailUrl?: null;
                  title: string;
                }
              | {
                  href: string;
                  id: string;
                  items?: null;
                  /** @enum {string} */
                  placement: 'home' | 'shop';
                  products?: null;
                  sections?: null;
                  slug?: null;
                  thumbnailUrl: string;
                  title: string;
                }
              | {
                  href?: null;
                  id?: null;
                  items: components['schemas']['NavigationItem'][];
                  placement: string;
                  products?: null;
                  sections?: null;
                  slug?: null;
                  thumbnailUrl?: null;
                  title?: null;
                }
              | {
                  href?: null;
                  id?: null;
                  items?: null;
                  placement?: null;
                  products?: null;
                  sections: {
                    /**
                     * Format: uuid
                     * @description Định danh UUID.
                     */
                    entryId: string;
                    id: string;
                    /** @enum {string} */
                    type: 'banner' | 'collection';
                  }[];
                  slug?: null;
                  thumbnailUrl?: null;
                  title?: null;
                }
            )[];
            message?: string;
            meta?: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_collections_slug: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        slug: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data:
              | {
                  href?: null;
                  id: string;
                  items?: null;
                  placement?: null;
                  products: components['schemas']['Product'][];
                  sections?: null;
                  slug: string;
                  thumbnailUrl?: null;
                  title: string;
                }
              | {
                  href: string;
                  id: string;
                  items?: null;
                  /** @enum {string} */
                  placement: 'home' | 'shop';
                  products?: null;
                  sections?: null;
                  slug?: null;
                  thumbnailUrl: string;
                  title: string;
                }
              | {
                  href?: null;
                  id?: null;
                  items: components['schemas']['NavigationItem'][];
                  placement: string;
                  products?: null;
                  sections?: null;
                  slug?: null;
                  thumbnailUrl?: null;
                  title?: null;
                }
              | {
                  href?: null;
                  id?: null;
                  items?: null;
                  placement?: null;
                  products?: null;
                  sections: {
                    /**
                     * Format: uuid
                     * @description Định danh UUID.
                     */
                    entryId: string;
                    id: string;
                    /** @enum {string} */
                    type: 'banner' | 'collection';
                  }[];
                  slug?: null;
                  thumbnailUrl?: null;
                  title?: null;
                };
            message?: string;
          };
        };
      };
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_coupons: {
    parameters: {
      query?: {
        isActive?: 'false' | 'true';
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'code' | 'type' | 'value' | 'usedCount' | 'startsAt' | 'endsAt' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        type?: 'fixed' | 'percent';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Coupon'][];
            message?: string;
            meta?: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_coupons: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          code: string;
          expectedVersion?: number;
          isActive?: boolean;
          maxDiscount?: number;
          minOrderAmount?: number;
          perUserLimit?: number;
          type: string;
          usageLimit?: number;
          value: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Coupon'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  put_api_coupons_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          code: string;
          expectedVersion?: number;
          isActive?: boolean;
          maxDiscount?: number;
          minOrderAmount?: number;
          perUserLimit?: number;
          /** @enum {string} */
          type: 'fixed' | 'percent';
          usageLimit?: number;
          value: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Coupon'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_coupons_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Coupon'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_coupons_preview: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          code: string;
          items: unknown[];
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              allocations: number[];
              code: string | null;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              couponId: string | null;
              discountAmount: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_dashboard_stats: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['DashboardStats'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_exchanges_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ExchangeRequest'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_exchanges_id_approve: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ExchangeRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_exchanges_id_create_replacement: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ExchangeRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_exchanges_id_reject: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reason: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ExchangeRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_exchanges_mine: {
    parameters: {
      query?: {
        orderId?: string;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'status';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?:
          | 'approved'
          | 'awaiting_return'
          | 'cancelled'
          | 'completed'
          | 'rejected'
          | 'replacement_processing'
          | 'requested'
          | 'return_received';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ExchangeRequest'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_files_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              ok: boolean;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_files_id_download: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              expiresIn: number;
              url: string;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_files_sign_upload_url: {
    parameters: {
      query?: {
        name?: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              allowedMimeTypes: string[];
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              fileId: string | null;
              id: string;
              maxBytes: number;
              private: boolean;
              publicId: string;
              /** @enum {string} */
              purpose: 'avatar' | 'blog' | 'product' | 'return' | 'review' | 'support';
              resourceId: string | null;
              /** @enum {string} */
              status: 'completed' | 'pending' | 'rejected';
              uploadUrl: string;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_files_sign_upload_urls: {
    parameters: {
      query?: {
        names?: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              allowedMimeTypes: string[];
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              fileId: string | null;
              id: string;
              maxBytes: number;
              private: boolean;
              publicId: string;
              /** @enum {string} */
              purpose: 'avatar' | 'blog' | 'product' | 'return' | 'review' | 'support';
              resourceId: string | null;
              /** @enum {string} */
              status: 'completed' | 'pending' | 'rejected';
              uploadUrl: string;
            }[];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_files_uploads: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @enum {string} */
          purpose: 'avatar' | 'blog' | 'product' | 'return' | 'review' | 'support';
          resourceId?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              allowedMimeTypes: string[];
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              fileId: string | null;
              id: string;
              maxBytes: number;
              private: boolean;
              publicId: string;
              /** @enum {string} */
              purpose: 'avatar' | 'blog' | 'product' | 'return' | 'review' | 'support';
              resourceId: string | null;
              /** @enum {string} */
              status: 'completed' | 'pending' | 'rejected';
              uploadUrl: string;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_files_uploads_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['UploadTicket'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_files_uploads_id_complete: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['UploadTicket'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_files_uploads_batch: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          names: string[];
          /** @enum {string} */
          purpose: 'avatar' | 'blog' | 'product' | 'return' | 'review' | 'support';
          resourceId?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              batchId: string;
              tickets: {
                allowedMimeTypes: string[];
                /**
                 * Format: date-time
                 * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
                 */
                expiresAt: string;
                /**
                 * Format: uuid
                 * @description Định danh UUID.
                 */
                fileId: string | null;
                id: string;
                maxBytes: number;
                name: string;
                private: boolean;
                publicId: string;
                /** @enum {string} */
                purpose: 'avatar' | 'blog' | 'product' | 'return' | 'review' | 'support';
                resourceId: string | null;
                /** @enum {string} */
                status: 'completed' | 'pending' | 'rejected';
                uploadUrl: string;
              }[];
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_files_uploads_batch_complete: {
    parameters: {
      query?: never;
      header: {
        /** @description Dùng lại đúng key khi retry cùng payload; khác payload sẽ trả 409. */
        'Idempotency-Key': string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          ticketIds: string[];
        };
      };
    };
    responses: {
      /** @description Đã nhận; theo dõi qua process trả về. */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              errorCode: string | null;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              failed: number;
              id: string;
              /** @enum {string} */
              kind: 'data.export' | 'data.import' | 'media.batch';
              /** @enum {string} */
              phase: 'apply' | 'generate' | 'validate' | 'verify';
              processed: number;
              progress: number;
              result: {
                downloadUrl: string | null;
                failed: number;
                resourceIds: string[];
                succeeded: number;
                total: number;
              } | null;
              /** @enum {string} */
              state:
                | 'awaiting_confirmation'
                | 'cancelled'
                | 'completed'
                | 'completed_with_errors'
                | 'failed'
                | 'queued'
                | 'running';
              succeeded: number;
              total: number;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              updatedAt: string;
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_internal_metrics: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              outbox: {
                deadLetter: number;
                overdue: number;
                pending: number;
              };
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              workerLastSeenAt: string | null;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_me_capabilities: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              contractVersion: string;
              rules: components['schemas']['AbilityRule'][];
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_me_email_change_requests: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          currentPassword: string;
          /** Format: email */
          email: string;
        };
      };
    };
    responses: {
      /** @description Đã nhận; theo dõi qua process trả về. */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accepted: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_me_email_changes_confirm: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          token: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              changed: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_me_notification_preferences: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['NotificationPreferences'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_me_notification_preferences: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          marketingEmail: boolean;
          stockEmail: boolean;
          transactionalEmail: boolean;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['NotificationPreferences'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_me_preferences: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              locale: string;
              timezone: string;
              version: number;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_me_preferences: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          /** @enum {string} */
          locale: 'en' | 'vi';
          timezone: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              locale: string;
              timezone: string;
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_me_profile: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['User'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_me_profile: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          avatarStorageId?: string;
          displayName?: string;
          expectedVersion: number;
          phone?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['User'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_me_sessions: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              id: string;
              revokedAt: null;
            }[];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_me_sessions_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              revoked: boolean;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_me_sessions_revoke_others: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              revoked: boolean;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_navigation_placement: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        placement: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              items: components['schemas']['NavigationItem'][];
              placement: string;
            };
            message?: string;
          };
        };
      };
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_notifications: {
    parameters: {
      query?: {
        createdFrom?: string;
        createdTo?: string;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        readStatus?: 'all' | 'read' | 'unread';
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'title' | 'type';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        type?: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Notification'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_notifications_id_read: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              read: boolean;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_notifications_read_all: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              read: boolean;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_notifications_unread_count: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              count: number;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_order_items_id_reviews: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          comment: string;
          imageIds?: string[];
          rating: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Review'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_orders: {
    parameters: {
      query?: {
        createdFrom?: string;
        createdTo?: string;
        maxTotal?: number;
        minTotal?: number;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        paymentStatus?: 'failed' | 'paid' | 'pending';
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        shipmentStatus?: 'cancelled' | 'delivered' | 'pending' | 'shipped';
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'id' | 'userEmail' | 'status' | 'total' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'cancelled' | 'completed' | 'paid' | 'pending' | 'shipping';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Order'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_orders: {
    parameters: {
      query?: never;
      header: {
        /** @description Dùng lại đúng key khi retry cùng payload; khác payload sẽ trả 409. */
        'Idempotency-Key': string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          addressId?: string;
          couponCode?: string;
          items?: {
            productId: string;
            quantity: number;
          }[];
          quoteId?: string;
          shippingAddress?: components['schemas']['ShippingAddressInput'];
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Order'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_orders_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Order'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_orders_id_cancel: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Order'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_orders_id_cancellation_requests: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          items?: components['schemas']['OrderQuantityInput'][];
          reason: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['CancellationRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_orders_id_confirm: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              lifecycleStatus: components['schemas']['OrderLifecycleStatus'];
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_orders_id_events: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              detail: components['schemas']['JsonValue'];
              id: string;
              type: string;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_orders_id_exchanges: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          items: {
            /** Format: uuid */
            orderItemId: string;
            quantity: number;
            /** Format: uuid */
            variantId: string;
          }[];
          reason: string;
          returnId: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ExchangeRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_orders_id_payment_attempts: {
    parameters: {
      query?: never;
      header: {
        /** @description Dùng lại đúng key khi retry cùng payload; khác payload sẽ trả 409. */
        'Idempotency-Key': string;
      };
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          /** @enum {string} */
          provider: 'cod' | 'mock' | 'stripe';
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              amount: number;
              checkoutUrl: string | null;
              currency: string;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              id: string;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              orderId: string;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              paidAt: string | null;
              provider: components['schemas']['PaymentProvider'];
              /** @enum {string} */
              reconciliation:
                | 'duplicate_charge'
                | 'late_paid'
                | 'matched'
                | 'mismatch'
                | 'unreconciled';
              replayed: boolean;
              status: components['schemas']['PaymentAttemptStatus'];
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_orders_id_payments: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['PaymentAttempt'][];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_orders_id_refunds: {
    parameters: {
      query?: never;
      header: {
        /** @description Dùng lại đúng key khi retry cùng payload; khác payload sẽ trả 409. */
        'Idempotency-Key': string;
      };
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          amount?: number;
          reason: string;
          returnId?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              amount: number;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              attemptId: string | null;
              attemptNumber: number;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              externalId: string | null;
              id: string;
              manualReference: string | null;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              orderId: string;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              paymentId: string;
              processingStatus: components['schemas']['RefundAttemptStatus'];
              reason?: string | null;
              replayed: boolean;
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              returnId: string | null;
              status: components['schemas']['RefundStatus'];
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_orders_id_returns: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          evidenceIds?: string[];
          expectedVersion: number;
          items?: components['schemas']['OrderQuantityInput'][];
          reason: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReturnRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_orders_id_shipments: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['FulfillmentShipment'][];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_orders_id_shipments: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          carrier: string;
          expectedVersion: number;
          items?: components['schemas']['OrderQuantityInput'][];
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['FulfillmentShipment'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_orders_id_start_processing: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              lifecycleStatus: components['schemas']['OrderLifecycleStatus'];
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_orders_mine: {
    parameters: {
      query?: {
        createdFrom?: string;
        createdTo?: string;
        maxTotal?: number;
        minTotal?: number;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        paymentStatus?: 'failed' | 'paid' | 'pending';
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        shipmentStatus?: 'cancelled' | 'delivered' | 'pending' | 'shipped';
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'id' | 'userEmail' | 'status' | 'total' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'cancelled' | 'completed' | 'paid' | 'pending' | 'shipping';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Order'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_pages_slug: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        slug: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              body: components['schemas']['ContentBlock'][];
              excerpt: string;
              id: string;
              images: {
                id: string;
                url: string;
              }[];
              kind: components['schemas']['ContentKind'];
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              publishedAt: string;
              redirect: string | null;
              seoDescription: string;
              seoTitle: string;
              slug: string;
              taxonomyIds: string[];
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              thumbnailFileId: string | null;
              thumbnailUrl: string;
              title: string;
              version: number;
            };
            message?: string;
          };
        };
      };
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_payments_id_mock_pay: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data:
              | {
                  accepted: boolean;
                  duplicate?: null;
                  late?: null;
                  reason: string;
                  replayed?: null;
                }
              | {
                  accepted: boolean;
                  duplicate?: null;
                  late?: null;
                  reason?: null;
                  replayed: boolean;
                }
              | {
                  accepted: boolean;
                  duplicate: boolean;
                  late: boolean;
                  reason?: null;
                  replayed?: null;
                };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_payments_webhook_stripe: {
    parameters: {
      query?: never;
      header: {
        'Stripe-Signature': string;
      };
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': Record<string, never>;
      };
    };
    responses: {
      /** @description Đã nhận event (event trùng được bỏ qua). */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
      400: components['responses']['ValidationError'];
    };
  };
  get_api_policies_current: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              body: components['schemas']['ContentBlock'][];
              excerpt: string;
              id: string;
              images: {
                id: string;
                url: string;
              }[];
              kind: components['schemas']['ContentKind'];
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              publishedAt: string;
              seoDescription: string;
              seoTitle: string;
              slug: string;
              taxonomyIds: string[];
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              thumbnailFileId: string | null;
              thumbnailUrl: string;
              title: string;
              version: number;
            }[];
            message?: string;
          };
        };
      };
      429: components['responses']['RateLimited'];
    };
  };
  get_api_post_categories: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'name' | 'slug' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              name: string;
              slug: string;
            }[];
            message?: string;
            meta?: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_post_tags: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'name' | 'slug' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              name: string;
              slug: string;
            }[];
            message?: string;
            meta?: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_posts: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'title' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        taxonomyId?: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              body: components['schemas']['ContentBlock'][];
              excerpt: string;
              id: string;
              images: {
                id: string;
                url: string;
              }[];
              kind: components['schemas']['ContentKind'];
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              publishedAt: string;
              seoDescription: string;
              seoTitle: string;
              slug: string;
              taxonomyIds: string[];
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              thumbnailFileId: string | null;
              thumbnailUrl: string;
              title: string;
              version: number;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_posts_slug: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        slug: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              body: components['schemas']['ContentBlock'][];
              excerpt: string;
              id: string;
              images: {
                id: string;
                url: string;
              }[];
              kind: components['schemas']['ContentKind'];
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              publishedAt: string;
              redirect: string | null;
              seoDescription: string;
              seoTitle: string;
              slug: string;
              taxonomyIds: string[];
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              thumbnailFileId: string | null;
              thumbnailUrl: string;
              title: string;
              version: number;
            };
            message?: string;
          };
        };
      };
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_processes: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              errorCode: string | null;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              failed: number;
              id: string;
              /** @enum {string} */
              kind: 'data.export' | 'data.import' | 'media.batch';
              /** @enum {string} */
              phase: 'apply' | 'generate' | 'validate' | 'verify';
              processed: number;
              progress: number;
              result: {
                downloadUrl: string | null;
                failed: number;
                resourceIds: string[];
                succeeded: number;
                total: number;
              } | null;
              /** @enum {string} */
              state:
                | 'awaiting_confirmation'
                | 'cancelled'
                | 'completed'
                | 'completed_with_errors'
                | 'failed'
                | 'queued'
                | 'running';
              succeeded: number;
              total: number;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              updatedAt: string;
              version: number;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_processes_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              errorCode: string | null;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              failed: number;
              id: string;
              /** @enum {string} */
              kind: 'data.export' | 'data.import' | 'media.batch';
              /** @enum {string} */
              phase: 'apply' | 'generate' | 'validate' | 'verify';
              processed: number;
              progress: number;
              result: {
                downloadUrl: string | null;
                failed: number;
                resourceIds: string[];
                succeeded: number;
                total: number;
              } | null;
              /** @enum {string} */
              state:
                | 'awaiting_confirmation'
                | 'cancelled'
                | 'completed'
                | 'completed_with_errors'
                | 'failed'
                | 'queued'
                | 'running';
              succeeded: number;
              total: number;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              updatedAt: string;
              version: number;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_processes_id_cancel: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              errorCode: string | null;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              failed: number;
              id: string;
              /** @enum {string} */
              kind: 'data.export' | 'data.import' | 'media.batch';
              /** @enum {string} */
              phase: 'apply' | 'generate' | 'validate' | 'verify';
              processed: number;
              progress: number;
              result: {
                downloadUrl: string | null;
                failed: number;
                resourceIds: string[];
                succeeded: number;
                total: number;
              } | null;
              /** @enum {string} */
              state:
                | 'awaiting_confirmation'
                | 'cancelled'
                | 'completed'
                | 'completed_with_errors'
                | 'failed'
                | 'queued'
                | 'running';
              succeeded: number;
              total: number;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              updatedAt: string;
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_processes_id_confirm: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
        };
      };
    };
    responses: {
      /** @description Đã nhận; theo dõi qua process trả về. */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              createdAt: string;
              errorCode: string | null;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              expiresAt: string;
              failed: number;
              id: string;
              /** @enum {string} */
              kind: 'data.export' | 'data.import' | 'media.batch';
              /** @enum {string} */
              phase: 'apply' | 'generate' | 'validate' | 'verify';
              processed: number;
              progress: number;
              result: {
                downloadUrl: string | null;
                failed: number;
                resourceIds: string[];
                succeeded: number;
                total: number;
              } | null;
              /** @enum {string} */
              state:
                | 'awaiting_confirmation'
                | 'cancelled'
                | 'completed'
                | 'completed_with_errors'
                | 'failed'
                | 'queued'
                | 'running';
              succeeded: number;
              total: number;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              updatedAt: string;
              version: number;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_processes_id_download: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description File riêng tư, chỉ chủ sở hữu tải được. */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/octet-stream': string;
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_processes_id_items: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'index' | 'state' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              data: components['schemas']['JsonValue'];
              index: number;
              issues: {
                code: string;
                field?: string;
                fileName?: string;
                item: number;
                message: string;
              }[];
              result: components['schemas']['JsonValue'];
              /** @enum {string} */
              state: 'applied' | 'failed' | 'invalid' | 'valid';
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_products: {
    parameters: {
      query?: {
        /** @description Tồn khả dụng của cùng SKU active: in_stock khi on_hand - reserved > 0; out_of_stock khi <= 0. */
        availability?: 'in_stock' | 'out_of_stock';
        /** @description UUID danh mục, lặp tham số để chọn nhiều (`?categoryId=a&categoryId=b`, tối đa 20); sản phẩm thuộc một trong các danh mục. */
        categoryId?: string[];
        /** @description Lặp tham số để chọn nhiều màu (`?color=black&color=white`, OR trong nhóm, tối đa 20); API chuyển thành chữ thường. Size, màu, giá và availability phải khớp trên cùng một SKU active. */
        color?: string[];
        /** @description Giá SKU active tối đa (VND), bao gồm biên; phải >= minPrice. Validator numeric cho phép số thập phân. */
        maxPrice?: number;
        /** @description Tồn khả dụng tổng hợp Product.stock tối đa, bao gồm biên; phải >= minStock. */
        maxStock?: number;
        /** @description Giá SKU active tối thiểu (VND), bao gồm biên; cùng SKU phải khớp mọi filter variant. Validator numeric cho phép số thập phân. */
        minPrice?: number;
        /** @description Điểm trung bình tối thiểu (1–5) của các đánh giá published; sản phẩm chưa có đánh giá không khớp. */
        minRating?: number;
        /** @description Tồn khả dụng tổng hợp Product.stock tối thiểu, bao gồm biên; khác tồn của SKU dùng cho availability. */
        minStock?: number;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Tìm chuỗi con literal, không phân biệt hoa thường, trong tên hoặc mô tả; %, _ không phải wildcard. */
        q?: string;
        /** @description Lặp tham số để chọn nhiều size (`?size=M&size=L`, OR trong nhóm, tối đa 20); API chuyển thành chữ HOA. Size, màu, giá và availability phải khớp trên cùng một SKU active. */
        size?: string[];
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'name' | 'price' | 'stock' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": [
           *         {
           *           "id": "11111111-1111-4111-8111-111111111111",
           *           "name": "Áo thun cotton P4",
           *           "slug": "ao-thun-cotton-p4",
           *           "status": "active",
           *           "price": 250000,
           *           "stock": 12,
           *           "description": "Áo thun cotton thoáng mát",
           *           "brand": "P4",
           *           "material": "Cotton",
           *           "careInstructions": "Giặt nhẹ ở 30°C",
           *           "seoTitle": "Áo thun cotton P4",
           *           "seoDescription": "Áo thun cotton cho mỗi ngày",
           *           "sizeGuideId": null,
           *           "version": 1,
           *           "createdAt": "2026-12-01T08:00:00.000Z",
           *           "updatedAt": "2026-12-01T08:00:00.000Z",
           *           "categoryId": "22222222-2222-4222-8222-222222222222",
           *           "category": {
           *             "id": "22222222-2222-4222-8222-222222222222",
           *             "name": "Áo thun",
           *             "slug": "ao-thun",
           *             "description": "Áo thun cotton hằng ngày"
           *           },
           *           "thumbnailId": "33333333-3333-4333-8333-333333333333",
           *           "thumbnailUrl": "https://images.example.com/p4/ao-thun.jpg",
           *           "thumbnail": {
           *             "fileId": "33333333-3333-4333-8333-333333333333",
           *             "url": "https://images.example.com/p4/ao-thun.jpg",
           *             "storageId": "p4/products/ao-thun"
           *           },
           *           "images": [
           *             {
           *               "id": "44444444-4444-4444-8444-444444444444",
           *               "fileId": "55555555-5555-4555-8555-555555555555",
           *               "storageId": "p4/products/ao-thun-back",
           *               "url": "https://images.example.com/p4/ao-thun-back.jpg",
           *               "sortOrder": 0
           *             }
           *           ]
           *         }
           *       ],
           *       "meta": {
           *         "page": 1,
           *         "pageSize": 10,
           *         "total": 1,
           *         "totalPages": 1
           *       }
           *     }
           */
          'application/json': {
            data: components['schemas']['Product'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_products: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          brand?: string;
          careInstructions?: string;
          categoryId?: string;
          description?: string;
          expectedVersion?: number;
          imageStorageIds?: string[];
          material?: string;
          name: string;
          price: number;
          seoDescription?: string;
          seoTitle?: string;
          sizeGuideId?: string;
          slug?: string;
          stock?: number;
          thumbnailStorageId?: string;
          /** @description Atomic SKU diff. Delete deactivates (history and inventory retained). Stock is create-only. Sold identity and reservation rules apply. Exactly one active default is ensured. */
          variants?: {
            create?: {
              barcode?: string | null;
              color: string;
              imageIds?: string[];
              /** @description Ordered storage IDs from product attachments, existing images of this SKU, or completed product uploads owned by the actor. New uploads attach only to the SKU. Unknown, foreign, or detached product images return 422 at the variant row path. */
              imageStorageIds?: string[];
              isDefault?: boolean;
              price: number;
              size: string;
              sku: string;
              /** @enum {string} */
              status?: 'active' | 'inactive';
              stock?: number;
            }[];
            delete?: string[];
            update?: {
              barcode?: string | null;
              color?: string;
              expectedVersion?: number;
              /** Format: uuid */
              id: string;
              imageIds?: string[];
              /** @description Ordered storage IDs from product attachments, existing images of this SKU, or completed product uploads owned by the actor. New uploads attach only to the SKU. Unknown, foreign, or detached product images return 422 at the variant row path. */
              imageStorageIds?: string[];
              isDefault?: boolean;
              price?: number;
              size?: string;
              sku?: string;
              /** @enum {string} */
              status?: 'active' | 'inactive';
            }[];
          };
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Product'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_products_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description ID sản phẩm (cột STRING, không bắt buộc UUID); lấy từ data của danh sách sản phẩm. */
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": {
           *         "id": "11111111-1111-4111-8111-111111111111",
           *         "name": "Áo thun cotton P4",
           *         "slug": "ao-thun-cotton-p4",
           *         "status": "active",
           *         "price": 250000,
           *         "stock": 12,
           *         "description": "Áo thun cotton thoáng mát",
           *         "brand": "P4",
           *         "material": "Cotton",
           *         "careInstructions": "Giặt nhẹ ở 30°C",
           *         "seoTitle": "Áo thun cotton P4",
           *         "seoDescription": "Áo thun cotton cho mỗi ngày",
           *         "sizeGuideId": null,
           *         "version": 1,
           *         "createdAt": "2026-12-01T08:00:00.000Z",
           *         "updatedAt": "2026-12-01T08:00:00.000Z",
           *         "categoryId": "22222222-2222-4222-8222-222222222222",
           *         "category": {
           *           "id": "22222222-2222-4222-8222-222222222222",
           *           "name": "Áo thun",
           *           "slug": "ao-thun",
           *           "description": "Áo thun cotton hằng ngày"
           *         },
           *         "thumbnailId": "33333333-3333-4333-8333-333333333333",
           *         "thumbnailUrl": "https://images.example.com/p4/ao-thun.jpg",
           *         "thumbnail": {
           *           "fileId": "33333333-3333-4333-8333-333333333333",
           *           "url": "https://images.example.com/p4/ao-thun.jpg",
           *           "storageId": "p4/products/ao-thun"
           *         },
           *         "images": [
           *           {
           *             "id": "44444444-4444-4444-8444-444444444444",
           *             "fileId": "55555555-5555-4555-8555-555555555555",
           *             "storageId": "p4/products/ao-thun-back",
           *             "url": "https://images.example.com/p4/ao-thun-back.jpg",
           *             "sortOrder": 0
           *           }
           *         ]
           *       }
           *     }
           */
          'application/json': {
            data: components['schemas']['Product'];
            message?: string;
          };
        };
      };
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  put_api_products_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          brand?: string;
          careInstructions?: string;
          categoryId?: string;
          description?: string;
          expectedVersion?: number;
          /** @description Complete ordered gallery excluding the thumbnail. Omission preserves it; an empty list detaches all images. Existing product files need no upload ticket; new files require an owned completed product upload. */
          imageStorageIds?: string[];
          material?: string;
          name?: string;
          price?: number;
          seoDescription?: string;
          seoTitle?: string;
          sizeGuideId?: string;
          slug?: string;
          stock?: number;
          /** @description Owned product upload or storage ID already attached to this product. Null clears the thumbnail; omission preserves it. The thumbnail is excluded from the gallery. */
          thumbnailStorageId?: string | null;
          /** @description Atomic SKU diff. Delete deactivates (history and inventory retained). Stock is create-only. Sold identity and reservation rules apply. Exactly one active default is ensured. */
          variants?: {
            create?: {
              barcode?: string | null;
              color: string;
              imageIds?: string[];
              /** @description Ordered storage IDs from product attachments, existing images of this SKU, or completed product uploads owned by the actor. New uploads attach only to the SKU. Unknown, foreign, or detached product images return 422 at the variant row path. */
              imageStorageIds?: string[];
              isDefault?: boolean;
              price: number;
              size: string;
              sku: string;
              /** @enum {string} */
              status?: 'active' | 'inactive';
              stock?: number;
            }[];
            delete?: string[];
            update?: {
              barcode?: string | null;
              color?: string;
              expectedVersion?: number;
              /** Format: uuid */
              id: string;
              imageIds?: string[];
              /** @description Ordered storage IDs from product attachments, existing images of this SKU, or completed product uploads owned by the actor. New uploads attach only to the SKU. Unknown, foreign, or detached product images return 422 at the variant row path. */
              imageStorageIds?: string[];
              isDefault?: boolean;
              price?: number;
              size?: string;
              sku?: string;
              /** @enum {string} */
              status?: 'active' | 'inactive';
            }[];
          };
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Product'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_products_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Product'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_products_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          brand?: string;
          careInstructions?: string;
          categoryId?: string;
          description?: string;
          expectedVersion?: number;
          /** @description Complete ordered gallery excluding the thumbnail. Omission preserves it; an empty list detaches all images. Existing product files need no upload ticket; new files require an owned completed product upload. */
          imageStorageIds?: string[];
          material?: string;
          name?: string;
          price?: number;
          seoDescription?: string;
          seoTitle?: string;
          sizeGuideId?: string;
          slug?: string;
          stock?: number;
          /** @description Owned product upload or storage ID already attached to this product. Null clears the thumbnail; omission preserves it. The thumbnail is excluded from the gallery. */
          thumbnailStorageId?: string | null;
          /** @description Atomic SKU diff. Delete deactivates (history and inventory retained). Stock is create-only. Sold identity and reservation rules apply. Exactly one active default is ensured. */
          variants?: {
            create?: {
              barcode?: string | null;
              color: string;
              imageIds?: string[];
              /** @description Ordered storage IDs from product attachments, existing images of this SKU, or completed product uploads owned by the actor. New uploads attach only to the SKU. Unknown, foreign, or detached product images return 422 at the variant row path. */
              imageStorageIds?: string[];
              isDefault?: boolean;
              price: number;
              size: string;
              sku: string;
              /** @enum {string} */
              status?: 'active' | 'inactive';
              stock?: number;
            }[];
            delete?: string[];
            update?: {
              barcode?: string | null;
              color?: string;
              expectedVersion?: number;
              /** Format: uuid */
              id: string;
              imageIds?: string[];
              /** @description Ordered storage IDs from product attachments, existing images of this SKU, or completed product uploads owned by the actor. New uploads attach only to the SKU. Unknown, foreign, or detached product images return 422 at the variant row path. */
              imageStorageIds?: string[];
              isDefault?: boolean;
              price?: number;
              size?: string;
              sku?: string;
              /** @enum {string} */
              status?: 'active' | 'inactive';
            }[];
          };
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Product'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      422: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_products_id_images: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          sortOrder?: number;
          storageId: string;
        } & {
          sortOrder?: number;
          storageId: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ProductImage'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_products_id_images_imageId: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
        imageId: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              ok: boolean;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_products_id_publication: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          /** @enum {string} */
          status: 'active' | 'archived' | 'draft' | 'inactive';
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Product'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_products_id_review_summary: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description ID sản phẩm (cột STRING, không bắt buộc UUID); lấy từ data của danh sách sản phẩm. */
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": {
           *         "count": 1,
           *         "average": 5,
           *         "distribution": [
           *           {
           *             "rating": 1,
           *             "count": 0
           *           },
           *           {
           *             "rating": 2,
           *             "count": 0
           *           },
           *           {
           *             "rating": 3,
           *             "count": 0
           *           },
           *           {
           *             "rating": 4,
           *             "count": 0
           *           },
           *           {
           *             "rating": 5,
           *             "count": 1
           *           }
           *         ]
           *       }
           *     }
           */
          'application/json': {
            data: {
              average: number;
              count: number;
              distribution: {
                count: number;
                rating: number;
              }[];
            };
            message?: string;
          };
        };
      };
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_products_id_reviews: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Tìm chuỗi con literal trong comment của đánh giá published, không phân biệt hoa thường. */
        q?: string;
        /** @description Chỉ lấy đánh giá có đúng số sao này (số nguyên 1–5). */
        rating?: number;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'rating' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path: {
        /** @description ID sản phẩm (cột STRING, không bắt buộc UUID); lấy từ data của danh sách sản phẩm. */
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": [
           *         {
           *           "id": "77777777-7777-4777-8777-777777777777",
           *           "productId": "11111111-1111-4111-8111-111111111111",
           *           "userId": "88888888-8888-4888-8888-888888888888",
           *           "rating": 5,
           *           "comment": "Vải mềm, đúng size.",
           *           "createdAt": "2026-12-02T08:00:00.000Z",
           *           "moderationStatus": "published",
           *           "verifiedPurchase": true,
           *           "imageIds": [],
           *           "reply": null,
           *           "version": 1
           *         }
           *       ],
           *       "meta": {
           *         "page": 1,
           *         "pageSize": 10,
           *         "total": 1,
           *         "totalPages": 1
           *       }
           *     }
           */
          'application/json': {
            data: components['schemas']['Review'][];
            message?: string;
            meta?: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_products_id_reviews: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          comment: string;
          imageIds?: string[];
          orderItemId?: string;
          rating: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Review'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_products_id_reviews_reviewId: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
        reviewId: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              ok: boolean;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_products_id_variants: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description ID sản phẩm (cột STRING, không bắt buộc UUID); lấy từ data của danh sách sản phẩm. */
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": [
           *         {
           *           "id": "66666666-6666-4666-8666-666666666666",
           *           "productId": "11111111-1111-4111-8111-111111111111",
           *           "sku": "P4-COTTON-M-BLACK",
           *           "barcode": null,
           *           "size": "M",
           *           "color": "black",
           *           "price": 250000,
           *           "status": "active",
           *           "isDefault": true,
           *           "images": [],
           *           "imageIds": [],
           *           "available": 12,
           *           "version": 1
           *         }
           *       ]
           *     }
           */
          'application/json': {
            data: components['schemas']['ProductVariant'][];
            message?: string;
          };
        };
      };
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_products_id_variants: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          barcode?: string;
          color: string;
          isDefault?: boolean;
          price: number;
          size: string;
          sku: string;
          /** @enum {string} */
          status?: 'active' | 'inactive';
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ProductVariant'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_products_id_variants_variantId: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
        variantId: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          barcode?: string;
          color?: string;
          expectedVersion: number;
          isDefault?: boolean;
          price?: number;
          size?: string;
          sku?: string;
          /** @enum {string} */
          status?: 'active' | 'inactive';
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ProductVariant'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_products_id_variants_variantId_images: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
        variantId: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          imageIds: string[];
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ProductVariant'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_products_by_slug_slug: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        /** @description Slug hiện tại hoặc slug cũ. Đọc data.product; data.redirect là slug hiện tại nếu dùng slug cũ, ngược lại null (không phải HTTP redirect). */
        slug: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": {
           *         "product": {
           *           "id": "11111111-1111-4111-8111-111111111111",
           *           "name": "Áo thun cotton P4",
           *           "slug": "ao-thun-cotton-p4",
           *           "status": "active",
           *           "price": 250000,
           *           "stock": 12,
           *           "description": "Áo thun cotton thoáng mát",
           *           "brand": "P4",
           *           "material": "Cotton",
           *           "careInstructions": "Giặt nhẹ ở 30°C",
           *           "seoTitle": "Áo thun cotton P4",
           *           "seoDescription": "Áo thun cotton cho mỗi ngày",
           *           "sizeGuideId": null,
           *           "version": 1,
           *           "createdAt": "2026-12-01T08:00:00.000Z",
           *           "updatedAt": "2026-12-01T08:00:00.000Z",
           *           "categoryId": "22222222-2222-4222-8222-222222222222",
           *           "category": {
           *             "id": "22222222-2222-4222-8222-222222222222",
           *             "name": "Áo thun",
           *             "slug": "ao-thun",
           *             "description": "Áo thun cotton hằng ngày"
           *           },
           *           "thumbnailId": "33333333-3333-4333-8333-333333333333",
           *           "thumbnailUrl": "https://images.example.com/p4/ao-thun.jpg",
           *           "thumbnail": {
           *             "fileId": "33333333-3333-4333-8333-333333333333",
           *             "url": "https://images.example.com/p4/ao-thun.jpg",
           *             "storageId": "p4/products/ao-thun"
           *           },
           *           "images": [
           *             {
           *               "id": "44444444-4444-4444-8444-444444444444",
           *               "fileId": "55555555-5555-4555-8555-555555555555",
           *               "storageId": "p4/products/ao-thun-back",
           *               "url": "https://images.example.com/p4/ao-thun-back.jpg",
           *               "sortOrder": 0
           *             }
           *           ]
           *         },
           *         "redirect": null
           *       }
           *     }
           */
          'application/json': {
            data:
              | {
                  product: components['schemas']['Product'];
                  redirect: null;
                }
              | {
                  product: components['schemas']['Product'];
                  redirect: string;
                };
            message?: string;
          };
        };
      };
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_products_facets: {
    parameters: {
      query?: {
        /** @description Tồn khả dụng của cùng SKU active: in_stock khi on_hand - reserved > 0; out_of_stock khi <= 0. */
        availability?: 'in_stock' | 'out_of_stock';
        /** @description UUID danh mục, lặp tham số để chọn nhiều (`?categoryId=a&categoryId=b`, tối đa 20); sản phẩm thuộc một trong các danh mục. */
        categoryId?: string[];
        /** @description Lặp tham số để chọn nhiều màu (`?color=black&color=white`, OR trong nhóm, tối đa 20); API chuyển thành chữ thường. Size, màu, giá và availability phải khớp trên cùng một SKU active. */
        color?: string[];
        /** @description Giá SKU active tối đa (VND), bao gồm biên; phải >= minPrice. Validator numeric cho phép số thập phân. */
        maxPrice?: number;
        /** @description Tồn khả dụng tổng hợp Product.stock tối đa, bao gồm biên; phải >= minStock. */
        maxStock?: number;
        /** @description Giá SKU active tối thiểu (VND), bao gồm biên; cùng SKU phải khớp mọi filter variant. Validator numeric cho phép số thập phân. */
        minPrice?: number;
        /** @description Điểm trung bình tối thiểu (1–5) của các đánh giá published; sản phẩm chưa có đánh giá không khớp. */
        minRating?: number;
        /** @description Tồn khả dụng tổng hợp Product.stock tối thiểu, bao gồm biên; khác tồn của SKU dùng cho availability. */
        minStock?: number;
        /** @description Được validator chấp nhận nhưng không phân trang facets. */
        page?: number;
        /** @description Được validator chấp nhận nhưng không giới hạn số facet. */
        pageSize?: number;
        /** @description Tìm chuỗi con literal, không phân biệt hoa thường, trong tên hoặc mô tả; %, _ không phải wildcard. */
        q?: string;
        /** @description Lặp tham số để chọn nhiều size (`?size=M&size=L`, OR trong nhóm, tối đa 20); API chuyển thành chữ HOA. Size, màu, giá và availability phải khớp trên cùng một SKU active. */
        size?: string[];
        /** @description Được validator chấp nhận nhưng facets có thứ tự riêng theo size/màu/tên danh mục. */
        sortBy?: 'name' | 'price' | 'stock' | 'createdAt';
        /** @description Được validator chấp nhận nhưng không đổi thứ tự facets. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": {
           *         "sizes": [
           *           {
           *             "value": "M",
           *             "count": 1
           *           }
           *         ],
           *         "colors": [
           *           {
           *             "value": "black",
           *             "count": 1
           *           }
           *         ],
           *         "categories": [
           *           {
           *             "id": "22222222-2222-4222-8222-222222222222",
           *             "name": "Áo thun",
           *             "count": 1
           *           }
           *         ],
           *         "range": {
           *           "minPrice": 250000,
           *           "maxPrice": 250000,
           *           "total": 1
           *         }
           *       }
           *     }
           */
          'application/json': {
            data: {
              /** @description Danh mục khả dụng: bỏ categoryId, giữ các filter khác. */
              categories: {
                /** @description Số sản phẩm phân biệt khớp giá trị này, không phải số SKU. */
                count: number;
                /**
                 * Format: uuid
                 * @description UUID danh mục.
                 */
                id: string;
                /** @description Tên danh mục để hiển thị. */
                name: string;
              }[];
              /** @description Màu khả dụng: bỏ filter color, giữ các filter khác; không liệt kê default. */
              colors: {
                /** @description Số sản phẩm phân biệt khớp giá trị này, không phải số SKU. */
                count: number;
                /** @description Giá trị gửi lại vào filter tương ứng. */
                value: string;
              }[];
              /** @description Khoảng giá SKU active bỏ minPrice/maxPrice; total vẫn áp dụng mọi filter. Không có SKU: minPrice/maxPrice null, total 0. */
              range: {
                /** @description Giá SKU active lớn nhất, số nguyên VND; null nếu không có SKU. */
                maxPrice: number | null;
                /** @description Giá SKU active nhỏ nhất, số nguyên VND; null nếu không có SKU. */
                minPrice: number | null;
                /** @description Số sản phẩm khớp mọi filter, bằng meta.total của list cùng query. */
                total: number;
              } | null;
              /** @description Size khả dụng: bỏ filter size, giữ các filter khác; không liệt kê default. */
              sizes: {
                /** @description Số sản phẩm phân biệt khớp giá trị này, không phải số SKU. */
                count: number;
                /** @description Giá trị gửi lại vào filter tương ứng. */
                value: string;
              }[];
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_refunds: {
    parameters: {
      query?: {
        createdFrom?: string;
        createdTo?: string;
        maxAmount?: number;
        minAmount?: number;
        orderId?: string;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'amount' | 'status' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'completed' | 'failed' | 'pending';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Refund'][];
            message?: string;
            meta?: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_refunds_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Refund'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_returns_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReturnRequest'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_returns_id_approve: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reason?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReturnRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_returns_id_complete: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reason?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReturnRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_returns_id_in_transit: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reason?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReturnRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_returns_id_inspect: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          inspection: components['schemas']['ReturnInspection'][];
          reason?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReturnRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_returns_id_receive: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reason?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReturnRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_returns_id_reject: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reason?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReturnRequest'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_returns_mine: {
    parameters: {
      query?: {
        orderId?: string;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'status';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?:
          | 'approved'
          | 'cancelled'
          | 'completed'
          | 'in_transit'
          | 'inspected'
          | 'received'
          | 'rejected'
          | 'requested';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ReturnRequest'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  patch_api_reviews_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          comment: string;
          expectedVersion: number;
          rating: number;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Review'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_reviews_id_moderation: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reason: string;
          /** @enum {string} */
          status: 'hidden' | 'published';
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Review'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  put_api_reviews_id_reply: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reply: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['Review'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_reviews_id_reports: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          reason: string;
        };
      };
    };
    responses: {
      /** @description Đã nhận; theo dõi qua process trả về. */
      202: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accepted: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_search_suggestions: {
    parameters: {
      query: {
        /** @description Tìm chuỗi con literal trong tên, không phân biệt hoa thường; trim, dưới 2 ký tự trả hai mảng rỗng. Tối đa 6 sản phẩm active và 4 danh mục, sắp tên tăng dần; không kiểm tra SKU như list. */
        q: string;
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          /**
           * @example {
           *       "data": {
           *         "products": [
           *           {
           *             "id": "11111111-1111-4111-8111-111111111111",
           *             "slug": "ao-thun-cotton-p4",
           *             "name": "Áo thun cotton P4",
           *             "price": 250000
           *           }
           *         ],
           *         "categories": [
           *           {
           *             "id": "22222222-2222-4222-8222-222222222222",
           *             "slug": "ao-thun",
           *             "name": "Áo thun"
           *           }
           *         ]
           *       }
           *     }
           */
          'application/json': {
            data: {
              categories: {
                /**
                 * Format: uuid
                 * @description Định danh UUID.
                 */
                id: string;
                name: string;
                slug: string;
              }[];
              products: {
                id: string;
                name: string;
                price: number;
                slug: string;
              }[];
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_shipments_id_cancel: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reference: string;
          trackingCode?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['FulfillmentShipment'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_shipments_id_deliver: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reference: string;
          trackingCode?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['FulfillmentShipment'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_shipments_id_events: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              /**
               * Format: date-time
               * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
               */
              occurredAt: string;
              type: components['schemas']['FulfillmentStatus'];
            }[];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_shipments_id_fail: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reference: string;
          trackingCode?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['FulfillmentShipment'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_shipments_id_handover: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reference: string;
          trackingCode?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['FulfillmentShipment'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_shipments_id_lose: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reference: string;
          trackingCode?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['FulfillmentShipment'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_shipments_id_out_for_delivery: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reference: string;
          trackingCode?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['FulfillmentShipment'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_shipments_id_pack: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reference: string;
          trackingCode?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['FulfillmentShipment'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_shipments_id_ready: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reference: string;
          trackingCode?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['FulfillmentShipment'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_shipments_id_return: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reference: string;
          trackingCode?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['FulfillmentShipment'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_shipping_quotes: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          city: string;
          items?: components['schemas']['CartLineInput'][];
          shippingMethodId?: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ShippingQuote'][];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_shop_config: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['ShopSettings'];
            message?: string;
          };
        };
      };
      429: components['responses']['RateLimited'];
    };
  };
  post_api_staff_invitations_accept: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          token: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              accepted: boolean;
              loginRequired: boolean;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_stock_alert_subscriptions: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          variantId: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              /** @enum {string} */
              status: 'active' | 'cancelled' | 'notified';
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              variantId: string;
            };
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_stock_alert_subscriptions_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              cancelled: boolean;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_stock_alert_subscriptions_mine: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              /** @enum {string} */
              status: 'active' | 'cancelled' | 'notified';
              /**
               * Format: uuid
               * @description Định danh UUID.
               */
              variantId: string;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_storefront_home: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              sections: {
                data:
                  | {
                      href?: null;
                      id: string;
                      items?: null;
                      placement?: null;
                      products: components['schemas']['Product'][];
                      sections?: null;
                      slug: string;
                      thumbnailUrl?: null;
                      title: string;
                    }
                  | {
                      href: string;
                      id: string;
                      items?: null;
                      /** @enum {string} */
                      placement: 'home' | 'shop';
                      products?: null;
                      sections?: null;
                      slug?: null;
                      thumbnailUrl: string;
                      title: string;
                    }
                  | {
                      href?: null;
                      id?: null;
                      items: components['schemas']['NavigationItem'][];
                      placement: string;
                      products?: null;
                      sections?: null;
                      slug?: null;
                      thumbnailUrl?: null;
                      title?: null;
                    }
                  | {
                      href?: null;
                      id?: null;
                      items?: null;
                      placement?: null;
                      products?: null;
                      sections: {
                        /**
                         * Format: uuid
                         * @description Định danh UUID.
                         */
                        entryId: string;
                        id: string;
                        /** @enum {string} */
                        type: 'banner' | 'collection';
                      }[];
                      slug?: null;
                      thumbnailUrl?: null;
                      title?: null;
                    };
                id: string;
                /** @enum {string} */
                type: 'banner' | 'collection';
              }[];
            };
            message?: string;
          };
        };
      };
      429: components['responses']['RateLimited'];
    };
  };
  post_api_support_tickets: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          attachmentIds?: string[];
          body: string;
          /** @enum {string} */
          category: 'order' | 'other' | 'payment' | 'product' | 'return';
          orderId?: string;
          subject: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SupportTicket'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_support_tickets_id: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SupportTicket'];
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_support_tickets_id_close: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          reason: string;
        };
      };
    };
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SupportTicket'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_support_tickets_id_messages: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SupportMessage'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      429: components['responses']['RateLimited'];
    };
  };
  post_api_support_tickets_id_messages: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          attachmentIds?: string[];
          body: string;
          expectedVersion: number;
          internal?: boolean;
        };
      };
    };
    responses: {
      /** @description Thành công */
      201: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SupportMessage'];
            message?: string;
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_support_tickets_mine: {
    parameters: {
      query?: {
        assigneeId?: string;
        category?: 'order' | 'other' | 'payment' | 'product' | 'return';
        orderId?: string;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'subject' | 'status';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        status?: 'closed' | 'in_progress' | 'open' | 'resolved';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: components['schemas']['SupportTicket'][];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  get_api_wishlist: {
    parameters: {
      query?: {
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
      };
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              product: components['schemas']['Product'] | null;
              productId: string;
            }[];
            message?: string;
            meta: components['schemas']['PaginationMeta'];
          };
        };
      };
      400: components['responses']['ValidationError'];
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      429: components['responses']['RateLimited'];
    };
  };
  put_api_wishlist_items_productId: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        productId: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              id: string;
              productId: string;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  delete_api_wishlist_items_productId: {
    parameters: {
      query?: never;
      header?: never;
      path: {
        productId: string;
      };
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Thành công */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            data: {
              removed: boolean;
            };
            message?: string;
          };
        };
      };
      401: components['responses']['Unauthorized'];
      403: components['responses']['Forbidden'];
      404: components['responses']['NotFound'];
      409: components['responses']['Conflict'];
      429: components['responses']['RateLimited'];
    };
  };
  get_health: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Service sẵn sàng */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            service?: string;
            status?: string;
            version?: string;
          };
        };
      };
    };
  };
  get_health_live: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Service sẵn sàng */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            status?: string;
          };
        };
      };
    };
  };
  get_health_ready: {
    parameters: {
      query?: never;
      header?: never;
      path?: never;
      cookie?: never;
    };
    requestBody?: never;
    responses: {
      /** @description Service sẵn sàng */
      200: {
        headers: {
          [name: string]: unknown;
        };
        content: {
          'application/json': {
            status?: string;
          };
        };
      };
      /** @description Chưa sẵn sàng */
      503: {
        headers: {
          [name: string]: unknown;
        };
        content?: never;
      };
    };
  };
}
