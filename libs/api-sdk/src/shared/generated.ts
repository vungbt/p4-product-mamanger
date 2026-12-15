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
     *     | Query | `GetAddressesQuery` |
     *     | Response | `GetAddressesResponse` |
     *     | Options | `getAddressesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAddresses } from '@p4/api-sdk/react';
     *     import type { GetAddressesQuery, GetAddressesResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAddressesQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'fullName',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       city: 'Hà Nội',
     *       isDefault: 'false',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAddresses({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAddressesResponse | undefined = result.data;
     *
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
     *     | Response | `PostAddressesResponse` |
     *     | Options | `postAddressesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAddresses } from '@p4/api-sdk/react';
     *     import type { PostAddressesInput, PostAddressesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAddresses();
     *
     *       const submit = (input: PostAddressesInput): Promise<PostAddressesResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PutAddressesIdResponse` |
     *     | Options | `putAddressesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutAddressesId } from '@p4/api-sdk/react';
     *     import type { PutAddressesIdInput, PutAddressesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePutAddressesId();
     *
     *       const submit = (input: PutAddressesIdInput): Promise<PutAddressesIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `DeleteAddressesIdResponse` |
     *     | Options | `deleteAddressesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteAddressesId } from '@p4/api-sdk/react';
     *     import type { DeleteAddressesIdInput, DeleteAddressesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useDeleteAddressesId();
     *
     *       const submit = (input: DeleteAddressesIdInput): Promise<DeleteAddressesIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PatchAddressesIdDefaultResponse` |
     *     | Options | `patchAddressesIdDefaultMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAddressesIdDefault } from '@p4/api-sdk/react';
     *     import type { PatchAddressesIdDefaultInput, PatchAddressesIdDefaultResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAddressesIdDefault();
     *
     *       const submit = (input: PatchAddressesIdDefaultInput): Promise<PatchAddressesIdDefaultResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminAuditLogsQuery` |
     *     | Response | `GetAdminAuditLogsResponse` |
     *     | Options | `getAdminAuditLogsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminAuditLogs } from '@p4/api-sdk/react';
     *     import type { GetAdminAuditLogsQuery, GetAdminAuditLogsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminAuditLogsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       actorId: '11111111-1111-4111-8111-111111111111',
     *       action: 'update',
     *       resourceType: 'product',
     *       resourceId: '11111111-1111-4111-8111-111111111111',
     *       outcome: 'failure',
     *       requestId: '11111111-1111-4111-8111-111111111111',
     *       createdFrom: '2026-01-31',
     *       createdTo: '2026-01-31',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminAuditLogs({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminAuditLogsResponse | undefined = result.data;
     *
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
     *     | Response | `GetAdminAuditLogsIdResponse` |
     *     | Options | `getAdminAuditLogsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminAuditLogsId } from '@p4/api-sdk/react';
     *     import type { GetAdminAuditLogsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminAuditLogsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminAuditLogsIdResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminBannersQuery` |
     *     | Response | `GetAdminBannersResponse` |
     *     | Options | `getAdminBannersQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminBanners } from '@p4/api-sdk/react';
     *     import type { GetAdminBannersQuery, GetAdminBannersResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminBannersQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'key',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       active: 'false',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminBanners({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminBannersResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminBannersResponse` |
     *     | Options | `postAdminBannersMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminBanners } from '@p4/api-sdk/react';
     *     import type { PostAdminBannersInput, PostAdminBannersResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminBanners();
     *
     *       const submit = (input: PostAdminBannersInput): Promise<PostAdminBannersResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminBannersIdResponse` |
     *     | Options | `getAdminBannersIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminBannersId } from '@p4/api-sdk/react';
     *     import type { GetAdminBannersIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminBannersId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminBannersIdResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminBannersIdResponse` |
     *     | Options | `patchAdminBannersIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminBannersId } from '@p4/api-sdk/react';
     *     import type { PatchAdminBannersIdInput, PatchAdminBannersIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminBannersId();
     *
     *       const submit = (input: PatchAdminBannersIdInput): Promise<PatchAdminBannersIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminCollectionsQuery` |
     *     | Response | `GetAdminCollectionsResponse` |
     *     | Options | `getAdminCollectionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminCollections } from '@p4/api-sdk/react';
     *     import type { GetAdminCollectionsQuery, GetAdminCollectionsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminCollectionsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'key',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       active: 'false',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminCollections({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminCollectionsResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminCollectionsResponse` |
     *     | Options | `postAdminCollectionsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminCollections } from '@p4/api-sdk/react';
     *     import type { PostAdminCollectionsInput, PostAdminCollectionsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminCollections();
     *
     *       const submit = (input: PostAdminCollectionsInput): Promise<PostAdminCollectionsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminCollectionsIdResponse` |
     *     | Options | `getAdminCollectionsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminCollectionsId } from '@p4/api-sdk/react';
     *     import type { GetAdminCollectionsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminCollectionsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminCollectionsIdResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminCollectionsIdResponse` |
     *     | Options | `patchAdminCollectionsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminCollectionsId } from '@p4/api-sdk/react';
     *     import type { PatchAdminCollectionsIdInput, PatchAdminCollectionsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminCollectionsId();
     *
     *       const submit = (input: PatchAdminCollectionsIdInput): Promise<PatchAdminCollectionsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminCouponsIdResponse` |
     *     | Options | `getAdminCouponsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminCouponsId } from '@p4/api-sdk/react';
     *     import type { GetAdminCouponsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminCouponsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminCouponsIdResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminCouponsIdRedemptionsQuery` |
     *     | Response | `GetAdminCouponsIdRedemptionsResponse` |
     *     | Options | `getAdminCouponsIdRedemptionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminCouponsIdRedemptions } from '@p4/api-sdk/react';
     *     import type { GetAdminCouponsIdRedemptionsQuery, GetAdminCouponsIdRedemptionsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminCouponsIdRedemptionsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminCouponsIdRedemptions({ params: { path: { id }, query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminCouponsIdRedemptionsResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminCustomersQuery` |
     *     | Response | `GetAdminCustomersResponse` |
     *     | Options | `getAdminCustomersQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminCustomers } from '@p4/api-sdk/react';
     *     import type { GetAdminCustomersQuery, GetAdminCustomersResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminCustomersQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'email',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminCustomers({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminCustomersResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminCustomersIdStatusResponse` |
     *     | Options | `patchAdminCustomersIdStatusMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminCustomersIdStatus } from '@p4/api-sdk/react';
     *     import type { PatchAdminCustomersIdStatusInput, PatchAdminCustomersIdStatusResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminCustomersIdStatus();
     *
     *       const submit = (input: PatchAdminCustomersIdStatusInput): Promise<PatchAdminCustomersIdStatusResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminExchangesQuery` |
     *     | Response | `GetAdminExchangesResponse` |
     *     | Options | `getAdminExchangesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminExchanges } from '@p4/api-sdk/react';
     *     import type { GetAdminExchangesQuery, GetAdminExchangesResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminExchangesQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       status: 'approved',
     *       orderId: '11111111-1111-4111-8111-111111111111',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminExchanges({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminExchangesResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminExportsResponse` |
     *     | Options | `postAdminExportsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminExports } from '@p4/api-sdk/react';
     *     import type { PostAdminExportsInput, PostAdminExportsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminExports();
     *
     *       const submit = (input: PostAdminExportsInput): Promise<PostAdminExportsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminHomeLayoutResponse` |
     *     | Options | `getAdminHomeLayoutQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminHomeLayout } from '@p4/api-sdk/react';
     *     import type { GetAdminHomeLayoutResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetAdminHomeLayout();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminHomeLayoutResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminHomeLayoutResponse` |
     *     | Options | `patchAdminHomeLayoutMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminHomeLayout } from '@p4/api-sdk/react';
     *     import type { PatchAdminHomeLayoutInput, PatchAdminHomeLayoutResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminHomeLayout();
     *
     *       const submit = (input: PatchAdminHomeLayoutInput): Promise<PatchAdminHomeLayoutResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminImportTemplatesResourceResponse` |
     *     | Options | `getAdminImportTemplatesResourceQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminImportTemplatesResource } from '@p4/api-sdk/react';
     *     import type { GetAdminImportTemplatesResourceResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(resource: string) {
     *       const result = useGetAdminImportTemplatesResource({ params: { path: { resource } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminImportTemplatesResourceResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminImportsResourceResponse` |
     *     | Options | `postAdminImportsResourceMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminImportsResource } from '@p4/api-sdk/react';
     *     import type { PostAdminImportsResourceInput, PostAdminImportsResourceResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminImportsResource();
     *
     *       const submit = (input: PostAdminImportsResourceInput): Promise<PostAdminImportsResourceResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminInventoryQuery` |
     *     | Response | `GetAdminInventoryResponse` |
     *     | Options | `getAdminInventoryQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminInventory } from '@p4/api-sdk/react';
     *     import type { GetAdminInventoryQuery, GetAdminInventoryResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminInventoryQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'sku',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       productId: '11111111-1111-4111-8111-111111111111',
     *       status: 'active',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminInventory({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminInventoryResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminInventoryAdjustmentsResponse` |
     *     | Options | `postAdminInventoryAdjustmentsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminInventoryAdjustments } from '@p4/api-sdk/react';
     *     import type { PostAdminInventoryAdjustmentsInput, PostAdminInventoryAdjustmentsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminInventoryAdjustments();
     *
     *       const submit = (input: PostAdminInventoryAdjustmentsInput): Promise<PostAdminInventoryAdjustmentsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminInventoryMovementsQuery` |
     *     | Response | `GetAdminInventoryMovementsResponse` |
     *     | Options | `getAdminInventoryMovementsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminInventoryMovements } from '@p4/api-sdk/react';
     *     import type { GetAdminInventoryMovementsQuery, GetAdminInventoryMovementsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminInventoryMovementsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       variantId: '11111111-1111-4111-8111-111111111111',
     *       kind: 'adjust',
     *       createdFrom: '2026-01-31',
     *       createdTo: '2026-01-31',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminInventoryMovements({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminInventoryMovementsResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminInventoryReceiptsResponse` |
     *     | Options | `postAdminInventoryReceiptsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminInventoryReceipts } from '@p4/api-sdk/react';
     *     import type { PostAdminInventoryReceiptsInput, PostAdminInventoryReceiptsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminInventoryReceipts();
     *
     *       const submit = (input: PostAdminInventoryReceiptsInput): Promise<PostAdminInventoryReceiptsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminInventoryReconciliationResponse` |
     *     | Options | `getAdminInventoryReconciliationQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminInventoryReconciliation } from '@p4/api-sdk/react';
     *     import type { GetAdminInventoryReconciliationResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetAdminInventoryReconciliation();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminInventoryReconciliationResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminJobsQuery` |
     *     | Response | `GetAdminJobsResponse` |
     *     | Options | `getAdminJobsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminJobs } from '@p4/api-sdk/react';
     *     import type { GetAdminJobsQuery, GetAdminJobsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminJobsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       status: 'dead_letter',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminJobs({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminJobsResponse | undefined = result.data;
     *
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
     *     | Response | `GetAdminJobsIdResponse` |
     *     | Options | `getAdminJobsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminJobsId } from '@p4/api-sdk/react';
     *     import type { GetAdminJobsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminJobsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminJobsIdResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminJobsIdRetryResponse` |
     *     | Options | `postAdminJobsIdRetryMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminJobsIdRetry } from '@p4/api-sdk/react';
     *     import type { PostAdminJobsIdRetryInput, PostAdminJobsIdRetryResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminJobsIdRetry();
     *
     *       const submit = (input: PostAdminJobsIdRetryInput): Promise<PostAdminJobsIdRetryResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminNavigationPlacementResponse` |
     *     | Options | `getAdminNavigationPlacementQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminNavigationPlacement } from '@p4/api-sdk/react';
     *     import type { GetAdminNavigationPlacementResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(placement: string) {
     *       const result = useGetAdminNavigationPlacement({ params: { path: { placement } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminNavigationPlacementResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminNavigationPlacementResponse` |
     *     | Options | `patchAdminNavigationPlacementMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminNavigationPlacement } from '@p4/api-sdk/react';
     *     import type { PatchAdminNavigationPlacementInput, PatchAdminNavigationPlacementResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminNavigationPlacement();
     *
     *       const submit = (input: PatchAdminNavigationPlacementInput): Promise<PatchAdminNavigationPlacementResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminNotificationTemplatesQuery` |
     *     | Response | `GetAdminNotificationTemplatesResponse` |
     *     | Options | `getAdminNotificationTemplatesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminNotificationTemplates } from '@p4/api-sdk/react';
     *     import type { GetAdminNotificationTemplatesQuery, GetAdminNotificationTemplatesResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminNotificationTemplatesQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'type',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       locale: 'en',
     *       type: 'order.placed',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminNotificationTemplates({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminNotificationTemplatesResponse | undefined = result.data;
     *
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
     *     | Response | `PutAdminNotificationTemplatesResponse` |
     *     | Options | `putAdminNotificationTemplatesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutAdminNotificationTemplates } from '@p4/api-sdk/react';
     *     import type { PutAdminNotificationTemplatesInput, PutAdminNotificationTemplatesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePutAdminNotificationTemplates();
     *
     *       const submit = (input: PutAdminNotificationTemplatesInput): Promise<PutAdminNotificationTemplatesResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminOperationsInventoryReconciliationResponse` |
     *     | Options | `postAdminOperationsInventoryReconciliationMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminOperationsInventoryReconciliation } from '@p4/api-sdk/react';
     *     import type { PostAdminOperationsInventoryReconciliationInput, PostAdminOperationsInventoryReconciliationResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminOperationsInventoryReconciliation();
     *
     *       const submit = (input: PostAdminOperationsInventoryReconciliationInput): Promise<PostAdminOperationsInventoryReconciliationResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminPagesQuery` |
     *     | Response | `GetAdminPagesResponse` |
     *     | Options | `getAdminPagesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPages } from '@p4/api-sdk/react';
     *     import type { GetAdminPagesQuery, GetAdminPagesResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminPagesQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'title',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       taxonomyId: '11111111-1111-4111-8111-111111111111',
     *       status: 'archived',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminPages({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminPagesResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminPagesResponse` |
     *     | Options | `postAdminPagesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPages } from '@p4/api-sdk/react';
     *     import type { PostAdminPagesInput, PostAdminPagesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminPages();
     *
     *       const submit = (input: PostAdminPagesInput): Promise<PostAdminPagesResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminPagesIdResponse` |
     *     | Options | `getAdminPagesIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPagesId } from '@p4/api-sdk/react';
     *     import type { GetAdminPagesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminPagesId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminPagesIdResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminPagesIdResponse` |
     *     | Options | `patchAdminPagesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminPagesId } from '@p4/api-sdk/react';
     *     import type { PatchAdminPagesIdInput, PatchAdminPagesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminPagesId();
     *
     *       const submit = (input: PatchAdminPagesIdInput): Promise<PatchAdminPagesIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminPagesIdArchiveResponse` |
     *     | Options | `postAdminPagesIdArchiveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPagesIdArchive } from '@p4/api-sdk/react';
     *     import type { PostAdminPagesIdArchiveInput, PostAdminPagesIdArchiveResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminPagesIdArchive();
     *
     *       const submit = (input: PostAdminPagesIdArchiveInput): Promise<PostAdminPagesIdArchiveResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminPagesIdPublishResponse` |
     *     | Options | `postAdminPagesIdPublishMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPagesIdPublish } from '@p4/api-sdk/react';
     *     import type { PostAdminPagesIdPublishInput, PostAdminPagesIdPublishResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminPagesIdPublish();
     *
     *       const submit = (input: PostAdminPagesIdPublishInput): Promise<PostAdminPagesIdPublishResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminPagesIdRevisionsQuery` |
     *     | Response | `GetAdminPagesIdRevisionsResponse` |
     *     | Options | `getAdminPagesIdRevisionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPagesIdRevisions } from '@p4/api-sdk/react';
     *     import type { GetAdminPagesIdRevisionsQuery, GetAdminPagesIdRevisionsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminPagesIdRevisionsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'version',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminPagesIdRevisions({ params: { path: { id }, query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminPagesIdRevisionsResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminPaymentsIdCodCollectionResponse` |
     *     | Options | `postAdminPaymentsIdCodCollectionMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPaymentsIdCodCollection } from '@p4/api-sdk/react';
     *     import type { PostAdminPaymentsIdCodCollectionInput, PostAdminPaymentsIdCodCollectionResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminPaymentsIdCodCollection();
     *
     *       const submit = (input: PostAdminPaymentsIdCodCollectionInput): Promise<PostAdminPaymentsIdCodCollectionResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminPaymentsIdReconcileResponse` |
     *     | Options | `postAdminPaymentsIdReconcileMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPaymentsIdReconcile } from '@p4/api-sdk/react';
     *     import type { PostAdminPaymentsIdReconcileInput, PostAdminPaymentsIdReconcileResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminPaymentsIdReconcile();
     *
     *       const submit = (input: PostAdminPaymentsIdReconcileInput): Promise<PostAdminPaymentsIdReconcileResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminPostCategoriesResponse` |
     *     | Options | `postAdminPostCategoriesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPostCategories } from '@p4/api-sdk/react';
     *     import type { PostAdminPostCategoriesInput, PostAdminPostCategoriesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminPostCategories();
     *
     *       const submit = (input: PostAdminPostCategoriesInput): Promise<PostAdminPostCategoriesResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PatchAdminPostCategoriesIdResponse` |
     *     | Options | `patchAdminPostCategoriesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminPostCategoriesId } from '@p4/api-sdk/react';
     *     import type { PatchAdminPostCategoriesIdInput, PatchAdminPostCategoriesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminPostCategoriesId();
     *
     *       const submit = (input: PatchAdminPostCategoriesIdInput): Promise<PatchAdminPostCategoriesIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminPostTagsResponse` |
     *     | Options | `postAdminPostTagsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPostTags } from '@p4/api-sdk/react';
     *     import type { PostAdminPostTagsInput, PostAdminPostTagsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminPostTags();
     *
     *       const submit = (input: PostAdminPostTagsInput): Promise<PostAdminPostTagsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PatchAdminPostTagsIdResponse` |
     *     | Options | `patchAdminPostTagsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminPostTagsId } from '@p4/api-sdk/react';
     *     import type { PatchAdminPostTagsIdInput, PatchAdminPostTagsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminPostTagsId();
     *
     *       const submit = (input: PatchAdminPostTagsIdInput): Promise<PatchAdminPostTagsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminPostsQuery` |
     *     | Response | `GetAdminPostsResponse` |
     *     | Options | `getAdminPostsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPosts } from '@p4/api-sdk/react';
     *     import type { GetAdminPostsQuery, GetAdminPostsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminPostsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'title',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       taxonomyId: '11111111-1111-4111-8111-111111111111',
     *       status: 'archived',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminPosts({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminPostsResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminPostsResponse` |
     *     | Options | `postAdminPostsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPosts } from '@p4/api-sdk/react';
     *     import type { PostAdminPostsInput, PostAdminPostsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminPosts();
     *
     *       const submit = (input: PostAdminPostsInput): Promise<PostAdminPostsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminPostsIdResponse` |
     *     | Options | `getAdminPostsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPostsId } from '@p4/api-sdk/react';
     *     import type { GetAdminPostsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminPostsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminPostsIdResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminPostsIdResponse` |
     *     | Options | `patchAdminPostsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminPostsId } from '@p4/api-sdk/react';
     *     import type { PatchAdminPostsIdInput, PatchAdminPostsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminPostsId();
     *
     *       const submit = (input: PatchAdminPostsIdInput): Promise<PatchAdminPostsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminPostsIdArchiveResponse` |
     *     | Options | `postAdminPostsIdArchiveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPostsIdArchive } from '@p4/api-sdk/react';
     *     import type { PostAdminPostsIdArchiveInput, PostAdminPostsIdArchiveResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminPostsIdArchive();
     *
     *       const submit = (input: PostAdminPostsIdArchiveInput): Promise<PostAdminPostsIdArchiveResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminPostsIdPublishResponse` |
     *     | Options | `postAdminPostsIdPublishMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPostsIdPublish } from '@p4/api-sdk/react';
     *     import type { PostAdminPostsIdPublishInput, PostAdminPostsIdPublishResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminPostsIdPublish();
     *
     *       const submit = (input: PostAdminPostsIdPublishInput): Promise<PostAdminPostsIdPublishResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminPostsIdRevisionsQuery` |
     *     | Response | `GetAdminPostsIdRevisionsResponse` |
     *     | Options | `getAdminPostsIdRevisionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPostsIdRevisions } from '@p4/api-sdk/react';
     *     import type { GetAdminPostsIdRevisionsQuery, GetAdminPostsIdRevisionsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminPostsIdRevisionsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'version',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminPostsIdRevisions({ params: { path: { id }, query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminPostsIdRevisionsResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminProductsQuery` |
     *     | Response | `GetAdminProductsResponse` |
     *     | Options | `getAdminProductsQueryOptions` |
     *     | Resource hook | `useProducts` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useProducts } from '@p4/api-sdk/react';
     *     import type { GetAdminProductsQuery, GetAdminProductsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminProductsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'name',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       categoryId: ['11111111-1111-4111-8111-111111111111'],
     *       size: ['M'],
     *       color: ['black'],
     *       availability: 'in_stock',
     *       minRating: 4,
     *       minPrice: 100000,
     *       maxPrice: 500000,
     *       minStock: 0,
     *       maxStock: 100,
     *       status: 'active',
     *     };
     *
     *     export function useExample() {
     *       const result = useProducts(query);
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminProductsResponse | undefined = result.data;
     *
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
     *     | Response | `GetAdminProductsIdResponse` |
     *     | Options | `getAdminProductsIdQueryOptions` |
     *     | Resource hook | `useProduct` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useProduct } from '@p4/api-sdk/react';
     *     import type { GetAdminProductsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useProduct(id);
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminProductsIdResponse | undefined = result.data;
     *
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
     *     | Response | `GetAdminProductsIdVariantsResponse` |
     *     | Options | `getAdminProductsIdVariantsQueryOptions` |
     *     | Resource hook | `useProductVariants` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useProductVariants } from '@p4/api-sdk/react';
     *     import type { GetAdminProductsIdVariantsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useProductVariants(id);
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminProductsIdVariantsResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminPromotionsQuery` |
     *     | Response | `GetAdminPromotionsResponse` |
     *     | Options | `getAdminPromotionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPromotions } from '@p4/api-sdk/react';
     *     import type { GetAdminPromotionsQuery, GetAdminPromotionsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminPromotionsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'name',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       isActive: 'false',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminPromotions({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminPromotionsResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminPromotionsResponse` |
     *     | Options | `postAdminPromotionsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminPromotions } from '@p4/api-sdk/react';
     *     import type { PostAdminPromotionsInput, PostAdminPromotionsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminPromotions();
     *
     *       const submit = (input: PostAdminPromotionsInput): Promise<PostAdminPromotionsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminPromotionsIdResponse` |
     *     | Options | `getAdminPromotionsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminPromotionsId } from '@p4/api-sdk/react';
     *     import type { GetAdminPromotionsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminPromotionsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminPromotionsIdResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminPromotionsIdResponse` |
     *     | Options | `patchAdminPromotionsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminPromotionsId } from '@p4/api-sdk/react';
     *     import type { PatchAdminPromotionsIdInput, PatchAdminPromotionsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminPromotionsId();
     *
     *       const submit = (input: PatchAdminPromotionsIdInput): Promise<PatchAdminPromotionsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminRefundsIdManualConfirmationResponse` |
     *     | Options | `postAdminRefundsIdManualConfirmationMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminRefundsIdManualConfirmation } from '@p4/api-sdk/react';
     *     import type { PostAdminRefundsIdManualConfirmationInput, PostAdminRefundsIdManualConfirmationResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminRefundsIdManualConfirmation();
     *
     *       const submit = (input: PostAdminRefundsIdManualConfirmationInput): Promise<PostAdminRefundsIdManualConfirmationResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminRefundsIdReconcileResponse` |
     *     | Options | `postAdminRefundsIdReconcileMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminRefundsIdReconcile } from '@p4/api-sdk/react';
     *     import type { PostAdminRefundsIdReconcileInput, PostAdminRefundsIdReconcileResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminRefundsIdReconcile();
     *
     *       const submit = (input: PostAdminRefundsIdReconcileInput): Promise<PostAdminRefundsIdReconcileResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminRefundsIdRetryResponse` |
     *     | Options | `postAdminRefundsIdRetryMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminRefundsIdRetry } from '@p4/api-sdk/react';
     *     import type { PostAdminRefundsIdRetryInput, PostAdminRefundsIdRetryResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminRefundsIdRetry();
     *
     *       const submit = (input: PostAdminRefundsIdRetryInput): Promise<PostAdminRefundsIdRetryResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminReportExportsResponse` |
     *     | Options | `postAdminReportExportsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminReportExports } from '@p4/api-sdk/react';
     *     import type { PostAdminReportExportsInput, PostAdminReportExportsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminReportExports();
     *
     *       const submit = (input: PostAdminReportExportsInput): Promise<PostAdminReportExportsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminReportExportsIdResponse` |
     *     | Options | `getAdminReportExportsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportExportsId } from '@p4/api-sdk/react';
     *     import type { GetAdminReportExportsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminReportExportsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminReportExportsIdResponse | undefined = result.data;
     *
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
     *     | Response | `GetAdminReportExportsIdDownloadResponse` |
     *     | Options | `getAdminReportExportsIdDownloadQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportExportsIdDownload } from '@p4/api-sdk/react';
     *     import type { GetAdminReportExportsIdDownloadResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminReportExportsIdDownload({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminReportExportsIdDownloadResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminReportsInventoryQuery` |
     *     | Response | `GetAdminReportsInventoryResponse` |
     *     | Options | `getAdminReportsInventoryQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportsInventory } from '@p4/api-sdk/react';
     *     import type { GetAdminReportsInventoryQuery, GetAdminReportsInventoryResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminReportsInventoryQuery = {
     *       from: '2026-01-01T00:00:00.000Z',
     *       to: '2026-01-01T00:00:00.000Z',
     *       timezone: 'UTC',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReportsInventory({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminReportsInventoryResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminReportsOrdersQuery` |
     *     | Response | `GetAdminReportsOrdersResponse` |
     *     | Options | `getAdminReportsOrdersQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportsOrders } from '@p4/api-sdk/react';
     *     import type { GetAdminReportsOrdersQuery, GetAdminReportsOrdersResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminReportsOrdersQuery = {
     *       from: '2026-01-01T00:00:00.000Z',
     *       to: '2026-01-01T00:00:00.000Z',
     *       timezone: 'UTC',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReportsOrders({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminReportsOrdersResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminReportsProductsQuery` |
     *     | Response | `GetAdminReportsProductsResponse` |
     *     | Options | `getAdminReportsProductsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportsProducts } from '@p4/api-sdk/react';
     *     import type { GetAdminReportsProductsQuery, GetAdminReportsProductsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminReportsProductsQuery = {
     *       from: '2026-01-01T00:00:00.000Z',
     *       to: '2026-01-01T00:00:00.000Z',
     *       timezone: 'UTC',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReportsProducts({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminReportsProductsResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminReportsSalesQuery` |
     *     | Response | `GetAdminReportsSalesResponse` |
     *     | Options | `getAdminReportsSalesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReportsSales } from '@p4/api-sdk/react';
     *     import type { GetAdminReportsSalesQuery, GetAdminReportsSalesResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminReportsSalesQuery = {
     *       from: '2026-01-01T00:00:00.000Z',
     *       to: '2026-01-01T00:00:00.000Z',
     *       timezone: 'UTC',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReportsSales({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminReportsSalesResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminReturnsQuery` |
     *     | Response | `GetAdminReturnsResponse` |
     *     | Options | `getAdminReturnsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReturns } from '@p4/api-sdk/react';
     *     import type { GetAdminReturnsQuery, GetAdminReturnsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminReturnsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       status: 'approved',
     *       orderId: '11111111-1111-4111-8111-111111111111',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReturns({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminReturnsResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminReviewsQuery` |
     *     | Response | `GetAdminReviewsResponse` |
     *     | Options | `getAdminReviewsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminReviews } from '@p4/api-sdk/react';
     *     import type { GetAdminReviewsQuery, GetAdminReviewsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminReviewsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'rating',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       rating: 5,
     *       status: 'hidden',
     *       productId: '11111111-1111-4111-8111-111111111111',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminReviews({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminReviewsResponse | undefined = result.data;
     *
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
     *     | Response | `GetAdminRolesResponse` |
     *     | Options | `getAdminRolesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminRoles } from '@p4/api-sdk/react';
     *     import type { GetAdminRolesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetAdminRoles();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminRolesResponse | undefined = result.data;
     *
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
     *     | Response | `GetAdminSettingsCommerceResponse` |
     *     | Options | `getAdminSettingsCommerceQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSettingsCommerce } from '@p4/api-sdk/react';
     *     import type { GetAdminSettingsCommerceResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetAdminSettingsCommerce();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminSettingsCommerceResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminSettingsCommerceResponse` |
     *     | Options | `patchAdminSettingsCommerceMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminSettingsCommerce } from '@p4/api-sdk/react';
     *     import type { PatchAdminSettingsCommerceInput, PatchAdminSettingsCommerceResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminSettingsCommerce();
     *
     *       const submit = (input: PatchAdminSettingsCommerceInput): Promise<PatchAdminSettingsCommerceResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminSettingsShopResponse` |
     *     | Options | `getAdminSettingsShopQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSettingsShop } from '@p4/api-sdk/react';
     *     import type { GetAdminSettingsShopResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetAdminSettingsShop();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminSettingsShopResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminSettingsShopResponse` |
     *     | Options | `patchAdminSettingsShopMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminSettingsShop } from '@p4/api-sdk/react';
     *     import type { PatchAdminSettingsShopInput, PatchAdminSettingsShopResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminSettingsShop();
     *
     *       const submit = (input: PatchAdminSettingsShopInput): Promise<PatchAdminSettingsShopResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminShippingMethodsQuery` |
     *     | Response | `GetAdminShippingMethodsResponse` |
     *     | Options | `getAdminShippingMethodsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminShippingMethods } from '@p4/api-sdk/react';
     *     import type { GetAdminShippingMethodsQuery, GetAdminShippingMethodsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminShippingMethodsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'name',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminShippingMethods({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminShippingMethodsResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminShippingMethodsResponse` |
     *     | Options | `postAdminShippingMethodsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminShippingMethods } from '@p4/api-sdk/react';
     *     import type { PostAdminShippingMethodsInput, PostAdminShippingMethodsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminShippingMethods();
     *
     *       const submit = (input: PostAdminShippingMethodsInput): Promise<PostAdminShippingMethodsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminShippingMethodsIdResponse` |
     *     | Options | `getAdminShippingMethodsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminShippingMethodsId } from '@p4/api-sdk/react';
     *     import type { GetAdminShippingMethodsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminShippingMethodsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminShippingMethodsIdResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminShippingMethodsIdResponse` |
     *     | Options | `patchAdminShippingMethodsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminShippingMethodsId } from '@p4/api-sdk/react';
     *     import type { PatchAdminShippingMethodsIdInput, PatchAdminShippingMethodsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminShippingMethodsId();
     *
     *       const submit = (input: PatchAdminShippingMethodsIdInput): Promise<PatchAdminShippingMethodsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminSizeGuidesQuery` |
     *     | Response | `GetAdminSizeGuidesResponse` |
     *     | Options | `getAdminSizeGuidesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSizeGuides } from '@p4/api-sdk/react';
     *     import type { GetAdminSizeGuidesQuery, GetAdminSizeGuidesResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminSizeGuidesQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'name',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminSizeGuides({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminSizeGuidesResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminSizeGuidesResponse` |
     *     | Options | `postAdminSizeGuidesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminSizeGuides } from '@p4/api-sdk/react';
     *     import type { PostAdminSizeGuidesInput, PostAdminSizeGuidesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminSizeGuides();
     *
     *       const submit = (input: PostAdminSizeGuidesInput): Promise<PostAdminSizeGuidesResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminSizeGuidesIdResponse` |
     *     | Options | `getAdminSizeGuidesIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSizeGuidesId } from '@p4/api-sdk/react';
     *     import type { GetAdminSizeGuidesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetAdminSizeGuidesId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminSizeGuidesIdResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminSizeGuidesIdResponse` |
     *     | Options | `patchAdminSizeGuidesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminSizeGuidesId } from '@p4/api-sdk/react';
     *     import type { PatchAdminSizeGuidesIdInput, PatchAdminSizeGuidesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminSizeGuidesId();
     *
     *       const submit = (input: PatchAdminSizeGuidesIdInput): Promise<PatchAdminSizeGuidesIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminStaffQuery` |
     *     | Response | `GetAdminStaffResponse` |
     *     | Options | `getAdminStaffQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminStaff } from '@p4/api-sdk/react';
     *     import type { GetAdminStaffQuery, GetAdminStaffResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminStaffQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'email',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminStaff({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminStaffResponse | undefined = result.data;
     *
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
     *     | Response | `PatchAdminStaffIdRoleResponse` |
     *     | Options | `patchAdminStaffIdRoleMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminStaffIdRole } from '@p4/api-sdk/react';
     *     import type { PatchAdminStaffIdRoleInput, PatchAdminStaffIdRoleResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminStaffIdRole();
     *
     *       const submit = (input: PatchAdminStaffIdRoleInput): Promise<PatchAdminStaffIdRoleResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PatchAdminStaffIdStatusResponse` |
     *     | Options | `patchAdminStaffIdStatusMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAdminStaffIdStatus } from '@p4/api-sdk/react';
     *     import type { PatchAdminStaffIdStatusInput, PatchAdminStaffIdStatusResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAdminStaffIdStatus();
     *
     *       const submit = (input: PatchAdminStaffIdStatusInput): Promise<PatchAdminStaffIdStatusResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAdminStaffInvitationsResponse` |
     *     | Options | `postAdminStaffInvitationsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminStaffInvitations } from '@p4/api-sdk/react';
     *     import type { PostAdminStaffInvitationsInput, PostAdminStaffInvitationsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminStaffInvitations();
     *
     *       const submit = (input: PostAdminStaffInvitationsInput): Promise<PostAdminStaffInvitationsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetAdminSupportTicketsQuery` |
     *     | Response | `GetAdminSupportTicketsResponse` |
     *     | Options | `getAdminSupportTicketsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSupportTickets } from '@p4/api-sdk/react';
     *     import type { GetAdminSupportTicketsQuery, GetAdminSupportTicketsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminSupportTicketsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       status: 'closed',
     *       category: 'order',
     *       assigneeId: '11111111-1111-4111-8111-111111111111',
     *       orderId: '11111111-1111-4111-8111-111111111111',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminSupportTickets({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminSupportTicketsResponse | undefined = result.data;
     *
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
     *     | Response | `PostAdminSupportTicketsIdAssignResponse` |
     *     | Options | `postAdminSupportTicketsIdAssignMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAdminSupportTicketsIdAssign } from '@p4/api-sdk/react';
     *     import type { PostAdminSupportTicketsIdAssignInput, PostAdminSupportTicketsIdAssignResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAdminSupportTicketsIdAssign();
     *
     *       const submit = (input: PostAdminSupportTicketsIdAssignInput): Promise<PostAdminSupportTicketsIdAssignResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetAdminSystemContractsResponse` |
     *     | Options | `getAdminSystemContractsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminSystemContracts } from '@p4/api-sdk/react';
     *     import type { GetAdminSystemContractsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetAdminSystemContracts();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminSystemContractsResponse | undefined = result.data;
     *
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
     *     | Query | `GetAdminVariantsQuery` |
     *     | Response | `GetAdminVariantsResponse` |
     *     | Options | `getAdminVariantsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAdminVariants } from '@p4/api-sdk/react';
     *     import type { GetAdminVariantsQuery, GetAdminVariantsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetAdminVariantsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'sku',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       productId: '11111111-1111-4111-8111-111111111111',
     *       status: 'active',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetAdminVariants({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAdminVariantsResponse | undefined = result.data;
     *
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
     *     | Response | `AuthGetAccountInfoResponse` |
     *     | Options | `authGetAccountInfoQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetAccountInfo } from '@p4/api-sdk/react';
     *     import type { AuthGetAccountInfoResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useAuthGetAccountInfo();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: AuthGetAccountInfoResponse | undefined = result.data;
     *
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
     *     | Response | `AuthGetCallbackIdResponse` |
     *     | Options | `authGetCallbackIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetCallbackId } from '@p4/api-sdk/react';
     *     import type { AuthGetCallbackIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useAuthGetCallbackId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: AuthGetCallbackIdResponse | undefined = result.data;
     *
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
     *     | Response | `AuthPostCallbackIdResponse` |
     *     | Options | `authPostCallbackIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostCallbackId } from '@p4/api-sdk/react';
     *     import type { AuthPostCallbackIdInput, AuthPostCallbackIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostCallbackId();
     *
     *       const submit = (input: AuthPostCallbackIdInput): Promise<AuthPostCallbackIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostChangeEmailResponse` |
     *     | Options | `authPostChangeEmailMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostChangeEmail } from '@p4/api-sdk/react';
     *     import type { AuthPostChangeEmailInput, AuthPostChangeEmailResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostChangeEmail();
     *
     *       const submit = (input: AuthPostChangeEmailInput): Promise<AuthPostChangeEmailResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostChangePasswordResponse` |
     *     | Options | `authPostChangePasswordMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostChangePassword } from '@p4/api-sdk/react';
     *     import type { AuthPostChangePasswordInput, AuthPostChangePasswordResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostChangePassword();
     *
     *       const submit = (input: AuthPostChangePasswordInput): Promise<AuthPostChangePasswordResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostDeleteUserResponse` |
     *     | Options | `authPostDeleteUserMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostDeleteUser } from '@p4/api-sdk/react';
     *     import type { AuthPostDeleteUserInput, AuthPostDeleteUserResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostDeleteUser();
     *
     *       const submit = (input: AuthPostDeleteUserInput): Promise<AuthPostDeleteUserResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `AuthGetDeleteUserCallbackQuery` |
     *     | Response | `AuthGetDeleteUserCallbackResponse` |
     *     | Options | `authGetDeleteUserCallbackQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetDeleteUserCallback } from '@p4/api-sdk/react';
     *     import type { AuthGetDeleteUserCallbackQuery, AuthGetDeleteUserCallbackResponse } from '@p4/api-sdk/shared';
     *
     *     const query: AuthGetDeleteUserCallbackQuery = {
     *       token: 'token-trong-email',
     *       callbackURL: '/',
     *     };
     *
     *     export function useExample() {
     *       const result = useAuthGetDeleteUserCallback({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: AuthGetDeleteUserCallbackResponse | undefined = result.data;
     *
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
     *     | Response | `PostAuthEmailVerificationRequestsResponse` |
     *     | Options | `postAuthEmailVerificationRequestsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthEmailVerificationRequests } from '@p4/api-sdk/react';
     *     import type { PostAuthEmailVerificationRequestsInput, PostAuthEmailVerificationRequestsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAuthEmailVerificationRequests();
     *
     *       const submit = (input: PostAuthEmailVerificationRequestsInput): Promise<PostAuthEmailVerificationRequestsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAuthEmailVerificationsResponse` |
     *     | Options | `postAuthEmailVerificationsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthEmailVerifications } from '@p4/api-sdk/react';
     *     import type { PostAuthEmailVerificationsInput, PostAuthEmailVerificationsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAuthEmailVerifications();
     *
     *       const submit = (input: PostAuthEmailVerificationsInput): Promise<PostAuthEmailVerificationsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthGetErrorResponse` |
     *     | Options | `authGetErrorQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetError } from '@p4/api-sdk/react';
     *     import type { AuthGetErrorResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useAuthGetError();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: AuthGetErrorResponse | undefined = result.data;
     *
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
     *     | Response | `AuthPostGetAccessTokenResponse` |
     *     | Options | `authPostGetAccessTokenMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostGetAccessToken } from '@p4/api-sdk/react';
     *     import type { AuthPostGetAccessTokenInput, AuthPostGetAccessTokenResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostGetAccessToken();
     *
     *       const submit = (input: AuthPostGetAccessTokenInput): Promise<AuthPostGetAccessTokenResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthGetGetSessionResponse` |
     *     | Options | `authGetGetSessionQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetGetSession } from '@p4/api-sdk/react';
     *     import type { AuthGetGetSessionResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useAuthGetGetSession();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: AuthGetGetSessionResponse | undefined = result.data;
     *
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
     *     | Response | `AuthPostGetSessionResponse` |
     *     | Options | `authPostGetSessionMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostGetSession } from '@p4/api-sdk/react';
     *     import type { AuthPostGetSessionInput, AuthPostGetSessionResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostGetSession();
     *
     *       const submit = (input: AuthPostGetSessionInput): Promise<AuthPostGetSessionResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     * @deprecated
     * @description **Không dùng cho client mới.** Session do Better Auth quản lý: dùng `createP4AuthClient` từ `@p4/api-sdk/auth` (các route trong **Shared / auth-native**).
     *
     *     **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthGoogle` |
     *     | Helper | `postAuthGoogle` |
     *     | Input | `PostAuthGoogleInput` |
     *     | Response | `PostAuthGoogleResponse` |
     *     | Options | `postAuthGoogleMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthGoogle } from '@p4/api-sdk/react';
     *     import type { PostAuthGoogleInput, PostAuthGoogleResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAuthGoogle();
     *
     *       const submit = (input: PostAuthGoogleInput): Promise<PostAuthGoogleResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostLinkSocialResponse` |
     *     | Options | `authPostLinkSocialMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostLinkSocial } from '@p4/api-sdk/react';
     *     import type { AuthPostLinkSocialInput, AuthPostLinkSocialResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostLinkSocial();
     *
     *       const submit = (input: AuthPostLinkSocialInput): Promise<AuthPostLinkSocialResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthGetListAccountsResponse` |
     *     | Options | `authGetListAccountsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetListAccounts } from '@p4/api-sdk/react';
     *     import type { AuthGetListAccountsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useAuthGetListAccounts();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: AuthGetListAccountsResponse | undefined = result.data;
     *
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
     *     | Response | `AuthGetListSessionsResponse` |
     *     | Options | `authGetListSessionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetListSessions } from '@p4/api-sdk/react';
     *     import type { AuthGetListSessionsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useAuthGetListSessions();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: AuthGetListSessionsResponse | undefined = result.data;
     *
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
     * @deprecated
     * @description **Không dùng cho client mới.** Session do Better Auth quản lý: dùng `createP4AuthClient` từ `@p4/api-sdk/auth` (các route trong **Shared / auth-native**).
     *
     *     **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthLogin` |
     *     | Helper | `postAuthLogin` |
     *     | Input | `PostAuthLoginInput` |
     *     | Response | `PostAuthLoginResponse` |
     *     | Options | `postAuthLoginMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthLogin } from '@p4/api-sdk/react';
     *     import type { PostAuthLoginInput, PostAuthLoginResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAuthLogin();
     *
     *       const submit = (input: PostAuthLoginInput): Promise<PostAuthLoginResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     * @deprecated
     * @description **Không dùng cho client mới.** Session do Better Auth quản lý: dùng `createP4AuthClient` từ `@p4/api-sdk/auth` (các route trong **Shared / auth-native**).
     *
     *     **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthLogout` |
     *     | Helper | `postAuthLogout` |
     *     | Input | `PostAuthLogoutInput` |
     *     | Response | `PostAuthLogoutResponse` |
     *     | Options | `postAuthLogoutMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthLogout } from '@p4/api-sdk/react';
     *     import type { PostAuthLogoutInput, PostAuthLogoutResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAuthLogout();
     *
     *       const submit = (input: PostAuthLogoutInput): Promise<PostAuthLogoutResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     * @deprecated
     * @description **Không dùng cho client mới.** Session do Better Auth quản lý: dùng `createP4AuthClient` từ `@p4/api-sdk/auth` (các route trong **Shared / auth-native**).
     *
     *     **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetAuthMe` |
     *     | Helper | `getAuthMe` |
     *     | Input | `GetAuthMeInput` |
     *     | Response | `GetAuthMeResponse` |
     *     | Options | `getAuthMeQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetAuthMe } from '@p4/api-sdk/react';
     *     import type { GetAuthMeResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetAuthMe();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetAuthMeResponse | undefined = result.data;
     *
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
     * @deprecated
     * @description **Không dùng cho client mới.** Session do Better Auth quản lý: dùng `createP4AuthClient` từ `@p4/api-sdk/auth` (các route trong **Shared / auth-native**).
     *
     *     **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAuthMe` |
     *     | Helper | `patchAuthMe` |
     *     | Input | `PatchAuthMeInput` |
     *     | Response | `PatchAuthMeResponse` |
     *     | Options | `patchAuthMeMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAuthMe } from '@p4/api-sdk/react';
     *     import type { PatchAuthMeInput, PatchAuthMeResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAuthMe();
     *
     *       const submit = (input: PatchAuthMeInput): Promise<PatchAuthMeResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthGetOkResponse` |
     *     | Options | `authGetOkQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetOk } from '@p4/api-sdk/react';
     *     import type { AuthGetOkResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useAuthGetOk();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: AuthGetOkResponse | undefined = result.data;
     *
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
     * @deprecated
     * @description **Không dùng cho client mới.** Session do Better Auth quản lý: dùng `createP4AuthClient` từ `@p4/api-sdk/auth` (các route trong **Shared / auth-native**).
     *
     *     **Yêu cầu đăng nhập.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchAuthPassword` |
     *     | Helper | `patchAuthPassword` |
     *     | Input | `PatchAuthPasswordInput` |
     *     | Response | `PatchAuthPasswordResponse` |
     *     | Options | `patchAuthPasswordMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchAuthPassword } from '@p4/api-sdk/react';
     *     import type { PatchAuthPasswordInput, PatchAuthPasswordResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchAuthPassword();
     *
     *       const submit = (input: PatchAuthPasswordInput): Promise<PatchAuthPasswordResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAuthPasswordResetRequestsResponse` |
     *     | Options | `postAuthPasswordResetRequestsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthPasswordResetRequests } from '@p4/api-sdk/react';
     *     import type { PostAuthPasswordResetRequestsInput, PostAuthPasswordResetRequestsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAuthPasswordResetRequests();
     *
     *       const submit = (input: PostAuthPasswordResetRequestsInput): Promise<PostAuthPasswordResetRequestsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAuthPasswordResetsResponse` |
     *     | Options | `postAuthPasswordResetsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthPasswordResets } from '@p4/api-sdk/react';
     *     import type { PostAuthPasswordResetsInput, PostAuthPasswordResetsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAuthPasswordResets();
     *
     *       const submit = (input: PostAuthPasswordResetsInput): Promise<PostAuthPasswordResetsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     * @deprecated
     * @description **Không dùng cho client mới.** Session do Better Auth quản lý: dùng `createP4AuthClient` từ `@p4/api-sdk/auth` (các route trong **Shared / auth-native**).
     *
     *     **Công khai.**
     *
     *     ### Platform và SDK
     *     Nhóm sử dụng: **Shared**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostAuthRefresh` |
     *     | Helper | `postAuthRefresh` |
     *     | Input | `PostAuthRefreshInput` |
     *     | Response | `PostAuthRefreshResponse` |
     *     | Options | `postAuthRefreshMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthRefresh } from '@p4/api-sdk/react';
     *     import type { PostAuthRefreshInput, PostAuthRefreshResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAuthRefresh();
     *
     *       const submit = (input: PostAuthRefreshInput): Promise<PostAuthRefreshResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostRefreshTokenResponse` |
     *     | Options | `authPostRefreshTokenMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostRefreshToken } from '@p4/api-sdk/react';
     *     import type { AuthPostRefreshTokenInput, AuthPostRefreshTokenResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostRefreshToken();
     *
     *       const submit = (input: AuthPostRefreshTokenInput): Promise<AuthPostRefreshTokenResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostAuthRegisterResponse` |
     *     | Options | `postAuthRegisterMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostAuthRegister } from '@p4/api-sdk/react';
     *     import type { PostAuthRegisterInput, PostAuthRegisterResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostAuthRegister();
     *
     *       const submit = (input: PostAuthRegisterInput): Promise<PostAuthRegisterResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostRequestPasswordResetResponse` |
     *     | Options | `authPostRequestPasswordResetMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostRequestPasswordReset } from '@p4/api-sdk/react';
     *     import type { AuthPostRequestPasswordResetInput, AuthPostRequestPasswordResetResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostRequestPasswordReset();
     *
     *       const submit = (input: AuthPostRequestPasswordResetInput): Promise<AuthPostRequestPasswordResetResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostResetPasswordResponse` |
     *     | Options | `authPostResetPasswordMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostResetPassword } from '@p4/api-sdk/react';
     *     import type { AuthPostResetPasswordInput, AuthPostResetPasswordResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostResetPassword();
     *
     *       const submit = (input: AuthPostResetPasswordInput): Promise<AuthPostResetPasswordResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `AuthGetResetPasswordTokenQuery` |
     *     | Response | `AuthGetResetPasswordTokenResponse` |
     *     | Options | `authGetResetPasswordTokenQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetResetPasswordToken } from '@p4/api-sdk/react';
     *     import type { AuthGetResetPasswordTokenQuery, AuthGetResetPasswordTokenResponse } from '@p4/api-sdk/shared';
     *
     *     const query: AuthGetResetPasswordTokenQuery = {
     *       callbackURL: '/',
     *     };
     *
     *     export function useExample(token: string) {
     *       const result = useAuthGetResetPasswordToken({ params: { path: { token }, query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: AuthGetResetPasswordTokenResponse | undefined = result.data;
     *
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
     *     | Response | `AuthPostRevokeOtherSessionsResponse` |
     *     | Options | `authPostRevokeOtherSessionsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostRevokeOtherSessions } from '@p4/api-sdk/react';
     *     import type { AuthPostRevokeOtherSessionsInput, AuthPostRevokeOtherSessionsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostRevokeOtherSessions();
     *
     *       const submit = (input: AuthPostRevokeOtherSessionsInput): Promise<AuthPostRevokeOtherSessionsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostRevokeSessionResponse` |
     *     | Options | `authPostRevokeSessionMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostRevokeSession } from '@p4/api-sdk/react';
     *     import type { AuthPostRevokeSessionInput, AuthPostRevokeSessionResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostRevokeSession();
     *
     *       const submit = (input: AuthPostRevokeSessionInput): Promise<AuthPostRevokeSessionResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostRevokeSessionsResponse` |
     *     | Options | `authPostRevokeSessionsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostRevokeSessions } from '@p4/api-sdk/react';
     *     import type { AuthPostRevokeSessionsInput, AuthPostRevokeSessionsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostRevokeSessions();
     *
     *       const submit = (input: AuthPostRevokeSessionsInput): Promise<AuthPostRevokeSessionsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostSendVerificationEmailResponse` |
     *     | Options | `authPostSendVerificationEmailMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostSendVerificationEmail } from '@p4/api-sdk/react';
     *     import type { AuthPostSendVerificationEmailInput, AuthPostSendVerificationEmailResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostSendVerificationEmail();
     *
     *       const submit = (input: AuthPostSendVerificationEmailInput): Promise<AuthPostSendVerificationEmailResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostSignInEmailResponse` |
     *     | Options | `authPostSignInEmailMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostSignInEmail } from '@p4/api-sdk/react';
     *     import type { AuthPostSignInEmailInput, AuthPostSignInEmailResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostSignInEmail();
     *
     *       const submit = (input: AuthPostSignInEmailInput): Promise<AuthPostSignInEmailResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostSignInSocialResponse` |
     *     | Options | `authPostSignInSocialMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostSignInSocial } from '@p4/api-sdk/react';
     *     import type { AuthPostSignInSocialInput, AuthPostSignInSocialResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostSignInSocial();
     *
     *       const submit = (input: AuthPostSignInSocialInput): Promise<AuthPostSignInSocialResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostSignOutResponse` |
     *     | Options | `authPostSignOutMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostSignOut } from '@p4/api-sdk/react';
     *     import type { AuthPostSignOutInput, AuthPostSignOutResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostSignOut();
     *
     *       const submit = (input: AuthPostSignOutInput): Promise<AuthPostSignOutResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostSignUpEmailResponse` |
     *     | Options | `authPostSignUpEmailMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostSignUpEmail } from '@p4/api-sdk/react';
     *     import type { AuthPostSignUpEmailInput, AuthPostSignUpEmailResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostSignUpEmail();
     *
     *       const submit = (input: AuthPostSignUpEmailInput): Promise<AuthPostSignUpEmailResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostUnlinkAccountResponse` |
     *     | Options | `authPostUnlinkAccountMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostUnlinkAccount } from '@p4/api-sdk/react';
     *     import type { AuthPostUnlinkAccountInput, AuthPostUnlinkAccountResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostUnlinkAccount();
     *
     *       const submit = (input: AuthPostUnlinkAccountInput): Promise<AuthPostUnlinkAccountResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostUpdateSessionResponse` |
     *     | Options | `authPostUpdateSessionMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostUpdateSession } from '@p4/api-sdk/react';
     *     import type { AuthPostUpdateSessionInput, AuthPostUpdateSessionResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostUpdateSession();
     *
     *       const submit = (input: AuthPostUpdateSessionInput): Promise<AuthPostUpdateSessionResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `AuthPostUpdateUserResponse` |
     *     | Options | `authPostUpdateUserMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostUpdateUser } from '@p4/api-sdk/react';
     *     import type { AuthPostUpdateUserInput, AuthPostUpdateUserResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostUpdateUser();
     *
     *       const submit = (input: AuthPostUpdateUserInput): Promise<AuthPostUpdateUserResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `AuthGetVerifyEmailQuery` |
     *     | Response | `AuthGetVerifyEmailResponse` |
     *     | Options | `authGetVerifyEmailQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthGetVerifyEmail } from '@p4/api-sdk/react';
     *     import type { AuthGetVerifyEmailQuery, AuthGetVerifyEmailResponse } from '@p4/api-sdk/shared';
     *
     *     const query: AuthGetVerifyEmailQuery = {
     *       token: 'token-trong-email',
     *       callbackURL: '/',
     *     };
     *
     *     export function useExample() {
     *       const result = useAuthGetVerifyEmail({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: AuthGetVerifyEmailResponse | undefined = result.data;
     *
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
     *     | Response | `AuthPostVerifyPasswordResponse` |
     *     | Options | `authPostVerifyPasswordMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAuthPostVerifyPassword } from '@p4/api-sdk/react';
     *     import type { AuthPostVerifyPasswordInput, AuthPostVerifyPasswordResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAuthPostVerifyPassword();
     *
     *       const submit = (input: AuthPostVerifyPasswordInput): Promise<AuthPostVerifyPasswordResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetCancellationRequestsId` |
     *     | Helper | `getCancellationRequestsId` |
     *     | Input | `GetCancellationRequestsIdInput` |
     *     | Response | `GetCancellationRequestsIdResponse` |
     *     | Options | `getCancellationRequestsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCancellationRequestsId } from '@p4/api-sdk/react';
     *     import type { GetCancellationRequestsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetCancellationRequestsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetCancellationRequestsIdResponse | undefined = result.data;
     *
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
     *     | Response | `PostCancellationRequestsIdApproveResponse` |
     *     | Options | `postCancellationRequestsIdApproveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCancellationRequestsIdApprove } from '@p4/api-sdk/react';
     *     import type { PostCancellationRequestsIdApproveInput, PostCancellationRequestsIdApproveResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostCancellationRequestsIdApprove();
     *
     *       const submit = (input: PostCancellationRequestsIdApproveInput): Promise<PostCancellationRequestsIdApproveResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostCancellationRequestsIdRejectResponse` |
     *     | Options | `postCancellationRequestsIdRejectMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCancellationRequestsIdReject } from '@p4/api-sdk/react';
     *     import type { PostCancellationRequestsIdRejectInput, PostCancellationRequestsIdRejectResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostCancellationRequestsIdReject();
     *
     *       const submit = (input: PostCancellationRequestsIdRejectInput): Promise<PostCancellationRequestsIdRejectResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetCartResponse` |
     *     | Options | `getCartQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCart } from '@p4/api-sdk/react';
     *     import type { GetCartResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetCart();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetCartResponse | undefined = result.data;
     *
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
     *     | Response | `PostCartItemsResponse` |
     *     | Options | `postCartItemsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCartItems } from '@p4/api-sdk/react';
     *     import type { PostCartItemsInput, PostCartItemsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostCartItems();
     *
     *       const submit = (input: PostCartItemsInput): Promise<PostCartItemsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `DeleteCartItemsResponse` |
     *     | Options | `deleteCartItemsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteCartItems } from '@p4/api-sdk/react';
     *     import type { DeleteCartItemsInput, DeleteCartItemsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useDeleteCartItems();
     *
     *       const submit = (input: DeleteCartItemsInput): Promise<DeleteCartItemsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `DeleteCartItemsIdResponse` |
     *     | Options | `deleteCartItemsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteCartItemsId } from '@p4/api-sdk/react';
     *     import type { DeleteCartItemsIdInput, DeleteCartItemsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useDeleteCartItemsId();
     *
     *       const submit = (input: DeleteCartItemsIdInput): Promise<DeleteCartItemsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PatchCartItemsIdResponse` |
     *     | Options | `patchCartItemsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchCartItemsId } from '@p4/api-sdk/react';
     *     import type { PatchCartItemsIdInput, PatchCartItemsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchCartItemsId();
     *
     *       const submit = (input: PatchCartItemsIdInput): Promise<PatchCartItemsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostCartMergeResponse` |
     *     | Options | `postCartMergeMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCartMerge } from '@p4/api-sdk/react';
     *     import type { PostCartMergeInput, PostCartMergeResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostCartMerge();
     *
     *       const submit = (input: PostCartMergeInput): Promise<PostCartMergeResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetCategoriesQuery` |
     *     | Response | `GetCategoriesResponse` |
     *     | Options | `getCategoriesQueryOptions` |
     *     | Resource hook | `useCategories` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCategories } from '@p4/api-sdk/react';
     *     import type { GetCategoriesQuery, GetCategoriesResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetCategoriesQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'name',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       description: 'all',
     *     };
     *
     *     export function useExample() {
     *       const result = useCategories(query);
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetCategoriesResponse | undefined = result.data;
     *
     *       return { ...result, response };
     *     }
     *     ```
     *
     *     Admin dùng chung endpoint này (không có bản `/api/admin` riêng); cũng được liệt kê trong **Admin / categories**.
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
     *     | Response | `PostCategoriesResponse` |
     *     | Options | `postCategoriesMutationOptions` |
     *     | Resource hook | `useCreateCategory` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCreateCategory } from '@p4/api-sdk/react';
     *     import type { PostCategoriesBody, PostCategoriesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useCreateCategory();
     *
     *       const submit = (body: PostCategoriesBody): Promise<PostCategoriesResponse> =>
     *         mutation.mutateAsync(body);
     *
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
     *     | Response | `GetCategoriesIdResponse` |
     *     | Options | `getCategoriesIdQueryOptions` |
     *     | Resource hook | `useCategory` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCategory } from '@p4/api-sdk/react';
     *     import type { GetCategoriesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useCategory(id);
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetCategoriesIdResponse | undefined = result.data;
     *
     *       return { ...result, response };
     *     }
     *     ```
     *
     *     Admin dùng chung endpoint này (không có bản `/api/admin` riêng); cũng được liệt kê trong **Admin / categories**.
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
     *     | Response | `PutCategoriesIdResponse` |
     *     | Options | `putCategoriesIdMutationOptions` |
     *     | Resource hook | `useUpdateCategory` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useUpdateCategory } from '@p4/api-sdk/react';
     *     import type { CategoryInput, PutCategoriesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useUpdateCategory();
     *
     *       const submit = (id: string, body: CategoryInput): Promise<PutCategoriesIdResponse> =>
     *         mutation.mutateAsync({ id, body });
     *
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
     *     | Response | `DeleteCategoriesIdResponse` |
     *     | Options | `deleteCategoriesIdMutationOptions` |
     *     | Resource hook | `useDeleteCategory` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteCategory } from '@p4/api-sdk/react';
     *     import type { DeleteCategoriesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useDeleteCategory();
     *
     *       const submit = (id: string): Promise<DeleteCategoriesIdResponse> =>
     *         mutation.mutateAsync(id);
     *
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
     *     | Response | `PostCheckoutQuotesResponse` |
     *     | Options | `postCheckoutQuotesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCheckoutQuotes } from '@p4/api-sdk/react';
     *     import type { PostCheckoutQuotesInput, PostCheckoutQuotesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostCheckoutQuotes();
     *
     *       const submit = (input: PostCheckoutQuotesInput): Promise<PostCheckoutQuotesResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetCheckoutQuotesIdResponse` |
     *     | Options | `getCheckoutQuotesIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCheckoutQuotesId } from '@p4/api-sdk/react';
     *     import type { GetCheckoutQuotesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetCheckoutQuotesId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetCheckoutQuotesIdResponse | undefined = result.data;
     *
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
     *     | Query | `GetCollectionsQuery` |
     *     | Response | `GetCollectionsResponse` |
     *     | Options | `getCollectionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCollections } from '@p4/api-sdk/react';
     *     import type { GetCollectionsQuery, GetCollectionsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetCollectionsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'key',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetCollections({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetCollectionsResponse | undefined = result.data;
     *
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
     *     | Response | `GetCollectionsSlugResponse` |
     *     | Options | `getCollectionsSlugQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCollectionsSlug } from '@p4/api-sdk/react';
     *     import type { GetCollectionsSlugResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(slug: string) {
     *       const result = useGetCollectionsSlug({ params: { path: { slug } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetCollectionsSlugResponse | undefined = result.data;
     *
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
     *     | Query | `GetCouponsQuery` |
     *     | Response | `GetCouponsResponse` |
     *     | Options | `getCouponsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetCoupons } from '@p4/api-sdk/react';
     *     import type { GetCouponsQuery, GetCouponsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetCouponsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'code',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       type: 'fixed',
     *       isActive: 'false',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetCoupons({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetCouponsResponse | undefined = result.data;
     *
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
     *     | Response | `PostCouponsResponse` |
     *     | Options | `postCouponsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCoupons } from '@p4/api-sdk/react';
     *     import type { PostCouponsInput, PostCouponsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostCoupons();
     *
     *       const submit = (input: PostCouponsInput): Promise<PostCouponsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PutCouponsIdResponse` |
     *     | Options | `putCouponsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutCouponsId } from '@p4/api-sdk/react';
     *     import type { PutCouponsIdInput, PutCouponsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePutCouponsId();
     *
     *       const submit = (input: PutCouponsIdInput): Promise<PutCouponsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `DeleteCouponsIdResponse` |
     *     | Options | `deleteCouponsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteCouponsId } from '@p4/api-sdk/react';
     *     import type { DeleteCouponsIdInput, DeleteCouponsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useDeleteCouponsId();
     *
     *       const submit = (input: DeleteCouponsIdInput): Promise<DeleteCouponsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostCouponsPreview` |
     *     | Helper | `postCouponsPreview` |
     *     | Input | `PostCouponsPreviewInput` |
     *     | Response | `PostCouponsPreviewResponse` |
     *     | Options | `postCouponsPreviewMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostCouponsPreview } from '@p4/api-sdk/react';
     *     import type { PostCouponsPreviewInput, PostCouponsPreviewResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostCouponsPreview();
     *
     *       const submit = (input: PostCouponsPreviewInput): Promise<PostCouponsPreviewResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetDashboardStatsResponse` |
     *     | Options | `getDashboardStatsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetDashboardStats } from '@p4/api-sdk/react';
     *     import type { GetDashboardStatsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetDashboardStats();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetDashboardStatsResponse | undefined = result.data;
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetExchangesId` |
     *     | Helper | `getExchangesId` |
     *     | Input | `GetExchangesIdInput` |
     *     | Response | `GetExchangesIdResponse` |
     *     | Options | `getExchangesIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetExchangesId } from '@p4/api-sdk/react';
     *     import type { GetExchangesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetExchangesId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetExchangesIdResponse | undefined = result.data;
     *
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
     *     | Response | `PostExchangesIdApproveResponse` |
     *     | Options | `postExchangesIdApproveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostExchangesIdApprove } from '@p4/api-sdk/react';
     *     import type { PostExchangesIdApproveInput, PostExchangesIdApproveResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostExchangesIdApprove();
     *
     *       const submit = (input: PostExchangesIdApproveInput): Promise<PostExchangesIdApproveResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostExchangesIdCreateReplacementResponse` |
     *     | Options | `postExchangesIdCreateReplacementMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostExchangesIdCreateReplacement } from '@p4/api-sdk/react';
     *     import type { PostExchangesIdCreateReplacementInput, PostExchangesIdCreateReplacementResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostExchangesIdCreateReplacement();
     *
     *       const submit = (input: PostExchangesIdCreateReplacementInput): Promise<PostExchangesIdCreateReplacementResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostExchangesIdRejectResponse` |
     *     | Options | `postExchangesIdRejectMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostExchangesIdReject } from '@p4/api-sdk/react';
     *     import type { PostExchangesIdRejectInput, PostExchangesIdRejectResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostExchangesIdReject();
     *
     *       const submit = (input: PostExchangesIdRejectInput): Promise<PostExchangesIdRejectResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetExchangesMineQuery` |
     *     | Response | `GetExchangesMineResponse` |
     *     | Options | `getExchangesMineQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetExchangesMine } from '@p4/api-sdk/react';
     *     import type { GetExchangesMineQuery, GetExchangesMineResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetExchangesMineQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       status: 'approved',
     *       orderId: '11111111-1111-4111-8111-111111111111',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetExchangesMine({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetExchangesMineResponse | undefined = result.data;
     *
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
     *     | Response | `DeleteFilesIdResponse` |
     *     | Options | `deleteFilesIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteFilesId } from '@p4/api-sdk/react';
     *     import type { DeleteFilesIdInput, DeleteFilesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useDeleteFilesId();
     *
     *       const submit = (input: DeleteFilesIdInput): Promise<DeleteFilesIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetFilesIdDownloadResponse` |
     *     | Options | `getFilesIdDownloadQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetFilesIdDownload } from '@p4/api-sdk/react';
     *     import type { GetFilesIdDownloadResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetFilesIdDownload({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetFilesIdDownloadResponse | undefined = result.data;
     *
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
     *     | Query | `GetFilesSignUploadUrlQuery` |
     *     | Response | `GetFilesSignUploadUrlResponse` |
     *     | Options | `getFilesSignUploadUrlQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetFilesSignUploadUrl } from '@p4/api-sdk/react';
     *     import type { GetFilesSignUploadUrlQuery, GetFilesSignUploadUrlResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetFilesSignUploadUrlQuery = {
     *       name: 'ao-thun.jpg',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetFilesSignUploadUrl({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetFilesSignUploadUrlResponse | undefined = result.data;
     *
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
     *     | Query | `GetFilesSignUploadUrlsQuery` |
     *     | Response | `GetFilesSignUploadUrlsResponse` |
     *     | Options | `getFilesSignUploadUrlsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetFilesSignUploadUrls } from '@p4/api-sdk/react';
     *     import type { GetFilesSignUploadUrlsQuery, GetFilesSignUploadUrlsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetFilesSignUploadUrlsQuery = {
     *       names: 'ao-thun-1.jpg,ao-thun-2.jpg',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetFilesSignUploadUrls({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetFilesSignUploadUrlsResponse | undefined = result.data;
     *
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
     *     | Response | `PostFilesUploadsResponse` |
     *     | Options | `postFilesUploadsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostFilesUploads } from '@p4/api-sdk/react';
     *     import type { PostFilesUploadsInput, PostFilesUploadsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostFilesUploads();
     *
     *       const submit = (input: PostFilesUploadsInput): Promise<PostFilesUploadsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetFilesUploadsIdResponse` |
     *     | Options | `getFilesUploadsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetFilesUploadsId } from '@p4/api-sdk/react';
     *     import type { GetFilesUploadsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetFilesUploadsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetFilesUploadsIdResponse | undefined = result.data;
     *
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
     *     | Response | `PostFilesUploadsIdCompleteResponse` |
     *     | Options | `postFilesUploadsIdCompleteMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostFilesUploadsIdComplete } from '@p4/api-sdk/react';
     *     import type { PostFilesUploadsIdCompleteInput, PostFilesUploadsIdCompleteResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostFilesUploadsIdComplete();
     *
     *       const submit = (input: PostFilesUploadsIdCompleteInput): Promise<PostFilesUploadsIdCompleteResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostFilesUploadsBatchResponse` |
     *     | Options | `postFilesUploadsBatchMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostFilesUploadsBatch } from '@p4/api-sdk/react';
     *     import type { PostFilesUploadsBatchInput, PostFilesUploadsBatchResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostFilesUploadsBatch();
     *
     *       const submit = (input: PostFilesUploadsBatchInput): Promise<PostFilesUploadsBatchResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostFilesUploadsBatchCompleteResponse` |
     *     | Options | `postFilesUploadsBatchCompleteMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostFilesUploadsBatchComplete } from '@p4/api-sdk/react';
     *     import type { PostFilesUploadsBatchCompleteInput, PostFilesUploadsBatchCompleteResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostFilesUploadsBatchComplete();
     *
     *       const submit = (input: PostFilesUploadsBatchCompleteInput): Promise<PostFilesUploadsBatchCompleteResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetInternalMetricsResponse` |
     *     | Options | `getInternalMetricsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetInternalMetrics } from '@p4/api-sdk/react';
     *     import type { GetInternalMetricsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetInternalMetrics();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetInternalMetricsResponse | undefined = result.data;
     *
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
     *     | Response | `GetMeCapabilitiesResponse` |
     *     | Options | `getMeCapabilitiesQueryOptions` |
     *     | Resource hook | `useCapabilities` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCapabilities } from '@p4/api-sdk/react';
     *     import type { GetMeCapabilitiesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(accountId: string) {
     *       const result = useCapabilities(accountId);
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetMeCapabilitiesResponse | undefined = result.data;
     *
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
     *     | Response | `PostMeEmailChangeRequestsResponse` |
     *     | Options | `postMeEmailChangeRequestsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostMeEmailChangeRequests } from '@p4/api-sdk/react';
     *     import type { PostMeEmailChangeRequestsInput, PostMeEmailChangeRequestsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostMeEmailChangeRequests();
     *
     *       const submit = (input: PostMeEmailChangeRequestsInput): Promise<PostMeEmailChangeRequestsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostMeEmailChangesConfirmResponse` |
     *     | Options | `postMeEmailChangesConfirmMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostMeEmailChangesConfirm } from '@p4/api-sdk/react';
     *     import type { PostMeEmailChangesConfirmInput, PostMeEmailChangesConfirmResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostMeEmailChangesConfirm();
     *
     *       const submit = (input: PostMeEmailChangesConfirmInput): Promise<PostMeEmailChangesConfirmResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetMeNotificationPreferencesResponse` |
     *     | Options | `getMeNotificationPreferencesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetMeNotificationPreferences } from '@p4/api-sdk/react';
     *     import type { GetMeNotificationPreferencesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetMeNotificationPreferences();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetMeNotificationPreferencesResponse | undefined = result.data;
     *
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
     *     | Response | `PatchMeNotificationPreferencesResponse` |
     *     | Options | `patchMeNotificationPreferencesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchMeNotificationPreferences } from '@p4/api-sdk/react';
     *     import type { PatchMeNotificationPreferencesInput, PatchMeNotificationPreferencesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchMeNotificationPreferences();
     *
     *       const submit = (input: PatchMeNotificationPreferencesInput): Promise<PatchMeNotificationPreferencesResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetMePreferencesResponse` |
     *     | Options | `getMePreferencesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetMePreferences } from '@p4/api-sdk/react';
     *     import type { GetMePreferencesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetMePreferences();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetMePreferencesResponse | undefined = result.data;
     *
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
     *     | Response | `PatchMePreferencesResponse` |
     *     | Options | `patchMePreferencesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchMePreferences } from '@p4/api-sdk/react';
     *     import type { PatchMePreferencesInput, PatchMePreferencesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchMePreferences();
     *
     *       const submit = (input: PatchMePreferencesInput): Promise<PatchMePreferencesResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetMeProfileResponse` |
     *     | Options | `getMeProfileQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetMeProfile } from '@p4/api-sdk/react';
     *     import type { GetMeProfileResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetMeProfile();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetMeProfileResponse | undefined = result.data;
     *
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
     *     | Response | `PatchMeProfileResponse` |
     *     | Options | `patchMeProfileMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchMeProfile } from '@p4/api-sdk/react';
     *     import type { PatchMeProfileInput, PatchMeProfileResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchMeProfile();
     *
     *       const submit = (input: PatchMeProfileInput): Promise<PatchMeProfileResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetMeSessionsResponse` |
     *     | Options | `getMeSessionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetMeSessions } from '@p4/api-sdk/react';
     *     import type { GetMeSessionsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetMeSessions();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetMeSessionsResponse | undefined = result.data;
     *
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
     *     | Response | `DeleteMeSessionsIdResponse` |
     *     | Options | `deleteMeSessionsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteMeSessionsId } from '@p4/api-sdk/react';
     *     import type { DeleteMeSessionsIdInput, DeleteMeSessionsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useDeleteMeSessionsId();
     *
     *       const submit = (input: DeleteMeSessionsIdInput): Promise<DeleteMeSessionsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostMeSessionsRevokeOthersResponse` |
     *     | Options | `postMeSessionsRevokeOthersMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostMeSessionsRevokeOthers } from '@p4/api-sdk/react';
     *     import type { PostMeSessionsRevokeOthersInput, PostMeSessionsRevokeOthersResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostMeSessionsRevokeOthers();
     *
     *       const submit = (input: PostMeSessionsRevokeOthersInput): Promise<PostMeSessionsRevokeOthersResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetNavigationPlacementResponse` |
     *     | Options | `getNavigationPlacementQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetNavigationPlacement } from '@p4/api-sdk/react';
     *     import type { GetNavigationPlacementResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(placement: string) {
     *       const result = useGetNavigationPlacement({ params: { path: { placement } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetNavigationPlacementResponse | undefined = result.data;
     *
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
     *     | Query | `GetNotificationsQuery` |
     *     | Response | `GetNotificationsResponse` |
     *     | Options | `getNotificationsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetNotifications } from '@p4/api-sdk/react';
     *     import type { GetNotificationsQuery, GetNotificationsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetNotificationsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       readStatus: 'all',
     *       type: 'order.placed',
     *       createdFrom: '2026-01-31',
     *       createdTo: '2026-01-31',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetNotifications({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetNotificationsResponse | undefined = result.data;
     *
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
     *     | Response | `PostNotificationsIdReadResponse` |
     *     | Options | `postNotificationsIdReadMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostNotificationsIdRead } from '@p4/api-sdk/react';
     *     import type { PostNotificationsIdReadInput, PostNotificationsIdReadResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostNotificationsIdRead();
     *
     *       const submit = (input: PostNotificationsIdReadInput): Promise<PostNotificationsIdReadResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostNotificationsReadAllResponse` |
     *     | Options | `postNotificationsReadAllMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostNotificationsReadAll } from '@p4/api-sdk/react';
     *     import type { PostNotificationsReadAllInput, PostNotificationsReadAllResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostNotificationsReadAll();
     *
     *       const submit = (input: PostNotificationsReadAllInput): Promise<PostNotificationsReadAllResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetNotificationsUnreadCountResponse` |
     *     | Options | `getNotificationsUnreadCountQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetNotificationsUnreadCount } from '@p4/api-sdk/react';
     *     import type { GetNotificationsUnreadCountResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetNotificationsUnreadCount();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetNotificationsUnreadCountResponse | undefined = result.data;
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrderItemsIdReviews` |
     *     | Helper | `postOrderItemsIdReviews` |
     *     | Input | `PostOrderItemsIdReviewsInput` |
     *     | Response | `PostOrderItemsIdReviewsResponse` |
     *     | Options | `postOrderItemsIdReviewsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrderItemsIdReviews } from '@p4/api-sdk/react';
     *     import type { PostOrderItemsIdReviewsInput, PostOrderItemsIdReviewsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostOrderItemsIdReviews();
     *
     *       const submit = (input: PostOrderItemsIdReviewsInput): Promise<PostOrderItemsIdReviewsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetOrdersQuery` |
     *     | Response | `GetOrdersResponse` |
     *     | Options | `getOrdersQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrders } from '@p4/api-sdk/react';
     *     import type { GetOrdersQuery, GetOrdersResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetOrdersQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'id',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       status: 'cancelled',
     *       paymentStatus: 'failed',
     *       shipmentStatus: 'cancelled',
     *       createdFrom: '2026-01-31',
     *       createdTo: '2026-01-31',
     *       minTotal: 0,
     *       maxTotal: 0,
     *     };
     *
     *     export function useExample() {
     *       const result = useGetOrders({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetOrdersResponse | undefined = result.data;
     *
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
     *     | Response | `PostOrdersResponse` |
     *     | Options | `postOrdersMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrders } from '@p4/api-sdk/react';
     *     import type { PostOrdersInput, PostOrdersResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostOrders();
     *
     *       const submit = (input: PostOrdersInput): Promise<PostOrdersResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetOrdersId` |
     *     | Helper | `getOrdersId` |
     *     | Input | `GetOrdersIdInput` |
     *     | Response | `GetOrdersIdResponse` |
     *     | Options | `getOrdersIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrdersId } from '@p4/api-sdk/react';
     *     import type { GetOrdersIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetOrdersId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetOrdersIdResponse | undefined = result.data;
     *
     *       return { ...result, response };
     *     }
     *     ```
     *
     *     Admin dùng chung endpoint này (không có bản `/api/admin` riêng); cũng được liệt kê trong **Admin / orders**.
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdCancel` |
     *     | Helper | `postOrdersIdCancel` |
     *     | Input | `PostOrdersIdCancelInput` |
     *     | Response | `PostOrdersIdCancelResponse` |
     *     | Options | `postOrdersIdCancelMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdCancel } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdCancelInput, PostOrdersIdCancelResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostOrdersIdCancel();
     *
     *       const submit = (input: PostOrdersIdCancelInput): Promise<PostOrdersIdCancelResponse> =>
     *         mutation.mutateAsync(input);
     *
     *       return { ...mutation, submit };
     *     }
     *     ```
     *
     *     Admin dùng chung endpoint này (không có bản `/api/admin` riêng); cũng được liệt kê trong **Admin / orders**.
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdCancellationRequests` |
     *     | Helper | `postOrdersIdCancellationRequests` |
     *     | Input | `PostOrdersIdCancellationRequestsInput` |
     *     | Response | `PostOrdersIdCancellationRequestsResponse` |
     *     | Options | `postOrdersIdCancellationRequestsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdCancellationRequests } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdCancellationRequestsInput, PostOrdersIdCancellationRequestsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostOrdersIdCancellationRequests();
     *
     *       const submit = (input: PostOrdersIdCancellationRequestsInput): Promise<PostOrdersIdCancellationRequestsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostOrdersIdConfirmResponse` |
     *     | Options | `postOrdersIdConfirmMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdConfirm } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdConfirmInput, PostOrdersIdConfirmResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostOrdersIdConfirm();
     *
     *       const submit = (input: PostOrdersIdConfirmInput): Promise<PostOrdersIdConfirmResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetOrdersIdEvents` |
     *     | Helper | `getOrdersIdEvents` |
     *     | Input | `GetOrdersIdEventsInput` |
     *     | Query | `GetOrdersIdEventsQuery` |
     *     | Response | `GetOrdersIdEventsResponse` |
     *     | Options | `getOrdersIdEventsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrdersIdEvents } from '@p4/api-sdk/react';
     *     import type { GetOrdersIdEventsQuery, GetOrdersIdEventsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetOrdersIdEventsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample(id: string) {
     *       const result = useGetOrdersIdEvents({ params: { path: { id }, query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetOrdersIdEventsResponse | undefined = result.data;
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdExchanges` |
     *     | Helper | `postOrdersIdExchanges` |
     *     | Input | `PostOrdersIdExchangesInput` |
     *     | Response | `PostOrdersIdExchangesResponse` |
     *     | Options | `postOrdersIdExchangesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdExchanges } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdExchangesInput, PostOrdersIdExchangesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostOrdersIdExchanges();
     *
     *       const submit = (input: PostOrdersIdExchangesInput): Promise<PostOrdersIdExchangesResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdPaymentAttempts` |
     *     | Helper | `postOrdersIdPaymentAttempts` |
     *     | Input | `PostOrdersIdPaymentAttemptsInput` |
     *     | Response | `PostOrdersIdPaymentAttemptsResponse` |
     *     | Options | `postOrdersIdPaymentAttemptsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdPaymentAttempts } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdPaymentAttemptsInput, PostOrdersIdPaymentAttemptsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostOrdersIdPaymentAttempts();
     *
     *       const submit = (input: PostOrdersIdPaymentAttemptsInput): Promise<PostOrdersIdPaymentAttemptsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetOrdersIdPayments` |
     *     | Helper | `getOrdersIdPayments` |
     *     | Input | `GetOrdersIdPaymentsInput` |
     *     | Response | `GetOrdersIdPaymentsResponse` |
     *     | Options | `getOrdersIdPaymentsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrdersIdPayments } from '@p4/api-sdk/react';
     *     import type { GetOrdersIdPaymentsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetOrdersIdPayments({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetOrdersIdPaymentsResponse | undefined = result.data;
     *
     *       return { ...result, response };
     *     }
     *     ```
     *
     *     Admin dùng chung endpoint này (không có bản `/api/admin` riêng); cũng được liệt kê trong **Admin / payments**.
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
     *     | Response | `PostOrdersIdRefundsResponse` |
     *     | Options | `postOrdersIdRefundsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdRefunds } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdRefundsInput, PostOrdersIdRefundsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostOrdersIdRefunds();
     *
     *       const submit = (input: PostOrdersIdRefundsInput): Promise<PostOrdersIdRefundsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostOrdersIdReturns` |
     *     | Helper | `postOrdersIdReturns` |
     *     | Input | `PostOrdersIdReturnsInput` |
     *     | Response | `PostOrdersIdReturnsResponse` |
     *     | Options | `postOrdersIdReturnsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdReturns } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdReturnsInput, PostOrdersIdReturnsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostOrdersIdReturns();
     *
     *       const submit = (input: PostOrdersIdReturnsInput): Promise<PostOrdersIdReturnsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetOrdersIdShipments` |
     *     | Helper | `getOrdersIdShipments` |
     *     | Input | `GetOrdersIdShipmentsInput` |
     *     | Response | `GetOrdersIdShipmentsResponse` |
     *     | Options | `getOrdersIdShipmentsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrdersIdShipments } from '@p4/api-sdk/react';
     *     import type { GetOrdersIdShipmentsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetOrdersIdShipments({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetOrdersIdShipmentsResponse | undefined = result.data;
     *
     *       return { ...result, response };
     *     }
     *     ```
     *
     *     Admin dùng chung endpoint này (không có bản `/api/admin` riêng); cũng được liệt kê trong **Admin / fulfillment**.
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
     *     | Response | `PostOrdersIdShipmentsResponse` |
     *     | Options | `postOrdersIdShipmentsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdShipments } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdShipmentsInput, PostOrdersIdShipmentsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostOrdersIdShipments();
     *
     *       const submit = (input: PostOrdersIdShipmentsInput): Promise<PostOrdersIdShipmentsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostOrdersIdStartProcessingResponse` |
     *     | Options | `postOrdersIdStartProcessingMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostOrdersIdStartProcessing } from '@p4/api-sdk/react';
     *     import type { PostOrdersIdStartProcessingInput, PostOrdersIdStartProcessingResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostOrdersIdStartProcessing();
     *
     *       const submit = (input: PostOrdersIdStartProcessingInput): Promise<PostOrdersIdStartProcessingResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetOrdersMineQuery` |
     *     | Response | `GetOrdersMineResponse` |
     *     | Options | `getOrdersMineQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetOrdersMine } from '@p4/api-sdk/react';
     *     import type { GetOrdersMineQuery, GetOrdersMineResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetOrdersMineQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'id',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       status: 'cancelled',
     *       paymentStatus: 'failed',
     *       shipmentStatus: 'cancelled',
     *       createdFrom: '2026-01-31',
     *       createdTo: '2026-01-31',
     *       minTotal: 0,
     *       maxTotal: 0,
     *     };
     *
     *     export function useExample() {
     *       const result = useGetOrdersMine({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetOrdersMineResponse | undefined = result.data;
     *
     *       return { ...result, response };
     *     }
     *     ```
     *
     *     Admin dùng chung endpoint này (không có bản `/api/admin` riêng); cũng được liệt kê trong **Admin / orders**.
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
     *     | Response | `GetPagesSlugResponse` |
     *     | Options | `getPagesSlugQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPagesSlug } from '@p4/api-sdk/react';
     *     import type { GetPagesSlugResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(slug: string) {
     *       const result = useGetPagesSlug({ params: { path: { slug } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetPagesSlugResponse | undefined = result.data;
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostPaymentsIdMockPay` |
     *     | Helper | `postPaymentsIdMockPay` |
     *     | Input | `PostPaymentsIdMockPayInput` |
     *     | Response | `PostPaymentsIdMockPayResponse` |
     *     | Options | `postPaymentsIdMockPayMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostPaymentsIdMockPay } from '@p4/api-sdk/react';
     *     import type { PostPaymentsIdMockPayInput, PostPaymentsIdMockPayResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostPaymentsIdMockPay();
     *
     *       const submit = (input: PostPaymentsIdMockPayInput): Promise<PostPaymentsIdMockPayResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostPaymentsWebhookStripeResponse` |
     *     | Options | `postPaymentsWebhookStripeMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostPaymentsWebhookStripe } from '@p4/api-sdk/react';
     *     import type { PostPaymentsWebhookStripeInput, PostPaymentsWebhookStripeResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostPaymentsWebhookStripe();
     *
     *       const submit = (input: PostPaymentsWebhookStripeInput): Promise<PostPaymentsWebhookStripeResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetPoliciesCurrentResponse` |
     *     | Options | `getPoliciesCurrentQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPoliciesCurrent } from '@p4/api-sdk/react';
     *     import type { GetPoliciesCurrentResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetPoliciesCurrent();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetPoliciesCurrentResponse | undefined = result.data;
     *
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
     *     | Query | `GetPostCategoriesQuery` |
     *     | Response | `GetPostCategoriesResponse` |
     *     | Options | `getPostCategoriesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPostCategories } from '@p4/api-sdk/react';
     *     import type { GetPostCategoriesQuery, GetPostCategoriesResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetPostCategoriesQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'name',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetPostCategories({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetPostCategoriesResponse | undefined = result.data;
     *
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
     *     | Query | `GetPostTagsQuery` |
     *     | Response | `GetPostTagsResponse` |
     *     | Options | `getPostTagsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPostTags } from '@p4/api-sdk/react';
     *     import type { GetPostTagsQuery, GetPostTagsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetPostTagsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'name',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetPostTags({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetPostTagsResponse | undefined = result.data;
     *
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
     *     | Query | `GetPostsQuery` |
     *     | Response | `GetPostsResponse` |
     *     | Options | `getPostsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPosts } from '@p4/api-sdk/react';
     *     import type { GetPostsQuery, GetPostsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetPostsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'title',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       taxonomyId: '11111111-1111-4111-8111-111111111111',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetPosts({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetPostsResponse | undefined = result.data;
     *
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
     *     | Response | `GetPostsSlugResponse` |
     *     | Options | `getPostsSlugQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetPostsSlug } from '@p4/api-sdk/react';
     *     import type { GetPostsSlugResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(slug: string) {
     *       const result = useGetPostsSlug({ params: { path: { slug } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetPostsSlugResponse | undefined = result.data;
     *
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
     *     | Query | `GetProcessesQuery` |
     *     | Response | `GetProcessesResponse` |
     *     | Options | `getProcessesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProcesses } from '@p4/api-sdk/react';
     *     import type { GetProcessesQuery, GetProcessesResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetProcessesQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetProcesses({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetProcessesResponse | undefined = result.data;
     *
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
     *     | Response | `GetProcessesIdResponse` |
     *     | Options | `getProcessesIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProcessesId } from '@p4/api-sdk/react';
     *     import type { GetProcessesIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetProcessesId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetProcessesIdResponse | undefined = result.data;
     *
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
     *     | Response | `PostProcessesIdCancelResponse` |
     *     | Options | `postProcessesIdCancelMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostProcessesIdCancel } from '@p4/api-sdk/react';
     *     import type { PostProcessesIdCancelInput, PostProcessesIdCancelResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostProcessesIdCancel();
     *
     *       const submit = (input: PostProcessesIdCancelInput): Promise<PostProcessesIdCancelResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostProcessesIdConfirmResponse` |
     *     | Options | `postProcessesIdConfirmMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostProcessesIdConfirm } from '@p4/api-sdk/react';
     *     import type { PostProcessesIdConfirmInput, PostProcessesIdConfirmResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostProcessesIdConfirm();
     *
     *       const submit = (input: PostProcessesIdConfirmInput): Promise<PostProcessesIdConfirmResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetProcessesIdDownloadResponse` |
     *     | Options | `getProcessesIdDownloadQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProcessesIdDownload } from '@p4/api-sdk/react';
     *     import type { GetProcessesIdDownloadResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetProcessesIdDownload({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetProcessesIdDownloadResponse | undefined = result.data;
     *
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
     *     | Query | `GetProcessesIdItemsQuery` |
     *     | Response | `GetProcessesIdItemsResponse` |
     *     | Options | `getProcessesIdItemsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProcessesIdItems } from '@p4/api-sdk/react';
     *     import type { GetProcessesIdItemsQuery, GetProcessesIdItemsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetProcessesIdItemsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'index',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample(id: string) {
     *       const result = useGetProcessesIdItems({ params: { path: { id }, query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetProcessesIdItemsResponse | undefined = result.data;
     *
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
     *     | Query | `GetProductsQuery` |
     *     | Response | `GetProductsResponse` |
     *     | Options | `getProductsQueryOptions` |
     *     | Resource hook | `useStorefrontProducts` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useStorefrontProducts } from '@p4/api-sdk/react';
     *     import type { GetProductsQuery, GetProductsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetProductsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'name',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       categoryId: ['11111111-1111-4111-8111-111111111111'],
     *       size: ['M'],
     *       color: ['black'],
     *       availability: 'in_stock',
     *       minRating: 4,
     *       minPrice: 100000,
     *       maxPrice: 500000,
     *       minStock: 0,
     *       maxStock: 100,
     *     };
     *
     *     export function useExample() {
     *       const result = useStorefrontProducts(query);
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetProductsResponse | undefined = result.data;
     *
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
     *     | Response | `PostProductsResponse` |
     *     | Options | `postProductsMutationOptions` |
     *     | Resource hook | `useCreateProduct` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCreateProduct } from '@p4/api-sdk/react';
     *     import type { PostProductsBody, PostProductsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useCreateProduct();
     *
     *       const submit = (body: PostProductsBody): Promise<PostProductsResponse> =>
     *         mutation.mutateAsync(body);
     *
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
     *     | Response | `GetProductsIdResponse` |
     *     | Options | `getProductsIdQueryOptions` |
     *     | Resource hook | `useStorefrontProduct` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useStorefrontProduct } from '@p4/api-sdk/react';
     *     import type { GetProductsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useStorefrontProduct(id);
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetProductsIdResponse | undefined = result.data;
     *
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
     *     | Response | `PutProductsIdResponse` |
     *     | Options | `putProductsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutProductsId } from '@p4/api-sdk/react';
     *     import type { PutProductsIdInput, PutProductsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePutProductsId();
     *
     *       const submit = (input: PutProductsIdInput): Promise<PutProductsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `DeleteProductsIdResponse` |
     *     | Options | `deleteProductsIdMutationOptions` |
     *     | Resource hook | `useDeleteProduct` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteProduct } from '@p4/api-sdk/react';
     *     import type { DeleteProductsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useDeleteProduct();
     *
     *       const submit = (id: string): Promise<DeleteProductsIdResponse> =>
     *         mutation.mutateAsync(id);
     *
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
     *     | Response | `PatchProductsIdResponse` |
     *     | Options | `patchProductsIdMutationOptions` |
     *     | Resource hook | `useUpdateProduct` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useUpdateProduct } from '@p4/api-sdk/react';
     *     import type { ProductUpdateInput, PatchProductsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useUpdateProduct();
     *
     *       const submit = (id: string, body: ProductUpdateInput): Promise<PatchProductsIdResponse> =>
     *         mutation.mutateAsync({ id, body });
     *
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
     *     | Response | `PostProductsIdImagesResponse` |
     *     | Options | `postProductsIdImagesMutationOptions` |
     *     | Resource hook | `useAddProductImage` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useAddProductImage } from '@p4/api-sdk/react';
     *     import type { PostProductsIdImagesBody, PostProductsIdImagesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useAddProductImage();
     *
     *       const submit = (id: string, body: PostProductsIdImagesBody): Promise<PostProductsIdImagesResponse> =>
     *         mutation.mutateAsync({ id, body });
     *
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
     *     | Response | `DeleteProductsIdImagesImageIdResponse` |
     *     | Options | `deleteProductsIdImagesImageIdMutationOptions` |
     *     | Resource hook | `useRemoveProductImage` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useRemoveProductImage } from '@p4/api-sdk/react';
     *     import type { DeleteProductsIdImagesImageIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useRemoveProductImage();
     *
     *       const submit = (id: string, imageId: string): Promise<DeleteProductsIdImagesImageIdResponse> =>
     *         mutation.mutateAsync({ id, imageId });
     *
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
     *     | Response | `PatchProductsIdPublicationResponse` |
     *     | Options | `patchProductsIdPublicationMutationOptions` |
     *     | Resource hook | `useUpdateProductPublication` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useUpdateProductPublication } from '@p4/api-sdk/react';
     *     import type { PatchProductsIdPublicationBody, PatchProductsIdPublicationResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useUpdateProductPublication();
     *
     *       const submit = (id: string, body: PatchProductsIdPublicationBody): Promise<PatchProductsIdPublicationResponse> =>
     *         mutation.mutateAsync({ id, body });
     *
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
     *     | Response | `GetProductsIdReviewSummaryResponse` |
     *     | Options | `getProductsIdReviewSummaryQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProductsIdReviewSummary } from '@p4/api-sdk/react';
     *     import type { GetProductsIdReviewSummaryResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetProductsIdReviewSummary({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetProductsIdReviewSummaryResponse | undefined = result.data;
     *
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
     *     | Query | `GetProductsIdReviewsQuery` |
     *     | Response | `GetProductsIdReviewsResponse` |
     *     | Options | `getProductsIdReviewsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProductsIdReviews } from '@p4/api-sdk/react';
     *     import type { GetProductsIdReviewsQuery, GetProductsIdReviewsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetProductsIdReviewsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'rating',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       rating: 5,
     *     };
     *
     *     export function useExample(id: string) {
     *       const result = useGetProductsIdReviews({ params: { path: { id }, query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetProductsIdReviewsResponse | undefined = result.data;
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostProductsIdReviews` |
     *     | Helper | `postProductsIdReviews` |
     *     | Input | `PostProductsIdReviewsInput` |
     *     | Response | `PostProductsIdReviewsResponse` |
     *     | Options | `postProductsIdReviewsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostProductsIdReviews } from '@p4/api-sdk/react';
     *     import type { PostProductsIdReviewsInput, PostProductsIdReviewsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostProductsIdReviews();
     *
     *       const submit = (input: PostProductsIdReviewsInput): Promise<PostProductsIdReviewsResponse> =>
     *         mutation.mutateAsync(input);
     *
     *       return { ...mutation, submit };
     *     }
     *     ```
     *
     *     Admin dùng chung endpoint này (không có bản `/api/admin` riêng); cũng được liệt kê trong **Admin / products**.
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteProductsIdReviewsReviewId` |
     *     | Helper | `deleteProductsIdReviewsReviewId` |
     *     | Input | `DeleteProductsIdReviewsReviewIdInput` |
     *     | Response | `DeleteProductsIdReviewsReviewIdResponse` |
     *     | Options | `deleteProductsIdReviewsReviewIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteProductsIdReviewsReviewId } from '@p4/api-sdk/react';
     *     import type { DeleteProductsIdReviewsReviewIdInput, DeleteProductsIdReviewsReviewIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useDeleteProductsIdReviewsReviewId();
     *
     *       const submit = (input: DeleteProductsIdReviewsReviewIdInput): Promise<DeleteProductsIdReviewsReviewIdResponse> =>
     *         mutation.mutateAsync(input);
     *
     *       return { ...mutation, submit };
     *     }
     *     ```
     *
     *     Admin dùng chung endpoint này (không có bản `/api/admin` riêng); cũng được liệt kê trong **Admin / products**.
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
     *     | Response | `GetProductsIdVariantsResponse` |
     *     | Options | `getProductsIdVariantsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetProductsIdVariants } from '@p4/api-sdk/react';
     *     import type { GetProductsIdVariantsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetProductsIdVariants({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetProductsIdVariantsResponse | undefined = result.data;
     *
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
     *     | Response | `PostProductsIdVariantsResponse` |
     *     | Options | `postProductsIdVariantsMutationOptions` |
     *     | Resource hook | `useCreateProductVariant` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useCreateProductVariant } from '@p4/api-sdk/react';
     *     import type { PostProductsIdVariantsBody, PostProductsIdVariantsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useCreateProductVariant();
     *
     *       const submit = (id: string, body: PostProductsIdVariantsBody): Promise<PostProductsIdVariantsResponse> =>
     *         mutation.mutateAsync({ id, body });
     *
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
     *     | Response | `PatchProductsIdVariantsVariantIdResponse` |
     *     | Options | `patchProductsIdVariantsVariantIdMutationOptions` |
     *     | Resource hook | `useUpdateProductVariant` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useUpdateProductVariant } from '@p4/api-sdk/react';
     *     import type { PatchProductsIdVariantsVariantIdBody, PatchProductsIdVariantsVariantIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useUpdateProductVariant();
     *
     *       const submit = (id: string, variantId: string, body: PatchProductsIdVariantsVariantIdBody): Promise<PatchProductsIdVariantsVariantIdResponse> =>
     *         mutation.mutateAsync({ id, variantId, body });
     *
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
     *     | Response | `PatchProductsIdVariantsVariantIdImagesResponse` |
     *     | Options | `patchProductsIdVariantsVariantIdImagesMutationOptions` |
     *     | Resource hook | `useUpdateProductVariantImages` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useUpdateProductVariantImages } from '@p4/api-sdk/react';
     *     import type { PatchProductsIdVariantsVariantIdImagesBody, PatchProductsIdVariantsVariantIdImagesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useUpdateProductVariantImages();
     *
     *       const submit = (id: string, variantId: string, body: PatchProductsIdVariantsVariantIdImagesBody): Promise<PatchProductsIdVariantsVariantIdImagesResponse> =>
     *         mutation.mutateAsync({ id, variantId, body });
     *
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
     *     | Response | `GetProductsBySlugSlugResponse` |
     *     | Options | `getProductsBySlugSlugQueryOptions` |
     *     | Resource hook | `useProductBySlug` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useProductBySlug } from '@p4/api-sdk/react';
     *     import type { GetProductsBySlugSlugResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(slug: string) {
     *       const result = useProductBySlug(slug);
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetProductsBySlugSlugResponse | undefined = result.data;
     *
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
     *     | Query | `GetProductsFacetsQuery` |
     *     | Response | `GetProductsFacetsResponse` |
     *     | Options | `getProductsFacetsQueryOptions` |
     *     | Resource hook | `useStorefrontProductFacets` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useStorefrontProductFacets } from '@p4/api-sdk/react';
     *     import type { GetProductsFacetsQuery, GetProductsFacetsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetProductsFacetsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'name',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       categoryId: ['11111111-1111-4111-8111-111111111111'],
     *       size: ['M'],
     *       color: ['black'],
     *       availability: 'in_stock',
     *       minRating: 4,
     *       minPrice: 100000,
     *       maxPrice: 500000,
     *       minStock: 0,
     *       maxStock: 100,
     *     };
     *
     *     export function useExample() {
     *       const result = useStorefrontProductFacets(query);
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetProductsFacetsResponse | undefined = result.data;
     *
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
     *     | Query | `GetRefundsQuery` |
     *     | Response | `GetRefundsResponse` |
     *     | Options | `getRefundsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetRefunds } from '@p4/api-sdk/react';
     *     import type { GetRefundsQuery, GetRefundsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetRefundsQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'amount',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       orderId: '11111111-1111-4111-8111-111111111111',
     *       status: 'completed',
     *       minAmount: 0,
     *       maxAmount: 0,
     *       createdFrom: '2026-01-31',
     *       createdTo: '2026-01-31',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetRefunds({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetRefundsResponse | undefined = result.data;
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetRefundsId` |
     *     | Helper | `getRefundsId` |
     *     | Input | `GetRefundsIdInput` |
     *     | Response | `GetRefundsIdResponse` |
     *     | Options | `getRefundsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetRefundsId } from '@p4/api-sdk/react';
     *     import type { GetRefundsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetRefundsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetRefundsIdResponse | undefined = result.data;
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetReturnsId` |
     *     | Helper | `getReturnsId` |
     *     | Input | `GetReturnsIdInput` |
     *     | Response | `GetReturnsIdResponse` |
     *     | Options | `getReturnsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetReturnsId } from '@p4/api-sdk/react';
     *     import type { GetReturnsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetReturnsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetReturnsIdResponse | undefined = result.data;
     *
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
     *     | Response | `PostReturnsIdApproveResponse` |
     *     | Options | `postReturnsIdApproveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdApprove } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdApproveInput, PostReturnsIdApproveResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostReturnsIdApprove();
     *
     *       const submit = (input: PostReturnsIdApproveInput): Promise<PostReturnsIdApproveResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostReturnsIdCompleteResponse` |
     *     | Options | `postReturnsIdCompleteMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdComplete } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdCompleteInput, PostReturnsIdCompleteResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostReturnsIdComplete();
     *
     *       const submit = (input: PostReturnsIdCompleteInput): Promise<PostReturnsIdCompleteResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostReturnsIdInTransitResponse` |
     *     | Options | `postReturnsIdInTransitMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdInTransit } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdInTransitInput, PostReturnsIdInTransitResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostReturnsIdInTransit();
     *
     *       const submit = (input: PostReturnsIdInTransitInput): Promise<PostReturnsIdInTransitResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostReturnsIdInspectResponse` |
     *     | Options | `postReturnsIdInspectMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdInspect } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdInspectInput, PostReturnsIdInspectResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostReturnsIdInspect();
     *
     *       const submit = (input: PostReturnsIdInspectInput): Promise<PostReturnsIdInspectResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostReturnsIdReceiveResponse` |
     *     | Options | `postReturnsIdReceiveMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdReceive } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdReceiveInput, PostReturnsIdReceiveResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostReturnsIdReceive();
     *
     *       const submit = (input: PostReturnsIdReceiveInput): Promise<PostReturnsIdReceiveResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostReturnsIdRejectResponse` |
     *     | Options | `postReturnsIdRejectMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReturnsIdReject } from '@p4/api-sdk/react';
     *     import type { PostReturnsIdRejectInput, PostReturnsIdRejectResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostReturnsIdReject();
     *
     *       const submit = (input: PostReturnsIdRejectInput): Promise<PostReturnsIdRejectResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetReturnsMineQuery` |
     *     | Response | `GetReturnsMineResponse` |
     *     | Options | `getReturnsMineQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetReturnsMine } from '@p4/api-sdk/react';
     *     import type { GetReturnsMineQuery, GetReturnsMineResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetReturnsMineQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       status: 'approved',
     *       orderId: '11111111-1111-4111-8111-111111111111',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetReturnsMine({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetReturnsMineResponse | undefined = result.data;
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePatchReviewsId` |
     *     | Helper | `patchReviewsId` |
     *     | Input | `PatchReviewsIdInput` |
     *     | Response | `PatchReviewsIdResponse` |
     *     | Options | `patchReviewsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePatchReviewsId } from '@p4/api-sdk/react';
     *     import type { PatchReviewsIdInput, PatchReviewsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePatchReviewsId();
     *
     *       const submit = (input: PatchReviewsIdInput): Promise<PatchReviewsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostReviewsIdModerationResponse` |
     *     | Options | `postReviewsIdModerationMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReviewsIdModeration } from '@p4/api-sdk/react';
     *     import type { PostReviewsIdModerationInput, PostReviewsIdModerationResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostReviewsIdModeration();
     *
     *       const submit = (input: PostReviewsIdModerationInput): Promise<PostReviewsIdModerationResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PutReviewsIdReplyResponse` |
     *     | Options | `putReviewsIdReplyMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutReviewsIdReply } from '@p4/api-sdk/react';
     *     import type { PutReviewsIdReplyInput, PutReviewsIdReplyResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePutReviewsIdReply();
     *
     *       const submit = (input: PutReviewsIdReplyInput): Promise<PutReviewsIdReplyResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostReviewsIdReports` |
     *     | Helper | `postReviewsIdReports` |
     *     | Input | `PostReviewsIdReportsInput` |
     *     | Response | `PostReviewsIdReportsResponse` |
     *     | Options | `postReviewsIdReportsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostReviewsIdReports } from '@p4/api-sdk/react';
     *     import type { PostReviewsIdReportsInput, PostReviewsIdReportsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostReviewsIdReports();
     *
     *       const submit = (input: PostReviewsIdReportsInput): Promise<PostReviewsIdReportsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetSearchSuggestionsQuery` |
     *     | Response | `GetSearchSuggestionsResponse` |
     *     | Options | `getSearchSuggestionsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetSearchSuggestions } from '@p4/api-sdk/react';
     *     import type { GetSearchSuggestionsQuery, GetSearchSuggestionsResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetSearchSuggestionsQuery = {
     *       q: 'áo',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetSearchSuggestions({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetSearchSuggestionsResponse | undefined = result.data;
     *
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
     *     | Response | `PostShipmentsIdCancelResponse` |
     *     | Options | `postShipmentsIdCancelMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdCancel } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdCancelInput, PostShipmentsIdCancelResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostShipmentsIdCancel();
     *
     *       const submit = (input: PostShipmentsIdCancelInput): Promise<PostShipmentsIdCancelResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostShipmentsIdDeliverResponse` |
     *     | Options | `postShipmentsIdDeliverMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdDeliver } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdDeliverInput, PostShipmentsIdDeliverResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostShipmentsIdDeliver();
     *
     *       const submit = (input: PostShipmentsIdDeliverInput): Promise<PostShipmentsIdDeliverResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetShipmentsIdEvents` |
     *     | Helper | `getShipmentsIdEvents` |
     *     | Input | `GetShipmentsIdEventsInput` |
     *     | Response | `GetShipmentsIdEventsResponse` |
     *     | Options | `getShipmentsIdEventsQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetShipmentsIdEvents } from '@p4/api-sdk/react';
     *     import type { GetShipmentsIdEventsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetShipmentsIdEvents({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetShipmentsIdEventsResponse | undefined = result.data;
     *
     *       return { ...result, response };
     *     }
     *     ```
     *
     *     Admin dùng chung endpoint này (không có bản `/api/admin` riêng); cũng được liệt kê trong **Admin / fulfillment**.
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
     *     | Response | `PostShipmentsIdFailResponse` |
     *     | Options | `postShipmentsIdFailMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdFail } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdFailInput, PostShipmentsIdFailResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostShipmentsIdFail();
     *
     *       const submit = (input: PostShipmentsIdFailInput): Promise<PostShipmentsIdFailResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostShipmentsIdHandoverResponse` |
     *     | Options | `postShipmentsIdHandoverMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdHandover } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdHandoverInput, PostShipmentsIdHandoverResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostShipmentsIdHandover();
     *
     *       const submit = (input: PostShipmentsIdHandoverInput): Promise<PostShipmentsIdHandoverResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostShipmentsIdLoseResponse` |
     *     | Options | `postShipmentsIdLoseMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdLose } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdLoseInput, PostShipmentsIdLoseResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostShipmentsIdLose();
     *
     *       const submit = (input: PostShipmentsIdLoseInput): Promise<PostShipmentsIdLoseResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostShipmentsIdOutForDeliveryResponse` |
     *     | Options | `postShipmentsIdOutForDeliveryMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdOutForDelivery } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdOutForDeliveryInput, PostShipmentsIdOutForDeliveryResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostShipmentsIdOutForDelivery();
     *
     *       const submit = (input: PostShipmentsIdOutForDeliveryInput): Promise<PostShipmentsIdOutForDeliveryResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostShipmentsIdPackResponse` |
     *     | Options | `postShipmentsIdPackMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdPack } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdPackInput, PostShipmentsIdPackResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostShipmentsIdPack();
     *
     *       const submit = (input: PostShipmentsIdPackInput): Promise<PostShipmentsIdPackResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostShipmentsIdReadyResponse` |
     *     | Options | `postShipmentsIdReadyMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdReady } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdReadyInput, PostShipmentsIdReadyResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostShipmentsIdReady();
     *
     *       const submit = (input: PostShipmentsIdReadyInput): Promise<PostShipmentsIdReadyResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostShipmentsIdReturnResponse` |
     *     | Options | `postShipmentsIdReturnMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShipmentsIdReturn } from '@p4/api-sdk/react';
     *     import type { PostShipmentsIdReturnInput, PostShipmentsIdReturnResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostShipmentsIdReturn();
     *
     *       const submit = (input: PostShipmentsIdReturnInput): Promise<PostShipmentsIdReturnResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `PostShippingQuotesResponse` |
     *     | Options | `postShippingQuotesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostShippingQuotes } from '@p4/api-sdk/react';
     *     import type { PostShippingQuotesInput, PostShippingQuotesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostShippingQuotes();
     *
     *       const submit = (input: PostShippingQuotesInput): Promise<PostShippingQuotesResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetShopConfigResponse` |
     *     | Options | `getShopConfigQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetShopConfig } from '@p4/api-sdk/react';
     *     import type { GetShopConfigResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetShopConfig();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetShopConfigResponse | undefined = result.data;
     *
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
     *     | Response | `PostStaffInvitationsAcceptResponse` |
     *     | Options | `postStaffInvitationsAcceptMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostStaffInvitationsAccept } from '@p4/api-sdk/react';
     *     import type { PostStaffInvitationsAcceptInput, PostStaffInvitationsAcceptResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostStaffInvitationsAccept();
     *
     *       const submit = (input: PostStaffInvitationsAcceptInput): Promise<PostStaffInvitationsAcceptResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostStockAlertSubscriptions` |
     *     | Helper | `postStockAlertSubscriptions` |
     *     | Input | `PostStockAlertSubscriptionsInput` |
     *     | Response | `PostStockAlertSubscriptionsResponse` |
     *     | Options | `postStockAlertSubscriptionsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostStockAlertSubscriptions } from '@p4/api-sdk/react';
     *     import type { PostStockAlertSubscriptionsInput, PostStockAlertSubscriptionsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostStockAlertSubscriptions();
     *
     *       const submit = (input: PostStockAlertSubscriptionsInput): Promise<PostStockAlertSubscriptionsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useDeleteStockAlertSubscriptionsId` |
     *     | Helper | `deleteStockAlertSubscriptionsId` |
     *     | Input | `DeleteStockAlertSubscriptionsIdInput` |
     *     | Response | `DeleteStockAlertSubscriptionsIdResponse` |
     *     | Options | `deleteStockAlertSubscriptionsIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteStockAlertSubscriptionsId } from '@p4/api-sdk/react';
     *     import type { DeleteStockAlertSubscriptionsIdInput, DeleteStockAlertSubscriptionsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useDeleteStockAlertSubscriptionsId();
     *
     *       const submit = (input: DeleteStockAlertSubscriptionsIdInput): Promise<DeleteStockAlertSubscriptionsIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetStockAlertSubscriptionsMineQuery` |
     *     | Response | `GetStockAlertSubscriptionsMineResponse` |
     *     | Options | `getStockAlertSubscriptionsMineQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetStockAlertSubscriptionsMine } from '@p4/api-sdk/react';
     *     import type { GetStockAlertSubscriptionsMineQuery, GetStockAlertSubscriptionsMineResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetStockAlertSubscriptionsMineQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetStockAlertSubscriptionsMine({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetStockAlertSubscriptionsMineResponse | undefined = result.data;
     *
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
     *     | Response | `GetStorefrontHomeResponse` |
     *     | Options | `getStorefrontHomeQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetStorefrontHome } from '@p4/api-sdk/react';
     *     import type { GetStorefrontHomeResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetStorefrontHome();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetStorefrontHomeResponse | undefined = result.data;
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostSupportTickets` |
     *     | Helper | `postSupportTickets` |
     *     | Input | `PostSupportTicketsInput` |
     *     | Response | `PostSupportTicketsResponse` |
     *     | Options | `postSupportTicketsMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostSupportTickets } from '@p4/api-sdk/react';
     *     import type { PostSupportTicketsInput, PostSupportTicketsResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostSupportTickets();
     *
     *       const submit = (input: PostSupportTicketsInput): Promise<PostSupportTicketsResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetSupportTicketsId` |
     *     | Helper | `getSupportTicketsId` |
     *     | Input | `GetSupportTicketsIdInput` |
     *     | Response | `GetSupportTicketsIdResponse` |
     *     | Options | `getSupportTicketsIdQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetSupportTicketsId } from '@p4/api-sdk/react';
     *     import type { GetSupportTicketsIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample(id: string) {
     *       const result = useGetSupportTicketsId({ params: { path: { id } } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetSupportTicketsIdResponse | undefined = result.data;
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostSupportTicketsIdClose` |
     *     | Helper | `postSupportTicketsIdClose` |
     *     | Input | `PostSupportTicketsIdCloseInput` |
     *     | Response | `PostSupportTicketsIdCloseResponse` |
     *     | Options | `postSupportTicketsIdCloseMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostSupportTicketsIdClose } from '@p4/api-sdk/react';
     *     import type { PostSupportTicketsIdCloseInput, PostSupportTicketsIdCloseResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostSupportTicketsIdClose();
     *
     *       const submit = (input: PostSupportTicketsIdCloseInput): Promise<PostSupportTicketsIdCloseResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `useGetSupportTicketsIdMessages` |
     *     | Helper | `getSupportTicketsIdMessages` |
     *     | Input | `GetSupportTicketsIdMessagesInput` |
     *     | Query | `GetSupportTicketsIdMessagesQuery` |
     *     | Response | `GetSupportTicketsIdMessagesResponse` |
     *     | Options | `getSupportTicketsIdMessagesQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetSupportTicketsIdMessages } from '@p4/api-sdk/react';
     *     import type { GetSupportTicketsIdMessagesQuery, GetSupportTicketsIdMessagesResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetSupportTicketsIdMessagesQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       createdFrom: '2026-01-31',
     *     };
     *
     *     export function useExample(id: string) {
     *       const result = useGetSupportTicketsIdMessages({ params: { path: { id }, query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetSupportTicketsIdMessagesResponse | undefined = result.data;
     *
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
     *     Nhóm sử dụng: **Storefront**. Đây là nhãn tài liệu; quyền và owner vẫn do API kiểm tra.
     *
     *     | Export | Tên |
     *     | --- | --- |
     *     | Hook | `usePostSupportTicketsIdMessages` |
     *     | Helper | `postSupportTicketsIdMessages` |
     *     | Input | `PostSupportTicketsIdMessagesInput` |
     *     | Response | `PostSupportTicketsIdMessagesResponse` |
     *     | Options | `postSupportTicketsIdMessagesMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePostSupportTicketsIdMessages } from '@p4/api-sdk/react';
     *     import type { PostSupportTicketsIdMessagesInput, PostSupportTicketsIdMessagesResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePostSupportTicketsIdMessages();
     *
     *       const submit = (input: PostSupportTicketsIdMessagesInput): Promise<PostSupportTicketsIdMessagesResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Query | `GetSupportTicketsMineQuery` |
     *     | Response | `GetSupportTicketsMineResponse` |
     *     | Options | `getSupportTicketsMineQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetSupportTicketsMine } from '@p4/api-sdk/react';
     *     import type { GetSupportTicketsMineQuery, GetSupportTicketsMineResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetSupportTicketsMineQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *       status: 'closed',
     *       category: 'order',
     *       assigneeId: '11111111-1111-4111-8111-111111111111',
     *       orderId: '11111111-1111-4111-8111-111111111111',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetSupportTicketsMine({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetSupportTicketsMineResponse | undefined = result.data;
     *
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
     *     | Query | `GetWishlistQuery` |
     *     | Response | `GetWishlistResponse` |
     *     | Options | `getWishlistQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetWishlist } from '@p4/api-sdk/react';
     *     import type { GetWishlistQuery, GetWishlistResponse } from '@p4/api-sdk/shared';
     *
     *     const query: GetWishlistQuery = {
     *       page: 1,
     *       pageSize: 10,
     *       sortBy: 'createdAt',
     *       sortOrder: 'asc',
     *       q: 'áo',
     *     };
     *
     *     export function useExample() {
     *       const result = useGetWishlist({ params: { query } });
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetWishlistResponse | undefined = result.data;
     *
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
     *     | Response | `PutWishlistItemsProductIdResponse` |
     *     | Options | `putWishlistItemsProductIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { usePutWishlistItemsProductId } from '@p4/api-sdk/react';
     *     import type { PutWishlistItemsProductIdInput, PutWishlistItemsProductIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = usePutWishlistItemsProductId();
     *
     *       const submit = (input: PutWishlistItemsProductIdInput): Promise<PutWishlistItemsProductIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `DeleteWishlistItemsProductIdResponse` |
     *     | Options | `deleteWishlistItemsProductIdMutationOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useDeleteWishlistItemsProductId } from '@p4/api-sdk/react';
     *     import type { DeleteWishlistItemsProductIdInput, DeleteWishlistItemsProductIdResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const mutation = useDeleteWishlistItemsProductId();
     *
     *       const submit = (input: DeleteWishlistItemsProductIdInput): Promise<DeleteWishlistItemsProductIdResponse> =>
     *         mutation.mutateAsync(input);
     *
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
     *     | Response | `GetHealthResponse` |
     *     | Options | `getHealthQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetHealth } from '@p4/api-sdk/react';
     *     import type { GetHealthResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetHealth();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetHealthResponse | undefined = result.data;
     *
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
     *     | Response | `GetHealthLiveResponse` |
     *     | Options | `getHealthLiveQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetHealthLive } from '@p4/api-sdk/react';
     *     import type { GetHealthLiveResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetHealthLive();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetHealthLiveResponse | undefined = result.data;
     *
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
     *     | Response | `GetHealthReadyResponse` |
     *     | Options | `getHealthReadyQueryOptions` |
     *
     *     Hooks import từ `@p4/api-sdk/react`; helper và các type Input/Query/Response từ `@p4/api-sdk/shared`. Hooks không tự gate permission; dùng capabilities và `enabled` khi cần.
     *
     *     ```tsx
     *     import { useGetHealthReady } from '@p4/api-sdk/react';
     *     import type { GetHealthReadyResponse } from '@p4/api-sdk/shared';
     *
     *     export function useExample() {
     *       const result = useGetHealthReady();
     *
     *       // data: dữ liệu; meta: phân trang (chỉ API danh sách).
     *       const response: GetHealthReadyResponse | undefined = result.data;
     *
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
      /** @description Hành động. */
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
      /** @description Điều kiện CASL giới hạn bản ghi được áp dụng. */
      conditions?: {
        [key: string]: components['schemas']['JsonValue'];
      };
      /** @description true là luật cấm (cannot). */
      inverted?: boolean;
      /** @description Tiêu đề. */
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
      /** @description Tỉnh/thành phố. */
      city: string;
      /** @description Họ tên người nhận. */
      fullName: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /** @description Bản ghi mặc định. */
      isDefault: boolean;
      /** @description Địa chỉ (số nhà, đường). */
      line1: string;
      /** @description Số điện thoại. */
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
      /** @description Access token của nhà cung cấp OAuth. */
      accessToken?: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      accessTokenExpiresAt?: string;
      /** @description ID tài khoản phía nhà cung cấp. */
      accountId: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /** @description Định danh bản ghi. */
      readonly id: string;
      /** @description ID token của nhà cung cấp OAuth. */
      idToken?: string;
      /** @description Mật khẩu. */
      password?: string;
      /** @description Nhà cung cấp đăng nhập (credential, google…). */
      providerId: string;
      /** @description Refresh token (chỉ route JWT cũ). */
      refreshToken?: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      refreshTokenExpiresAt?: string;
      /** @description Quyền OAuth đã cấp. */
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
      /** @description Địa chỉ IP của phiên. */
      ipAddress?: string;
      /** @description Token phiên Better Auth. */
      token: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      updatedAt: string;
      /** @description User-Agent của trình duyệt. */
      userAgent?: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
    };
    Auth_User: {
      /**
       * @description Trạng thái tài khoản.
       * @default active
       */
      readonly accountStatus: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /** @description Địa chỉ email. */
      email: string;
      /**
       * @description Email đã xác minh.
       * @default false
       */
      readonly emailVerified: boolean;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      readonly id: string;
      /** @description Ảnh đính kèm; null nếu không có. */
      image?: string;
      /** @description Tên hiển thị. */
      name: string;
      /**
       * @description Vai trò.
       * @default user
       */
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
      /** @description Định danh bản ghi. */
      readonly id: string;
      /** @description Đối tượng cần xác minh (email…). */
      identifier: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      updatedAt: string;
      /** @description Giá trị cần xác minh (Better Auth). */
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
      /** @description Các dòng chi tiết. */
      items: components['schemas']['OrderQuantityInput'][];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string;
      /** @description Lý do do người dùng nhập. */
      reason: string;
      /** @description Ghi chú xử lý của nhân viên; null khi chưa xử lý. */
      resolution: string | null;
      /**
       * @description Trạng thái (giá trị trong enum).
       * @enum {string}
       */
      status: 'approved' | 'rejected' | 'requested';
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    Cart: {
      /** @description Mã tiền tệ ISO 4217; hiện luôn là VND. */
      currency: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /** @description Các dòng chi tiết. */
      items: components['schemas']['CartItem'][];
      /** @description Tổng tiền hàng trước phí vận chuyển và giảm giá, số nguyên VND. */
      subtotal: number;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    CartItem: {
      /** @description Số lượng còn bán được = onHand − reserved. */
      available: number;
      /** @description Màu của biến thể; "default" khi sản phẩm không chia màu. */
      color: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /** @description ID sản phẩm (cột STRING, không bắt buộc UUID). */
      productId: string | null;
      /** @description Tên sản phẩm tại thời điểm tạo dòng (snapshot). */
      productName: string;
      /** @description Slug sản phẩm để dựng link. */
      productSlug: string | null;
      /** @description Số lượng. */
      quantity: number;
      /** @description Kích cỡ của biến thể (S, M, L…); "default" khi sản phẩm không chia size. */
      size: string;
      /** @description Mã SKU duy nhất của biến thể. */
      sku: string;
      /** @description URL ảnh đại diện; chuỗi rỗng nếu không có. */
      thumbnailUrl: string;
      /** @description Đơn giá tại thời điểm tạo dòng, số nguyên VND. */
      unitPrice: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      variantId: string;
      /** @description Cảnh báo của dòng (hết hàng, đổi giá…); rỗng nếu không có. */
      warnings: components['schemas']['CartWarning'][];
    };
    CartLineInput: {
      /** @description Số lượng. */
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
      /** @description Mô tả. */
      description: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /** @description Tên hiển thị. */
      name: string;
      /** @description Slug duy nhất dùng trong URL. */
      slug: string;
    };
    CategoryInput: {
      /** @description Mô tả. */
      description?: string;
      /** @description Tên hiển thị. */
      name: string;
      /** @description Slug duy nhất dùng trong URL. */
      slug: string;
    };
    CheckoutQuote: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      addressId: string | null;
      /** @description Mã tiền tệ ISO 4217; hiện luôn là VND. */
      currency: string;
      discount: components['schemas']['DiscountResult'];
      /** @description Số tiền được giảm, số nguyên VND. */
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
      /** @description Các dòng chi tiết. */
      items: components['schemas']['QuoteItemSnapshot'][];
      /** @description Phiên bản chính sách đã áp dụng. */
      policyVersion: number;
      /** @description Thời gian giữ hàng cho đơn chưa thanh toán (giây). */
      reservationTtlSeconds: number;
      /** @description Số ngày được yêu cầu trả/đổi sau khi giao. */
      returnWindowDays: number;
      shipping: components['schemas']['ShippingQuote'];
      /** @description Địa chỉ giao hàng tại thời điểm đặt (snapshot). */
      shippingAddress: components['schemas']['ShippingAddressInput'];
      /** @description Phí vận chuyển, số nguyên VND. */
      shippingFee: number;
      /**
       * @description Trạng thái (giá trị trong enum).
       * @enum {string}
       */
      status: 'active' | 'consumed' | 'expired';
      /** @description Tổng tiền hàng trước phí vận chuyển và giảm giá, số nguyên VND. */
      subtotal: number;
      /** @description Tổng phải trả = subtotal − discountAmount + shippingFee, số nguyên VND. */
      total: number;
    };
    CheckoutQuoteSnapshot: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      addressId: string | null;
      /** @description Mã tiền tệ ISO 4217; hiện luôn là VND. */
      currency: string;
      discount: components['schemas']['DiscountResult'];
      /** @description Số tiền được giảm, số nguyên VND. */
      discountAmount: number;
      /** @description Các dòng chi tiết. */
      items: components['schemas']['QuoteItemSnapshot'][];
      /** @description Phiên bản chính sách đã áp dụng. */
      policyVersion: number;
      /** @description Thời gian giữ hàng cho đơn chưa thanh toán (giây). */
      reservationTtlSeconds: number;
      /** @description Số ngày được yêu cầu trả/đổi sau khi giao. */
      returnWindowDays: number;
      shipping: components['schemas']['ShippingQuote'];
      /** @description Địa chỉ giao hàng tại thời điểm đặt (snapshot). */
      shippingAddress: components['schemas']['ShippingAddressInput'];
      /** @description Phí vận chuyển, số nguyên VND. */
      shippingFee: number;
      /** @description Tổng tiền hàng trước phí vận chuyển và giảm giá, số nguyên VND. */
      subtotal: number;
      /** @description Tổng phải trả = subtotal − discountAmount + shippingFee, số nguyên VND. */
      total: number;
    };
    CommerceSettings: {
      /** @description Thời hạn hiệu lực của báo giá checkout (giây). */
      quoteTtlSeconds: number;
      /** @description Thời gian giữ hàng cho đơn chưa thanh toán (giây). */
      reservationTtlSeconds: number;
      /** @description Số ngày được yêu cầu trả/đổi sau khi giao. */
      returnWindowDays: number;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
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
      /** @description Nội dung dạng danh sách block. */
      body: components['schemas']['ContentBlock'][];
      /** @description Đoạn tóm tắt. */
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
      /** @description Mô tả SEO. */
      seoDescription: string;
      /** @description Tiêu đề SEO; trống thì dùng tên. */
      seoTitle: string;
      /** @description Slug duy nhất dùng trong URL. */
      slug: string;
      /** @description Trạng thái (giá trị trong enum). */
      status: components['schemas']['ContentStatus'];
      /** @description ID danh mục/tag bài viết. */
      taxonomyIds: string[];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      thumbnailFileId: string | null;
      /** @description Tiêu đề. */
      title: string;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    /** @enum {string} */
    ContentKind: 'page' | 'post';
    /** @enum {string} */
    ContentStatus: 'archived' | 'draft' | 'published' | 'scheduled';
    Coupon: {
      /** @description Danh sách ID danh mục áp dụng; rỗng là mọi danh mục. */
      categoryIds?: string[];
      /** @description Mã giảm giá khách nhập, viết hoa. */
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
      /** @description Đang bật. */
      isActive: boolean;
      /** @description Mức giảm tối đa (VND); null nếu không giới hạn. */
      maxDiscount?: number | null;
      /** @description Giá trị đơn tối thiểu để áp dụng (VND). */
      minOrderAmount: number;
      /** @description Số lượt dùng tối đa mỗi khách; null nếu không giới hạn. */
      perUserLimit?: number | null;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      startsAt?: string | null;
      type: components['schemas']['CouponType'];
      /** @description Tổng số lượt dùng tối đa; null nếu không giới hạn. */
      usageLimit?: number | null;
      /** @description Số lượt đã dùng. */
      usedCount: number;
      /** @description Giá trị giảm: phần trăm khi type=percent, số tiền VND khi type=fixed. */
      value: number;
      /** @description Danh sách ID biến thể áp dụng; rỗng là mọi biến thể. */
      variantIds?: string[];
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version?: number;
    };
    /** @enum {string} */
    CouponType: 'fixed' | 'percent';
    DashboardStats: {
      /** @description Số sản phẩm dưới ngưỡng tồn thấp. */
      lowStockProducts: components['schemas']['Product'][];
      /** @description Số đơn hàng trong kỳ. */
      orderCount: number;
      /** @description Doanh thu trong kỳ (VND). */
      totalRevenue: number;
    };
    DiscountResult: {
      /** @description Phần giảm giá phân bổ cho từng dòng, cùng thứ tự với items (VND). */
      allocations: number[];
      /** @description Số tiền, số nguyên VND. */
      amount: number;
      /** @description Mã giảm giá đã áp dụng; null nếu giảm giá từ khuyến mãi. */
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
      /** @description Phiên bản quy tắc đã áp dụng. */
      ruleVersion: number | null;
    };
    ExchangeLine: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderItemId: string;
      /** @description Số lượng. */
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
      /** @description Các dòng chi tiết. */
      items: components['schemas']['ExchangeLine'][];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string;
      /** @description Số tiền hoàn ban đầu trước khi điều chỉnh (VND). */
      originalRefundAmount: number | null;
      /** @description Chênh lệch giá giữa hàng đổi và hàng gốc (VND); dương là khách trả thêm. */
      priceDifference: number | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      quoteId: string | null;
      /** @description Lý do do người dùng nhập. */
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
      /**
       * @description Cách xử lý chênh lệch giá khi đổi hàng.
       * @enum {string}
       */
      settlementPolicy: 'refund_and_repurchase';
      /** @description Trạng thái (giá trị trong enum). */
      status: components['schemas']['ExchangeStatus'];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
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
      /** @description Đơn vị vận chuyển. */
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
      /** @description Các dòng chi tiết. */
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
      /** @description Mã vận đơn của đơn vị vận chuyển. */
      trackingCode: string | null;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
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
      /** @description Số lượng còn bán được = onHand − reserved. */
      available: number;
      /** @description Mã vạch của biến thể; null nếu chưa có. */
      barcode: string | null;
      /** @description Màu của biến thể; "default" khi sản phẩm không chia màu. */
      color: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /** @description Danh sách ID ảnh, theo thứ tự hiển thị. */
      imageIds: string[];
      /** @description Danh sách ảnh theo thứ tự hiển thị. */
      images?: {
        /**
         * Format: uuid
         * @description Định danh UUID.
         */
        fileId: string;
        storageId: string;
        url: string;
      }[];
      /** @description Bản ghi mặc định. */
      isDefault: boolean;
      /** @description Tồn thực tế trong kho. */
      onHand: number;
      /** @description Giá bán, số nguyên VND. */
      price: number;
      /** @description ID sản phẩm (cột STRING, không bắt buộc UUID). */
      productId: string;
      /** @description Số lượng đang giữ cho đơn chưa hoàn tất. */
      reserved: number;
      /** @description Kích cỡ của biến thể (S, M, L…); "default" khi sản phẩm không chia size. */
      size: string;
      /** @description Mã SKU duy nhất của biến thể. */
      sku: string;
      /**
       * @description Trạng thái (giá trị trong enum).
       * @enum {string}
       */
      status: 'active' | 'inactive';
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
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
      /** @description Refresh token (chỉ route JWT cũ). */
      refreshToken: string;
      /** @description Access token JWT (route cũ). */
      token: string;
      user: components['schemas']['User'];
    };
    MerchandisingEntry: {
      /** @description Đang bật. */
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
      /** @description Khoá định danh. */
      key: string;
      payload: components['schemas']['MerchandisingPayload'];
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      startsAt: string | null;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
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
      /** @description Menu con. */
      children: components['schemas']['NavigationItem'][];
      /** @description Đường dẫn khi bấm. */
      href: string;
      /** @description Định danh bản ghi. */
      id: string;
      /** @description Nhãn hiển thị. */
      label: string;
    };
    Notification: {
      /** @description Nội dung thông báo. */
      body: string;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /** @description Đường dẫn khi bấm. */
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
      /** @description Tiêu đề. */
      title: string;
      /** @description Mã sự kiện, ví dụ order.placed. */
      type: string;
    };
    NotificationPreferences: {
      /** @description Nhận email khuyến mãi. */
      marketingEmail: boolean;
      /** @description Nhận email báo còn hàng. */
      stockEmail: boolean;
      /** @description Nhận email giao dịch (đơn hàng, thanh toán). */
      transactionalEmail: boolean;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    Order: {
      /** @description Mã giảm giá đã áp dụng; null nếu không có. */
      coupon?: components['schemas']['OrderCouponInfo'] | null;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /** @description Mã tiền tệ ISO 4217; hiện luôn là VND. */
      currency?: string;
      /** @description Số tiền được giảm, số nguyên VND. */
      discountAmount: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /** @description Các dòng chi tiết. */
      items: components['schemas']['OrderItem'][];
      /**
       * @description Trạng thái vòng đời tài khoản.
       * @enum {string}
       */
      lifecycleStatus?:
        | 'cancelled'
        | 'completed'
        | 'confirmed'
        | 'pending_confirmation'
        | 'processing';
      /** @description Thanh toán gần nhất của đơn; null nếu chưa có. */
      payment?: components['schemas']['Payment'] | null;
      /** @description Vận đơn gần nhất; null nếu chưa có. */
      shipment?: components['schemas']['Shipment'] | null;
      /** @description Địa chỉ giao hàng tại thời điểm đặt (snapshot). */
      shippingAddress?: components['schemas']['ShippingAddressInput'] | null;
      /** @description Phí vận chuyển, số nguyên VND. */
      shippingFee: number;
      /** @description Báo giá đã chốt lúc đặt hàng; null với đơn cũ. */
      snapshot?: components['schemas']['CheckoutQuoteSnapshot'] | null;
      /** @description Trạng thái (giá trị trong enum). */
      status: components['schemas']['OrderStatus'];
      /** @description Tổng tiền hàng trước phí vận chuyển và giảm giá, số nguyên VND. */
      subtotal: number;
      /** @description Tổng phải trả = subtotal − discountAmount + shippingFee, số nguyên VND. */
      total: number;
      /** @description Email của khách. */
      userEmail: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version?: number;
    };
    OrderCouponInfo: {
      /** @description Mã giảm giá đã áp dụng. */
      code: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      couponId: string;
      /** @description Số tiền được giảm, số nguyên VND. */
      discountAmount: number;
    };
    OrderItem: {
      /** @description Số lượng đã huỷ của dòng. */
      cancelledQuantity?: number;
      /** @description Màu của biến thể; "default" khi sản phẩm không chia màu. */
      color?: string;
      /** @description Số tiền được giảm, số nguyên VND. */
      discountAmount?: number;
      /** @description Số lượng đã giao cho đơn vị vận chuyển. */
      fulfilledQuantity?: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id?: string;
      /** @description Thành tiền của dòng = unitPrice × quantity, chưa trừ giảm giá (giảm giá tính ở cấp đơn), số nguyên VND. */
      lineTotal?: number;
      /** @description ID sản phẩm (cột STRING, không bắt buộc UUID). */
      productId: string;
      /** @description Tên sản phẩm tại thời điểm tạo dòng (snapshot). */
      productName: string;
      /** @description Số lượng. */
      quantity: number;
      /** @description Số lượng đã nhận trả. */
      returnedQuantity?: number;
      /** @description Kích cỡ của biến thể (S, M, L…); "default" khi sản phẩm không chia size. */
      size?: string;
      /** @description Mã SKU duy nhất của biến thể. */
      sku?: string;
      /** @description URL ảnh đại diện; chuỗi rỗng nếu không có. */
      thumbnailUrl?: string;
      /** @description Đơn giá tại thời điểm tạo dòng, số nguyên VND. */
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
      /** @description Số lượng. */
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
      /** @description Số tiền, số nguyên VND. */
      amount: number;
      /** @description URL trang thanh toán của nhà cung cấp; chuyển khách tới đây. */
      checkoutUrl?: string;
      /** @description Mã giao dịch phía nhà cung cấp. */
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
      /** @description Trạng thái (giá trị trong enum). */
      status: components['schemas']['PaymentStatus'];
    };
    PaymentAttempt: {
      /** @description Số tiền, số nguyên VND. */
      amount: number;
      /** @description URL trang thanh toán của nhà cung cấp; chuyển khách tới đây. */
      checkoutUrl: string | null;
      /** @description Mã tiền tệ ISO 4217; hiện luôn là VND. */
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
      /**
       * @description Kết quả đối soát với nhà cung cấp.
       * @enum {string}
       */
      reconciliation: 'duplicate_charge' | 'late_paid' | 'matched' | 'mismatch' | 'unreconciled';
      /** @description Trạng thái (giá trị trong enum). */
      status: components['schemas']['PaymentAttemptStatus'];
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    /** @enum {string} */
    PaymentAttemptStatus: 'cancelled' | 'expired' | 'failed' | 'paid' | 'pending' | 'processing';
    /** @enum {string} */
    PaymentProvider: 'cod' | 'mock' | 'stripe';
    /** @enum {string} */
    PaymentStatus: 'failed' | 'paid' | 'pending';
    Product: {
      /** @description Thương hiệu. */
      brand: string;
      /** @description Hướng dẫn bảo quản. */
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
      /** @description Mô tả. */
      description: string;
      /** @description Định danh bản ghi. */
      id: string;
      /** @description Gallery có thứ tự sortOrder, không lặp ảnh đại diện; mỗi ảnh gồm id, fileId, storageId và url. */
      images?: components['schemas']['ProductImage'][];
      /** @description Chất liệu. */
      material: string;
      /** @description Tên hiển thị. */
      name: string;
      /** @description Giá cơ sở của sản phẩm, số nguyên VND. Đồng bộ tồn kho cập nhật về giá thấp nhất của SKU active; filter giá và facets luôn dùng giá SKU, không dùng trực tiếp trường này. */
      price: number;
      /** @description Mô tả SEO. */
      seoDescription: string;
      /** @description Tiêu đề SEO; trống thì dùng tên. */
      seoTitle: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      sizeGuideId: string | null;
      /** @description Slug duy nhất dùng trong URL. */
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
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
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
      /** @description Thứ tự hiển thị, nhỏ đứng trước. */
      sortOrder: number;
      /** @description Khoá file trong storage (chuỗi, không phải UUID). */
      storageId: string;
      /** @description URL truy cập file. */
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
      /** @description Biến thể cần tạo mới. */
      create?: components['schemas']['VariantInput'][];
      /** @description ID biến thể cần xoá. */
      delete?: string[];
      /** @description Biến thể cần cập nhật. */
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
      /** @description Danh sách ID danh mục áp dụng; rỗng là mọi danh mục. */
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
      /** @description Đang bật. */
      isActive: boolean;
      /** @description Mức giảm tối đa (VND); null nếu không giới hạn. */
      maxDiscount: number | null;
      /** @description Giá trị đơn tối thiểu để áp dụng (VND). */
      minOrderAmount: number;
      /** @description Tên hiển thị. */
      name: string;
      /** @description Độ ưu tiên. */
      priority: number;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      startsAt: string | null;
      type: components['schemas']['CouponType'];
      /** @description Giá trị giảm: phần trăm khi type=percent, số tiền VND khi type=fixed. */
      value: number;
      /** @description Danh sách ID biến thể áp dụng; rỗng là mọi biến thể. */
      variantIds: string[];
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    QuoteItemSnapshot: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      categoryId: string | null;
      /** @description Màu của biến thể; "default" khi sản phẩm không chia màu. */
      color: string;
      /** @description Số tiền được giảm, số nguyên VND. */
      discountAmount: number;
      /** @description Thành tiền của dòng = unitPrice × quantity, chưa trừ giảm giá (giảm giá tính ở cấp đơn), số nguyên VND. */
      lineTotal: number;
      /** @description ID sản phẩm (cột STRING, không bắt buộc UUID). */
      productId: string;
      /** @description Tên sản phẩm tại thời điểm tạo dòng (snapshot). */
      productName: string;
      /** @description Số lượng. */
      quantity: number;
      /** @description Kích cỡ của biến thể (S, M, L…); "default" khi sản phẩm không chia size. */
      size: string;
      /** @description Mã SKU duy nhất của biến thể. */
      sku: string;
      /** @description URL ảnh đại diện; chuỗi rỗng nếu không có. */
      thumbnailUrl: string;
      /** @description Đơn giá tại thời điểm tạo dòng, số nguyên VND. */
      unitPrice: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      variantId: string;
    };
    Refund: {
      /** @description Số tiền, số nguyên VND. */
      amount: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      attemptId: string | null;
      /** @description Lần thử thanh toán, bắt đầu từ 1. */
      attemptNumber: number;
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /** @description Mã giao dịch phía nhà cung cấp. */
      externalId: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /** @description Mã tham chiếu do nhân viên nhập khi xác nhận thủ công. */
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
      /** @description Lý do do người dùng nhập. */
      reason?: string | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      returnId: string | null;
      /** @description Trạng thái (giá trị trong enum). */
      status: components['schemas']['RefundStatus'];
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    /** @enum {string} */
    RefundAttemptStatus: 'cancelled' | 'failed' | 'processing' | 'requested' | 'succeeded';
    /** @enum {string} */
    RefundStatus: 'completed' | 'failed' | 'pending';
    ReportExport: {
      /** @description URL tải file; hết hạn sau một thời gian. */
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
      /**
       * @description Trạng thái (giá trị trong enum).
       * @enum {string}
       */
      status: 'failed' | 'pending' | 'ready';
    };
    /** @enum {string} */
    ReportKind: 'inventory' | 'orders' | 'products' | 'sales';
    ReportQuery: {
      /** @description Trạng thái trước. */
      from: string;
      /** @description Múi giờ IANA, ví dụ Asia/Ho_Chi_Minh. */
      timezone: string;
      /** @description Trạng thái sau. */
      to: string;
    };
    ReturnInspection: {
      /** @description Số lượng nhận trả bị hỏng, không bán lại. */
      damagedQuantity: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderItemId: string;
      /** @description Số lượng nhận trả còn bán lại được. */
      saleableQuantity: number;
    };
    ReturnRequest: {
      /**
       * Format: date-time
       * @description Thời điểm ISO 8601 kèm múi giờ, ví dụ 2026-12-01T08:00:00.000Z.
       */
      createdAt: string;
      /** @description ID file bằng chứng (ảnh) khách gửi kèm. */
      evidenceIds: string[];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /** @description Kết quả kiểm tra hàng trả về. */
      inspection: components['schemas']['ReturnInspection'][] | null;
      /** @description Các dòng chi tiết. */
      items: components['schemas']['OrderQuantityInput'][];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      orderId: string;
      /** @description Lý do do người dùng nhập. */
      reason: string;
      /** @description Ghi chú xử lý của nhân viên; null khi chưa xử lý. */
      resolution: string | null;
      /** @description Trạng thái (giá trị trong enum). */
      status: components['schemas']['ReturnStatus'];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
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
      /** @description Nội dung đánh giá. */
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
      /** @description Danh sách ID ảnh, theo thứ tự hiển thị. */
      imageIds?: string[];
      /**
       * @description Trạng thái kiểm duyệt.
       * @enum {string}
       */
      moderationStatus?: 'hidden' | 'pending' | 'published';
      /** @description ID sản phẩm (cột STRING, không bắt buộc UUID). */
      productId: string;
      /** @description Số sao 1–5. */
      rating: number;
      /** @description Phản hồi của shop; null nếu chưa có. */
      reply?: string | null;
      /** @description Email của khách. */
      userEmail?: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      /** @description Người đánh giá đã mua sản phẩm. */
      verifiedPurchase?: boolean;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version?: number;
    };
    /** @enum {string} */
    Role: 'admin' | 'user';
    Shipment: {
      /** @description Đơn vị vận chuyển. */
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
      /** @description Trạng thái (giá trị trong enum). */
      status: components['schemas']['ShipmentStatus'];
      /** @description Mã vận đơn của đơn vị vận chuyển. */
      trackingCode?: string | null;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    /** @enum {string} */
    ShipmentStatus: 'cancelled' | 'delivered' | 'pending' | 'shipped';
    ShippingAddressInput: {
      /** @description Tỉnh/thành phố. */
      city: string;
      /** @description Họ tên người nhận. */
      fullName: string;
      /** @description Địa chỉ (số nhà, đường). */
      line1: string;
      /** @description Số điện thoại. */
      phone: string;
    };
    ShippingMethod: {
      /** @description Đang bật. */
      active: boolean;
      /** @description Tỉnh/thành áp dụng; rỗng là toàn quốc. */
      cities: string[];
      /** @description Cho phép thanh toán khi nhận hàng. */
      codEnabled: boolean;
      /** @description Số ngày giao dự kiến. */
      estimatedDays: number;
      /** @description Phí, số nguyên VND. */
      fee: number;
      /** @description Miễn phí vận chuyển khi tiền hàng từ mức này (VND); null nếu không áp dụng. */
      freeAbove: number | null;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /** @description Tên hiển thị. */
      name: string;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    ShippingQuote: {
      /** @description Cho phép thanh toán khi nhận hàng. */
      codEnabled: boolean;
      /** @description Mã tiền tệ ISO 4217; hiện luôn là VND. */
      currency: string;
      /** @description Số ngày giao dự kiến. */
      estimatedDays: number;
      /** @description Phí, số nguyên VND. */
      fee: number;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      methodId: string;
      /** @description Tên phương thức vận chuyển tại thời điểm báo giá. */
      methodName: string;
      /** @description Phiên bản cấu hình phương thức vận chuyển đã dùng để tính phí. */
      methodVersion: number;
    };
    ShopSettings: {
      /** @description Mã tiền tệ ISO 4217; hiện luôn là VND. */
      currency: string;
      /** @description Ngôn ngữ mặc định. */
      defaultLocale: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      logoFileId: string | null;
      /** @description URL logo. */
      logoUrl: string;
      /** @description Tên hiển thị. */
      name: string;
      /** @description Email hỗ trợ hiển thị cho khách. */
      supportEmail: string;
      /** @description Số điện thoại hỗ trợ. */
      supportPhone: string;
      /** @description Múi giờ IANA, ví dụ Asia/Ho_Chi_Minh. */
      timezone: string;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    SizeGuide: {
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      measurements: components['schemas']['JsonValue'];
      /** @description Tên hiển thị. */
      name: string;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    SupportMessage: {
      /** @description ID file đính kèm. */
      attachmentIds: string[];
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      authorId: string;
      /** @description Nội dung tin nhắn. */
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
      /** @description Ghi chú nội bộ, khách không thấy. */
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
      /** @description Nhóm. */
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
      /** @description Trạng thái (giá trị trong enum). */
      status: components['schemas']['SupportTicketStatus'];
      /** @description Tiêu đề. */
      subject: string;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      userId: string;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version: number;
    };
    /** @enum {string} */
    SupportTicketStatus: 'closed' | 'in_progress' | 'open' | 'resolved';
    UpdatePasswordInput: {
      /** @description Mật khẩu hiện tại. */
      currentPassword?: string;
      /** @description Mật khẩu mới. */
      newPassword: string;
    };
    UpdateProfileInput: {
      /** @description storageId của ảnh đại diện đã upload. */
      avatarStorageId?: string;
      /** @description Tên hiển thị. */
      displayName?: string;
      /** @description Số điện thoại. */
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
      /** @description Dung lượng tối đa được upload (byte). */
      maxBytes: number;
      /** @description File riêng tư, chỉ tải qua URL có ký. */
      private: boolean;
      /**
       * @description Mục đích upload, quyết định loại và giới hạn file.
       * @enum {string}
       */
      purpose: 'avatar' | 'blog' | 'product' | 'return' | 'review' | 'support';
      /** @description ID tài nguyên liên quan. */
      resourceId: string | null;
      /**
       * @description Trạng thái (giá trị trong enum).
       * @enum {string}
       */
      status: 'completed' | 'pending' | 'rejected';
    };
    User: {
      /**
       * @description Trạng thái tài khoản.
       * @enum {string}
       */
      accountStatus?: 'active' | 'blocked' | 'closed';
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      avatarId?: string | null;
      /** @description URL ảnh đại diện; null nếu chưa có. */
      avatarUrl?: string;
      /** @description Tên hiển thị. */
      displayName?: string | null;
      /** @description Địa chỉ email. */
      email: string;
      /** @description Email đã xác minh. */
      emailVerified?: boolean;
      /** @description Tài khoản đã đặt mật khẩu (false với tài khoản chỉ đăng nhập Google). */
      hasPassword?: boolean;
      /**
       * Format: uuid
       * @description Định danh UUID.
       */
      id: string;
      /** @description Ngôn ngữ (vi hoặc en). */
      locale?: string;
      /** @description Số điện thoại. */
      phone?: string | null;
      /** @description Vai trò. */
      role: components['schemas']['Role'];
      /**
       * @description Vai trò nhân viên; null với khách.
       * @enum {string|null}
       */
      staffRole?:
        | 'administrator'
        | 'catalog'
        | 'content'
        | 'fulfillment'
        | 'owner'
        | 'support'
        | null;
      /** @description Múi giờ IANA, ví dụ Asia/Ho_Chi_Minh. */
      timezone?: string;
      /** @description Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè. */
      version?: number;
    };
    VariantInput: {
      /** @description Mã vạch của biến thể; null nếu chưa có. */
      barcode?: string | null;
      /** @description Màu của biến thể; "default" khi sản phẩm không chia màu. */
      color: string;
      /** @description Danh sách ID ảnh, theo thứ tự hiển thị. */
      imageIds?: string[];
      /** @description Danh sách storageId của ảnh đã upload, theo thứ tự hiển thị. */
      imageStorageIds?: string[];
      /** @description Bản ghi mặc định. */
      isDefault?: boolean;
      /** @description Giá bán, số nguyên VND. */
      price: number;
      /** @description Kích cỡ của biến thể (S, M, L…); "default" khi sản phẩm không chia size. */
      size: string;
      /** @description Mã SKU duy nhất của biến thể. */
      sku: string;
      /**
       * @description Trạng thái (giá trị trong enum).
       * @enum {string}
       */
      status?: 'active' | 'inactive';
      /** @description Tồn kho khả dụng. */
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
        /** @description Lọc theo tỉnh/thành phố. */
        city?: string;
        /** @description Chỉ lấy địa chỉ mặc định (true) hoặc không mặc định (false). */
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
        /** @description ID của bản ghi `addresses`. */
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
        /** @description ID của bản ghi `addresses`. */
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
        /** @description ID của bản ghi `addresses`. */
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
        /** @description Lọc theo hành động audit (create, update, delete, login…). */
        action?: string;
        /** @description Lọc theo ID người thực hiện. */
        actorId?: string;
        /** @description Tạo từ ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdFrom?: string;
        /** @description Tạo đến ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdTo?: string;
        /** @description success hoặc failure. */
        outcome?: 'failure' | 'success';
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description ID request (header x-request-id) để truy vết. */
        requestId?: string;
        /** @description Lọc theo ID tài nguyên. */
        resourceId?: string;
        /** @description Lọc theo loại tài nguyên (product, order, user…). */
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
        /** @description ID của bản ghi `audit-logs`. */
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
        /** @description Lọc theo trạng thái bật/tắt (true/false). */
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
          endsAt?: string;
          href: string;
          key: string;
          /** @enum {string} */
          placement: 'home' | 'shop';
          startsAt?: string;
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
        /** @description ID của bản ghi `banners`. */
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
        /** @description ID của bản ghi `banners`. */
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          active: boolean;
          endsAt?: string;
          expectedVersion: number;
          href: string;
          key: string;
          /** @enum {string} */
          placement: 'home' | 'shop';
          startsAt?: string;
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
        /** @description Lọc theo trạng thái bật/tắt (true/false). */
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
          endsAt?: string;
          key: string;
          productIds: string[];
          startsAt?: string;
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
        /** @description ID của bản ghi `collections`. */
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
        /** @description ID của bản ghi `collections`. */
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          active: boolean;
          endsAt?: string;
          expectedVersion: number;
          key: string;
          productIds: string[];
          startsAt?: string;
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
        /** @description ID của bản ghi `coupons`. */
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
        /** @description ID của bản ghi `coupons`. */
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
        /** @description ID của bản ghi `customers`. */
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
        /** @description Lọc theo ID đơn hàng. */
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
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
    requestBody: {
      content: {
        'application/json': {
          /** @enum {string} */
          format: 'csv' | 'xlsx';
          /** @description Bộ lọc theo allowlist của từng resource; field lạ bị từ chối. */
          query?: {
            [key: string]: string | number | boolean | null;
          };
          /** @enum {string} */
          resource:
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
        /** @description Loại dữ liệu import: categories, products, variants hoặc inventory. */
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
        /** @description Loại dữ liệu import: categories, products, variants hoặc inventory. */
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
        /** @description ID sản phẩm. */
        productId?: string;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'sku' | 'price' | 'onHand' | 'reserved' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description Tạo từ ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdFrom?: string;
        /** @description Tạo đến ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdTo?: string;
        /** @description Loại biến động tồn kho. */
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
        /** @description ID biến thể (SKU). */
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
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description ID của bản ghi `jobs`. */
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
        /** @description ID của bản ghi `jobs`. */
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
        /** @description Vị trí menu, ví dụ header hoặc footer. */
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
        /** @description Vị trí menu, ví dụ header hoặc footer. */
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
        /** @description Ngôn ngữ của template. */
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
        /** @description Lọc theo loại (mã sự kiện như order.placed, hoặc giá trị trong enum). */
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
        /** @description Lọc theo trạng thái (giá trị trong enum). */
        status?: 'archived' | 'draft' | 'published' | 'scheduled';
        /** @description Lọc theo ID taxonomy (danh mục bài viết/tag). */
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
          thumbnailFileId?: string | null;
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
        /** @description ID của bản ghi `pages`. */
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
        /** @description ID của bản ghi `pages`. */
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
          thumbnailFileId?: string | null;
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
        /** @description ID của bản ghi `pages`. */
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
        /** @description ID của bản ghi `pages`. */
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
        /** @description ID của bản ghi `pages`. */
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
        /** @description ID của bản ghi `payments`. */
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
        /** @description ID của bản ghi `payments`. */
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
        /** @description ID của bản ghi `post-categories`. */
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
        /** @description ID của bản ghi `post-tags`. */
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
        /** @description Lọc theo trạng thái (giá trị trong enum). */
        status?: 'archived' | 'draft' | 'published' | 'scheduled';
        /** @description Lọc theo ID taxonomy (danh mục bài viết/tag). */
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
          thumbnailFileId?: string | null;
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
        /** @description ID của bản ghi `posts`. */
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
        /** @description ID của bản ghi `posts`. */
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
          thumbnailFileId?: string | null;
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
        /** @description ID của bản ghi `posts`. */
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
        /** @description ID của bản ghi `posts`. */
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
        /** @description ID của bản ghi `posts`. */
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
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description ID của bản ghi `products`. */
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
        /** @description ID của bản ghi `products`. */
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
        /** @description Lọc theo trạng thái bật/tắt (true/false). */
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
          categoryIds?: string[];
          endsAt?: string | null;
          isActive?: boolean;
          maxDiscount?: number | null;
          minOrderAmount?: number;
          name: string;
          priority?: number;
          startsAt?: string | null;
          /** @enum {string} */
          type: 'fixed' | 'percent';
          value: number;
          variantIds?: string[];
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
        /** @description ID của bản ghi `promotions`. */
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
        /** @description ID của bản ghi `promotions`. */
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          categoryIds?: string[];
          endsAt?: string | null;
          expectedVersion: number;
          isActive?: boolean;
          maxDiscount?: number | null;
          minOrderAmount?: number;
          name: string;
          priority?: number;
          startsAt?: string | null;
          /** @enum {string} */
          type: 'fixed' | 'percent';
          value: number;
          variantIds?: string[];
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
        /** @description ID của bản ghi `refunds`. */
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
        /** @description ID của bản ghi `refunds`. */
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
        /** @description ID của bản ghi `refunds`. */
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
        /** @description ID của bản ghi `report-exports`. */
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
        /** @description ID của bản ghi `report-exports`. */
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
        /** @description Lọc theo ID đơn hàng. */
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
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description ID sản phẩm. */
        productId?: string;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Lọc theo số sao (1–5). */
        rating?: number;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'rating' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
          logoFileId?: string | null;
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
          freeAbove: number | null;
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
        /** @description ID của bản ghi `shipping-methods`. */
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
        /** @description ID của bản ghi `shipping-methods`. */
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
          freeAbove: number | null;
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
        /** @description ID của bản ghi `size-guides`. */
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
        /** @description ID của bản ghi `size-guides`. */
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
        /** @description ID của bản ghi `staff`. */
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
        /** @description ID của bản ghi `staff`. */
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
        /** @description Lọc theo ID nhân viên được giao. */
        assigneeId?: string;
        /** @description Lọc theo nhóm yêu cầu hỗ trợ. */
        category?: 'order' | 'other' | 'payment' | 'product' | 'return';
        /** @description Lọc theo ID đơn hàng. */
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
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description ID của bản ghi `tickets`. */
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
        /** @description ID sản phẩm. */
        productId?: string;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'sku' | 'price' | 'onHand' | 'reserved' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description Tên provider OAuth, ví dụ google. */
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
        /** @description Tên provider OAuth, ví dụ google. */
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
        /** @description ID của bản ghi `cancellation-requests`. */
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
        /** @description ID của bản ghi `cancellation-requests`. */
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
        /** @description ID của bản ghi `cancellation-requests`. */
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
        /** @description ID của bản ghi `items`. */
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
        /** @description ID của bản ghi `items`. */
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
    requestBody: {
      content: {
        'application/json': {
          items: components['schemas']['CartLineInput'][];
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
        /** @description ID của bản ghi `categories`. */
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
        /** @description ID của bản ghi `categories`. */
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
        /** @description ID của bản ghi `categories`. */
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
        /** @description ID của bản ghi `quotes`. */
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
        /** @description Slug trong URL. */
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
        /** @description Lọc theo trạng thái bật/tắt (true/false). */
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
        /** @description Lọc theo loại (mã sự kiện như order.placed, hoặc giá trị trong enum). */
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
          categoryIds?: string[];
          code: string;
          endsAt?: string | null;
          expectedVersion?: number;
          isActive?: boolean;
          maxDiscount?: number | null;
          minOrderAmount?: number;
          perUserLimit?: number | null;
          startsAt?: string | null;
          type: string;
          usageLimit?: number | null;
          value: number;
          variantIds?: string[];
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
        /** @description ID của bản ghi `coupons`. */
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          categoryIds?: string[];
          code: string;
          endsAt?: string | null;
          expectedVersion?: number;
          isActive?: boolean;
          maxDiscount?: number | null;
          minOrderAmount?: number;
          perUserLimit?: number | null;
          startsAt?: string | null;
          /** @enum {string} */
          type: 'fixed' | 'percent';
          usageLimit?: number | null;
          value: number;
          variantIds?: string[];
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
        /** @description ID của bản ghi `coupons`. */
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
        /** @description ID của bản ghi `exchanges`. */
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
        /** @description ID của bản ghi `exchanges`. */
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
        /** @description ID của bản ghi `exchanges`. */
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
        /** @description ID của bản ghi `exchanges`. */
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
        /** @description Lọc theo ID đơn hàng. */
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
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description ID của bản ghi `files`. */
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
        /** @description ID của bản ghi `files`. */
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
        /** @description Tên file sẽ upload. */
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
        /** @description Danh sách tên file, phân tách bằng dấu phẩy. */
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
        /** @description ID của bản ghi `uploads`. */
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
        /** @description ID của bản ghi `uploads`. */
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
          phone?: string | null;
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
        /** @description ID của bản ghi `sessions`. */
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
        /** @description Vị trí menu, ví dụ header hoặc footer. */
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
        /** @description Tạo từ ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdFrom?: string;
        /** @description Tạo đến ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdTo?: string;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description all, read hoặc unread. */
        readStatus?: 'all' | 'read' | 'unread';
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'createdAt' | 'title' | 'type';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        /** @description Lọc theo loại (mã sự kiện như order.placed, hoặc giá trị trong enum). */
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
        /** @description ID của bản ghi `notifications`. */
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
        /** @description ID của bản ghi `order-items`. */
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
        /** @description Tạo từ ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdFrom?: string;
        /** @description Tạo đến ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdTo?: string;
        /** @description Tổng tiền tối đa (VND). */
        maxTotal?: number;
        /** @description Tổng tiền tối thiểu (VND). */
        minTotal?: number;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Lọc theo trạng thái thanh toán. */
        paymentStatus?: 'failed' | 'paid' | 'pending';
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Lọc theo trạng thái giao hàng. */
        shipmentStatus?: 'cancelled' | 'delivered' | 'pending' | 'shipped';
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'id' | 'userEmail' | 'status' | 'total' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description ID của bản ghi `orders`. */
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
        /** @description ID của bản ghi `orders`. */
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
        /** @description ID của bản ghi `orders`. */
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          expectedVersion: number;
          items: components['schemas']['OrderQuantityInput'][];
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
        /** @description ID của bản ghi `orders`. */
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
        /** @description ID của bản ghi `orders`. */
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
        /** @description ID của bản ghi `orders`. */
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
        /** @description ID của bản ghi `orders`. */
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
        /** @description ID của bản ghi `orders`. */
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
        /** @description ID của bản ghi `orders`. */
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
        /** @description ID của bản ghi `orders`. */
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          evidenceIds?: string[];
          expectedVersion: number;
          items: components['schemas']['OrderQuantityInput'][];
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
        /** @description ID của bản ghi `orders`. */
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
        /** @description ID của bản ghi `orders`. */
        id: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          carrier: string;
          expectedVersion: number;
          items: components['schemas']['OrderQuantityInput'][];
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
        /** @description ID của bản ghi `orders`. */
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
        /** @description Tạo từ ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdFrom?: string;
        /** @description Tạo đến ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdTo?: string;
        /** @description Tổng tiền tối đa (VND). */
        maxTotal?: number;
        /** @description Tổng tiền tối thiểu (VND). */
        minTotal?: number;
        /** @description Trang bắt đầu từ 1; mặc định 1. */
        page?: number;
        /** @description Số phần tử mỗi trang; mặc định 10, tối đa 100. */
        pageSize?: number;
        /** @description Lọc theo trạng thái thanh toán. */
        paymentStatus?: 'failed' | 'paid' | 'pending';
        /** @description Chuỗi tìm kiếm; phạm vi tìm theo từng resource. */
        q?: string;
        /** @description Lọc theo trạng thái giao hàng. */
        shipmentStatus?: 'cancelled' | 'delivered' | 'pending' | 'shipped';
        /** @description Trường sắp xếp trong enum cho phép; mặc định theo schema. */
        sortBy?: 'id' | 'userEmail' | 'status' | 'total' | 'createdAt';
        /** @description Chiều sắp xếp: asc tăng dần, desc giảm dần; mặc định theo schema. */
        sortOrder?: 'asc' | 'desc';
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description Slug trong URL. */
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
        /** @description ID của bản ghi `payments`. */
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
        /** @description Chữ ký webhook do Stripe gửi; API dùng để xác thực payload. */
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
        /** @description Lọc theo ID taxonomy (danh mục bài viết/tag). */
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
        /** @description Slug trong URL. */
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
        /** @description ID của bản ghi `processes`. */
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
        /** @description ID của bản ghi `processes`. */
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
        /** @description ID của bản ghi `processes`. */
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
        /** @description ID của bản ghi `processes`. */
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
        /** @description ID của bản ghi `processes`. */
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
          categoryId?: string | null;
          description?: string;
          expectedVersion?: number;
          imageStorageIds?: string[];
          material?: string;
          name: string;
          price: number;
          seoDescription?: string;
          seoTitle?: string;
          sizeGuideId?: string | null;
          slug?: string;
          stock?: number;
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
        /** @description ID của bản ghi `products`. */
        id: string;
      };
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          brand?: string;
          careInstructions?: string;
          categoryId?: string | null;
          description?: string;
          expectedVersion?: number;
          /** @description Complete ordered gallery excluding the thumbnail. Omission preserves it; an empty list detaches all images. Existing product files need no upload ticket; new files require an owned completed product upload. */
          imageStorageIds?: string[];
          material?: string;
          name?: string;
          price?: number;
          seoDescription?: string;
          seoTitle?: string;
          sizeGuideId?: string | null;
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
        /** @description ID của bản ghi `products`. */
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
        /** @description ID của bản ghi `products`. */
        id: string;
      };
      cookie?: never;
    };
    requestBody?: {
      content: {
        'application/json': {
          brand?: string;
          careInstructions?: string;
          categoryId?: string | null;
          description?: string;
          expectedVersion?: number;
          /** @description Complete ordered gallery excluding the thumbnail. Omission preserves it; an empty list detaches all images. Existing product files need no upload ticket; new files require an owned completed product upload. */
          imageStorageIds?: string[];
          material?: string;
          name?: string;
          price?: number;
          seoDescription?: string;
          seoTitle?: string;
          sizeGuideId?: string | null;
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
        /** @description ID của bản ghi `products`. */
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
        /** @description ID của bản ghi `products`. */
        id: string;
        /** @description ID ảnh sản phẩm. */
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
        /** @description ID của bản ghi `products`. */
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
        /** @description ID của bản ghi `products`. */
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
        /** @description ID của bản ghi `products`. */
        id: string;
        /** @description ID đánh giá. */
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
        /** @description ID của bản ghi `products`. */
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
        /** @description ID của bản ghi `products`. */
        id: string;
        /** @description ID biến thể (SKU). */
        variantId: string;
      };
      cookie?: never;
    };
    requestBody: {
      content: {
        'application/json': {
          barcode?: string | null;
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
        /** @description ID của bản ghi `products`. */
        id: string;
        /** @description ID biến thể (SKU). */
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
        /** @description Tạo từ ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdFrom?: string;
        /** @description Tạo đến ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdTo?: string;
        /** @description Số tiền tối đa (VND). */
        maxAmount?: number;
        /** @description Số tiền tối thiểu (VND). */
        minAmount?: number;
        /** @description Lọc theo ID đơn hàng. */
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
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description ID của bản ghi `refunds`. */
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
        /** @description ID của bản ghi `returns`. */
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
        /** @description ID của bản ghi `returns`. */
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
        /** @description ID của bản ghi `returns`. */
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
        /** @description ID của bản ghi `returns`. */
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
        /** @description ID của bản ghi `returns`. */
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
        /** @description ID của bản ghi `returns`. */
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
        /** @description ID của bản ghi `returns`. */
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
        /** @description Lọc theo ID đơn hàng. */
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
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description ID của bản ghi `reviews`. */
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
        /** @description ID của bản ghi `reviews`. */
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
        /** @description ID của bản ghi `reviews`. */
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
        /** @description ID của bản ghi `reviews`. */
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
        /** @description ID của bản ghi `shipments`. */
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
        /** @description ID của bản ghi `shipments`. */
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
        /** @description ID của bản ghi `shipments`. */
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
        /** @description ID của bản ghi `shipments`. */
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
        /** @description ID của bản ghi `shipments`. */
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
        /** @description ID của bản ghi `shipments`. */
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
        /** @description ID của bản ghi `shipments`. */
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
        /** @description ID của bản ghi `shipments`. */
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
        /** @description ID của bản ghi `shipments`. */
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
        /** @description ID của bản ghi `shipments`. */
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
          items: components['schemas']['CartLineInput'][];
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
        /** @description ID của bản ghi `stock-alert-subscriptions`. */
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
        /** @description ID của bản ghi `tickets`. */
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
        /** @description ID của bản ghi `tickets`. */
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
        /** @description Tạo từ ngày (YYYY-MM-DD hoặc ISO UTC), tính cả ngày này. */
        createdFrom?: string;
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
        /** @description ID của bản ghi `tickets`. */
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
        /** @description ID của bản ghi `tickets`. */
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
        /** @description Lọc theo ID nhân viên được giao. */
        assigneeId?: string;
        /** @description Lọc theo nhóm yêu cầu hỗ trợ. */
        category?: 'order' | 'other' | 'payment' | 'product' | 'return';
        /** @description Lọc theo ID đơn hàng. */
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
        /** @description Lọc theo trạng thái (giá trị trong enum). */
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
        /** @description ID sản phẩm. */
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
        /** @description ID sản phẩm. */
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
