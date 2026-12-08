/**
 * Nội dung viết tay cho Scalar: mô tả chung, tag, summary từng operation và phần schema
 * mà generate.mjs không suy ra được từ code (mảng lồng được parse thủ công, handler dùng chung).
 *
 * OPERATIONS: 'METHOD /path': [summary, ghi chú nghiệp vụ tuỳ chọn]
 * OVERRIDES:  'METHOD /path': { fields, omit, requestBody, response, responseFields, list, parameters, parameterDescriptions, responseExample }
 *   - fields: thêm/ghi đè field trong body, { name: { schema, required } }
 *   - omit: bỏ field mà handler dùng chung đọc nhưng không áp dụng cho route này
 *   - { ref: 'Name' } trỏ tới schema trong contract dùng chung
 */

export const API_DESCRIPTION = `API cho shop quần áo: Admin và Storefront.

## Platform và hooks SDK
Sidebar chia theo Storefront, Admin, Shared, Integration và Operations, bên trong là resource.
Đây là nhóm sử dụng API, không thay thế permission/ownership và không phải tenant isolation.
Mỗi operation có bảng hook/helper/input/options và ví dụ React Query, sinh từ cùng quy tắc đặt tên SDK.
Hooks import từ \`@p4/api-sdk/react\`; helper/input từ \`@p4/api-sdk/shared\`.
Hooks không tự kiểm tra quyền trước request: backend quyết định quyền; UI có thể dùng
\`useCapabilities\` và \`enabled\`. Token/cookie gửi qua SDK provider.

## Upload ảnh
Ảnh upload riêng tới storage bằng ticket do API cấp, sau đó API verify trước khi gắn vào resource.
Một ảnh: \`POST /api/files/uploads\` → POST file tới \`uploadUrl\` →
\`POST /api/files/uploads/{id}/complete\`. Giữ \`publicId\` từ ticket, đây là storage ID;
\`fileId\`, ticket ID và URL ảnh là các giá trị khác nhau.
Nhiều ảnh: \`POST /api/files/uploads/batch\` với \`purpose\`, \`names\` (1–20 file), \`resourceId?\`;
POST từng file tới URL tương ứng, rồi \`POST /api/files/uploads/batch/complete\` với \`ticketIds\`
và \`Idempotency-Key\`. API trả 202/process, worker verify từng ảnh; theo dõi
\`GET /api/processes/{id}\` và \`GET /api/processes/{id}/items\`.
Chỉ gắn ảnh completed. Product nhận \`thumbnailStorageId\`/\`imageStorageIds\` từ publicId khi tạo hoặc cập nhật (PATCH/PUT; gallery đầy đủ theo thứ tự, bỏ ảnh không có trong danh sách);
thumbnailStorageId nhận upload product của actor hoặc file đã gắn với sản phẩm; null để xóa thumbnail. File thumbnail không lặp trong gallery.
Response có thumbnailUrl (fallback ảnh gallery đầu tiên khi thiếu thumbnail), thumbnail { fileId, url, storageId } hoặc null và images[] có storageId.
thêm gallery dùng \`POST /api/products/{id}/images\` với storageId, xóa dùng endpoint ảnh riêng. Profile/account dùng avatarStorageId.
\`product\` cần quyền \`write:Catalog\`; \`blog\` cần \`write:Content\`; purpose support/return là private.
Hooks API không tự gửi file tới storage hoặc tự thực thi toàn workflow batch.

## Xác thực
Web dùng phiên cookie Better Auth (HttpOnly) qua \`@p4/api-sdk/auth\`. Không lưu token vào localStorage, không tự viết refresh.

\`\`\`ts
import { createP4AuthClient } from '@p4/api-sdk/auth';

const auth = createP4AuthClient('/api');
await auth.signIn.email({ email, password });
const session = await auth.getSession();
await auth.signOut();
\`\`\`

\`/api/auth/login\`, \`/api/auth/refresh\`, \`/api/auth/logout\` là luồng legacy cho client ngoài trình duyệt.
Mỗi operation ghi quyền cần có; quyền của user hiện tại lấy từ \`GET /api/me/capabilities\` (\`useCapabilities\`).

## Bắt đầu nhanh cho FE
1. Thêm \`"@p4/api-sdk": "workspace:*"\` vào dependencies. Web P4 đã bọc sẵn \`ApiQueryProvider\` (gồm \`QueryClientProvider\` + \`ApiSdkProvider\`).
2. Mỗi endpoint bên dưới ghi **Resource hook**: dùng hook đó trước; hook sinh tự động (\`useGetProducts\`…) chỉ là fallback mức thấp.
3. Type request/response lấy từ \`@p4/api-sdk/shared\`, không tự khai báo lại.

\`\`\`tsx
import { keepPreviousData, useStorefrontProducts } from '@p4/api-sdk/react';
import { getErrorMessage, type StorefrontProductListQuery } from '@p4/api-sdk/shared';

const query: StorefrontProductListQuery = { categoryId: [categoryId], page: 1, pageSize: 20 };
const products = useStorefrontProducts(query, { placeholderData: keepPreviousData });

products.data?.data;            // Product[]
products.data?.meta.totalPages; // phân trang server
getErrorMessage(products.error, 'Không tải được sản phẩm');
\`\`\`

Lỗi validate (400) có \`extensions\` map field → danh sách thông báo, ví dụ \`{ "minPrice": ["Giá không hợp lệ"] }\`.
SDK ném \`ApiSdkError\`; form đọc \`getFieldError(error, 'minPrice')\`.
Tham số lặp (\`categoryId\`, \`size\`, \`color\`) truyền mảng; SDK tự gửi \`?size=M&size=L\`.

## Quy ước chung
- Response thành công có dạng \`{ data, message? }\`, danh sách có thêm \`meta\` phân trang.
- Số tiền là số nguyên VND, không nhân/chia 100.
- \`X-Request-Id\` có trong mọi response, dùng khi báo lỗi.
- \`expectedVersion\` bảo vệ cập nhật đồng thời; sai version trả 409.
- \`Idempotency-Key\` bắt buộc ở các giao dịch và job được ghi chú. Retry cùng payload dùng lại key cũ;
  cùng key khác payload trả 409.

## Import, export và upload nhiều file
Các thao tác này trả 202 kèm process. Theo dõi trạng thái, version và tiến độ qua \`GET /api/processes/{id}\`
hoặc Socket.IO. Import luôn kiểm tra trước, trả lỗi từng dòng, rồi chờ \`POST /api/processes/{id}/confirm\`
mới ghi dữ liệu. Giới hạn: import 5.000 dòng, export 10.000 dòng; file hết hạn sau 24 giờ.

## Realtime
Socket.IO cùng origin với API. Handshake gửi \`auth: { token, offset }\`. Server phát event tên \`event\` gồm
\`id\`, \`createdAt\` và \`payload\` có \`type\` là \`process.updated\`, \`notification.created\` hoặc
\`notification.read\`. Khi reconnect, gửi \`offset\` cuối để nhận lại event bị lỡ của chính user đó.
FE gộp process theo \`version\` và notification theo \`id\`. Client dùng sẵn trong \`@p4/realtime\`, \`@p4/processes\`.

## Đổi hàng
\`settlementPolicy=refund_and_repurchase\`: hoàn tiền đơn gốc và thanh toán đơn thay thế là hai giao dịch
độc lập; \`priceDifference\` chỉ là chênh lệch ròng để hiển thị.

## Lưu ý vận hành
API và worker phải dùng chung \`PROCESS_STORAGE_DIR\`. Stripe, Cloudinary và mail cần cấu hình provider;
mock chỉ dùng ngoài production. Báo cáo ledger không tự suy diễn các bản ghi cũ thiếu bằng chứng thu/hoàn.`;

export const TAG_DESCRIPTIONS = {
  accounts: 'Đăng ký, xác minh email, đặt lại mật khẩu, hồ sơ, tuỳ chọn và phiên đăng nhập.',
  addresses: 'Sổ địa chỉ giao hàng của người dùng.',
  audit: 'Nhật ký thao tác quản trị.',
  auth: 'Đăng nhập, refresh token, đăng xuất và thông tin người dùng hiện tại.',
  cart: 'Giỏ hàng lưu phía server theo từng SKU.',
  catalog: 'Xuất bản sản phẩm, biến thể SKU và bảng size.',
  categories: 'Danh mục sản phẩm.',
  checkout: 'Báo giá checkout: server tính giá, giảm giá và phí ship rồi lưu snapshot.',
  content: 'Blog, trang CMS, chính sách, revision và lịch xuất bản.',
  coupons: 'Mã giảm giá.',
  dashboard: 'Số liệu tổng quan cho Admin.',
  discovery: 'Tìm kiếm, gợi ý và bộ lọc sản phẩm.',
  exchanges: 'Đổi hàng, gắn với yêu cầu trả hàng và đơn thay thế.',
  files: 'Upload ticket theo owner/purpose, tải file và xoá file.',
  fulfillment: 'Nhiều kiện hàng cho một đơn, trạng thái vận chuyển và tracking.',
  inventory: 'Tồn kho theo SKU qua ledger: nhập kho, điều chỉnh, đối soát.',
  jobs: 'Theo dõi và chạy lại job nền.',
  merchandising: 'Bộ sưu tập, banner, điều hướng và bố cục trang chủ.',
  notifications: 'Hộp thư thông báo, tuỳ chọn nhận và mẫu thông báo.',
  operations: 'Health check, metrics và đối soát vận hành.',
  orders: 'Đặt đơn, vòng đời đơn hàng và yêu cầu huỷ.',
  payments: 'Lần thanh toán, COD, thanh toán mock và webhook Stripe có chữ ký.',
  processes:
    'Import/export và upload nhiều file bằng worker: preview, tiến độ, lỗi từng dòng, tải file riêng tư.',
  products: 'Sản phẩm, ảnh và đánh giá theo sản phẩm.',
  promotions: 'Khuyến mãi tự động và lịch sử dùng coupon.',
  refunds: 'Hoàn tiền, retry, đối soát và xác nhận chuyển khoản thủ công.',
  reports: 'Báo cáo doanh thu, đơn hàng, tồn kho, sản phẩm và file export.',
  returns: 'Trả hàng: duyệt, nhận hàng, kiểm tra và hoàn tất.',
  reviews: 'Đánh giá đã mua, kiểm duyệt, phản hồi và báo cáo vi phạm.',
  settings: 'Cấu hình shop, thương mại và phương thức vận chuyển.',
  staff: 'Nhân viên, vai trò, lời mời và quản lý trạng thái khách hàng.',
  support: 'Ticket hỗ trợ, tin nhắn và ghi chú nội bộ.',
  system: 'Quyền của người dùng hiện tại và contract trạng thái.',
  wishlist: 'Danh sách yêu thích và đăng ký báo còn hàng.',
};

export const OPERATIONS = {
  // accounts
  'POST /api/auth/register': ['Đăng ký tài khoản khách hàng'],
  'POST /api/auth/email-verification-requests': [
    'Gửi lại email xác minh',
    'Luôn trả thành công để không lộ email nào đã đăng ký.',
  ],
  'POST /api/auth/password-reset-requests': [
    'Yêu cầu đặt lại mật khẩu',
    'Luôn trả thành công để không lộ email nào đã đăng ký.',
  ],
  'POST /api/auth/email-verifications': ['Xác minh email bằng token'],
  'POST /api/auth/password-resets': ['Đặt lại mật khẩu bằng token'],
  'GET /api/me/profile': ['Xem hồ sơ của tôi'],
  'PATCH /api/me/profile': ['Cập nhật hồ sơ của tôi'],
  'GET /api/me/preferences': ['Xem tuỳ chọn của tôi'],
  'PATCH /api/me/preferences': ['Cập nhật tuỳ chọn của tôi'],
  'POST /api/me/email-change-requests': ['Yêu cầu đổi email'],
  'POST /api/me/email-changes/confirm': ['Xác nhận đổi email bằng token'],
  'GET /api/me/sessions': ['Danh sách phiên đăng nhập của tôi'],
  'DELETE /api/me/sessions/{id}': ['Thu hồi một phiên đăng nhập'],
  'POST /api/me/sessions/revoke-others': ['Thu hồi mọi phiên khác'],

  // addresses
  'GET /api/addresses': ['Danh sách địa chỉ của tôi'],
  'POST /api/addresses': ['Thêm địa chỉ'],
  'PUT /api/addresses/{id}': ['Cập nhật địa chỉ'],
  'DELETE /api/addresses/{id}': ['Xoá địa chỉ'],
  'PATCH /api/addresses/{id}/default': ['Đặt địa chỉ mặc định'],

  // audit
  'GET /api/admin/audit-logs': ['Danh sách nhật ký thao tác'],
  'GET /api/admin/audit-logs/{id}': ['Chi tiết nhật ký thao tác'],

  // auth
  'POST /api/auth/login': ['Đăng nhập bằng email và mật khẩu'],
  'POST /api/auth/google': ['Đăng nhập bằng Google ID token'],
  'POST /api/auth/refresh': ['Lấy access token mới từ refresh token'],
  'GET /api/auth/me': ['Thông tin người dùng hiện tại'],
  'PATCH /api/auth/me': ['Cập nhật thông tin người dùng hiện tại'],
  'PATCH /api/auth/password': ['Đặt hoặc đổi mật khẩu'],
  'POST /api/auth/logout': ['Đăng xuất và thu hồi refresh token'],

  // cart
  'GET /api/cart': ['Xem giỏ hàng'],
  'POST /api/cart/items': ['Thêm SKU vào giỏ'],
  'DELETE /api/cart/items': ['Xoá toàn bộ giỏ'],
  'PATCH /api/cart/items/{id}': ['Đổi số lượng một dòng trong giỏ'],
  'DELETE /api/cart/items/{id}': ['Xoá một dòng trong giỏ'],
  'POST /api/cart/merge': ['Gộp giỏ khách vãng lai sau khi đăng nhập'],

  // catalog
  'GET /api/admin/products': ['Danh sách sản phẩm (Admin, gồm bản nháp)'],
  'GET /api/admin/products/{id}': ['Chi tiết sản phẩm (Admin)'],
  'GET /api/products/by-slug/{slug}': [
    'Xem sản phẩm theo slug',
    'Slug cũ được chuyển sang sản phẩm hiện tại qua bản ghi redirect.',
  ],
  'PATCH /api/products/{id}/publication': ['Đổi trạng thái xuất bản sản phẩm'],
  'GET /api/products/{id}/variants': ['Danh sách SKU đang bán của sản phẩm'],
  'POST /api/products/{id}/variants': ['Tạo SKU'],
  'GET /api/admin/products/{id}/variants': ['Danh sách SKU của sản phẩm (Admin)'],
  'GET /api/admin/variants': ['Tìm SKU trên toàn catalog'],
  'PATCH /api/products/{id}/variants/{variantId}': [
    'Cập nhật SKU',
    'Không nhận `stock`, `onHand`, `reserved`: tồn kho chỉ đổi qua ledger ở nhóm inventory.',
  ],
  'PATCH /api/products/{id}/variants/{variantId}/images': ['Gán ảnh cho SKU'],
  'GET /api/admin/size-guides': ['Danh sách bảng size'],
  'POST /api/admin/size-guides': ['Tạo bảng size'],
  'GET /api/admin/size-guides/{id}': ['Chi tiết bảng size'],
  'PATCH /api/admin/size-guides/{id}': ['Cập nhật bảng size'],

  // categories
  'GET /api/categories': ['Danh sách danh mục'],
  'POST /api/categories': ['Tạo danh mục'],
  'GET /api/categories/{id}': ['Chi tiết danh mục'],
  'PUT /api/categories/{id}': ['Cập nhật danh mục'],
  'DELETE /api/categories/{id}': ['Xoá danh mục'],

  // checkout
  'POST /api/checkout/quotes': [
    'Tạo báo giá checkout',
    'Không gửi `items` thì dùng giỏ hàng hiện tại. Giá, giảm giá và phí ship đều do server tính.',
  ],
  'GET /api/checkout/quotes/{id}': ['Xem báo giá checkout'],

  // content
  'GET /api/posts': ['Danh sách bài viết đã xuất bản'],
  'GET /api/posts/{slug}': ['Xem bài viết đã xuất bản'],
  'GET /api/admin/posts': ['Danh sách bài viết (Admin)'],
  'POST /api/admin/posts': ['Tạo bài viết nháp'],
  'GET /api/admin/posts/{id}': ['Chi tiết bài viết (Admin)'],
  'PATCH /api/admin/posts/{id}': [
    'Cập nhật bài viết nháp',
    'Bản đang xuất bản giữ nguyên cho đến khi publish lại.',
  ],
  'POST /api/admin/posts/{id}/publish': [
    'Xuất bản hoặc lên lịch bài viết',
    'Có `scheduledAt` thì lên lịch; không có thì xuất bản ngay.',
  ],
  'POST /api/admin/posts/{id}/archive': ['Lưu trữ bài viết'],
  'GET /api/admin/posts/{id}/revisions': ['Lịch sử revision của bài viết'],
  'GET /api/pages/{slug}': ['Xem trang CMS đã xuất bản'],
  'GET /api/admin/pages': ['Danh sách trang CMS (Admin)'],
  'POST /api/admin/pages': ['Tạo trang CMS nháp'],
  'GET /api/admin/pages/{id}': ['Chi tiết trang CMS (Admin)'],
  'PATCH /api/admin/pages/{id}': [
    'Cập nhật trang CMS nháp',
    'Bản đang xuất bản giữ nguyên cho đến khi publish lại.',
  ],
  'POST /api/admin/pages/{id}/publish': [
    'Xuất bản hoặc lên lịch trang CMS',
    'Có `scheduledAt` thì lên lịch; không có thì xuất bản ngay.',
  ],
  'POST /api/admin/pages/{id}/archive': ['Lưu trữ trang CMS'],
  'GET /api/admin/pages/{id}/revisions': ['Lịch sử revision của trang CMS'],
  'GET /api/post-categories': ['Danh sách chuyên mục bài viết'],
  'POST /api/admin/post-categories': ['Tạo chuyên mục bài viết'],
  'PATCH /api/admin/post-categories/{id}': ['Cập nhật chuyên mục bài viết'],
  'GET /api/post-tags': ['Danh sách thẻ bài viết'],
  'POST /api/admin/post-tags': ['Tạo thẻ bài viết'],
  'PATCH /api/admin/post-tags/{id}': ['Cập nhật thẻ bài viết'],
  'GET /api/policies/current': ['Chính sách đang hiệu lực'],

  // coupons
  'POST /api/coupons/preview': ['Xem trước số tiền giảm của coupon'],
  'GET /api/coupons': ['Danh sách coupon'],
  'POST /api/coupons': ['Tạo coupon'],
  'PUT /api/coupons/{id}': ['Cập nhật coupon'],
  'DELETE /api/coupons/{id}': ['Xoá coupon'],

  // dashboard
  'GET /api/dashboard/stats': ['Số liệu tổng quan'],

  // discovery
  'GET /api/products/facets': [
    'Bộ lọc khả dụng của sản phẩm',
    'Mỗi nhóm bỏ qua filter của chính nó: `sizes` bỏ `size`, `colors` bỏ `color`, `categories` bỏ `categoryId`, `range.minPrice/maxPrice` bỏ `minPrice`/`maxPrice`; các filter khác vẫn áp dụng và filter variant phải khớp trên cùng một variant active. `range.total` đếm sản phẩm khớp mọi filter (kể cả giá), bằng `meta.total` của `GET /api/products` cùng query. Giá trị `default` (variant không có size/màu thật) không được liệt kê. Một request đủ cho cả bộ lọc.',
  ],
  'GET /api/search/suggestions': ['Gợi ý tìm kiếm'],

  // exchanges
  'POST /api/orders/{id}/exchanges': ['Tạo yêu cầu đổi hàng'],
  'GET /api/exchanges/mine': ['Yêu cầu đổi hàng của tôi'],
  'GET /api/admin/exchanges': ['Danh sách yêu cầu đổi hàng (Admin)'],
  'GET /api/exchanges/{id}': ['Chi tiết yêu cầu đổi hàng'],
  'POST /api/exchanges/{id}/approve': ['Duyệt đổi hàng'],
  'POST /api/exchanges/{id}/reject': ['Từ chối đổi hàng'],
  'POST /api/exchanges/{id}/create-replacement': [
    'Tạo đơn thay thế',
    'Gọi lặp không tạo đơn thứ hai.',
  ],

  // files
  'GET /api/files/sign-upload-url': ['Lấy URL ký upload Cloudinary'],
  'GET /api/files/sign-upload-urls': ['Lấy nhiều URL ký upload Cloudinary'],
  'POST /api/files/uploads': ['Tạo upload ticket'],
  'POST /api/files/uploads/{id}/complete': [
    'Hoàn tất upload',
    'Server kiểm tra file trên Cloudinary khớp ticket về owner, purpose và kích thước.',
  ],
  'GET /api/files/uploads/{id}': ['Xem upload ticket'],
  'GET /api/files/{id}/download': ['Tải file riêng tư'],
  'DELETE /api/files/{id}': ['Xoá file'],

  // fulfillment
  'GET /api/orders/{id}/shipments': ['Danh sách kiện hàng của đơn'],
  'POST /api/orders/{id}/shipments': [
    'Tạo kiện hàng',
    'Một đơn có thể tách nhiều kiện; không chia vượt số lượng đã đặt.',
  ],
  'POST /api/shipments/{id}/pack': ['Đóng gói kiện hàng'],
  'POST /api/shipments/{id}/ready': ['Đánh dấu sẵn sàng giao'],
  'POST /api/shipments/{id}/handover': ['Bàn giao cho đơn vị vận chuyển'],
  'POST /api/shipments/{id}/out-for-delivery': ['Đánh dấu đang giao'],
  'POST /api/shipments/{id}/deliver': [
    'Đánh dấu đã giao',
    'Với COD, giao xong chưa đồng nghĩa đã thu tiền; xác nhận riêng qua `cod-collection`.',
  ],
  'POST /api/shipments/{id}/fail': ['Đánh dấu giao thất bại'],
  'POST /api/shipments/{id}/return': ['Đánh dấu hoàn về'],
  'POST /api/shipments/{id}/lose': ['Đánh dấu thất lạc'],
  'POST /api/shipments/{id}/cancel': ['Huỷ kiện hàng'],
  'GET /api/shipments/{id}/events': ['Lịch sử trạng thái kiện hàng'],

  // inventory
  'GET /api/admin/inventory': ['Tồn kho theo SKU'],
  'GET /api/admin/inventory/movements': ['Lịch sử biến động kho'],
  'POST /api/admin/inventory/receipts': ['Nhập kho'],
  'POST /api/admin/inventory/adjustments': ['Điều chỉnh tồn kho'],
  'GET /api/admin/inventory/reconciliation': ['Đối soát tồn kho với ledger'],

  // jobs
  'GET /api/admin/jobs': ['Danh sách job nền'],
  'GET /api/admin/jobs/{id}': ['Chi tiết job nền'],
  'POST /api/admin/jobs/{id}/retry': ['Chạy lại job nền'],

  // merchandising
  'GET /api/admin/collections': ['Danh sách bộ sưu tập (Admin)'],
  'POST /api/admin/collections': ['Tạo bộ sưu tập'],
  'GET /api/admin/collections/{id}': ['Chi tiết bộ sưu tập (Admin)'],
  'PATCH /api/admin/collections/{id}': ['Cập nhật bộ sưu tập'],
  'GET /api/admin/banners': ['Danh sách banner (Admin)'],
  'POST /api/admin/banners': ['Tạo banner'],
  'GET /api/admin/banners/{id}': ['Chi tiết banner (Admin)'],
  'PATCH /api/admin/banners/{id}': ['Cập nhật banner'],
  'GET /api/collections': ['Danh sách bộ sưu tập đang hiển thị'],
  'GET /api/collections/{slug}': ['Xem bộ sưu tập'],
  'GET /api/admin/navigation/{placement}': ['Xem cấu hình điều hướng (Admin)'],
  'PATCH /api/admin/navigation/{placement}': ['Cập nhật điều hướng'],
  'GET /api/admin/home-layout': ['Xem bố cục trang chủ (Admin)'],
  'PATCH /api/admin/home-layout': ['Cập nhật bố cục trang chủ'],
  'GET /api/navigation/{placement}': ['Xem điều hướng đang hiển thị'],
  'GET /api/storefront/home': ['Dữ liệu trang chủ Storefront'],

  // notifications
  'GET /api/notifications': ['Hộp thư thông báo của tôi'],
  'GET /api/notifications/unread-count': ['Số thông báo chưa đọc'],
  'POST /api/notifications/read-all': ['Đánh dấu đã đọc tất cả'],
  'POST /api/notifications/{id}/read': ['Đánh dấu đã đọc một thông báo'],
  'GET /api/me/notification-preferences': ['Xem tuỳ chọn nhận thông báo'],
  'PATCH /api/me/notification-preferences': ['Cập nhật tuỳ chọn nhận thông báo'],
  'GET /api/admin/notification-templates': ['Danh sách mẫu thông báo'],
  'PUT /api/admin/notification-templates': ['Lưu mẫu thông báo'],

  // operations
  'GET /api/internal/metrics': ['Metrics vận hành'],
  'POST /api/admin/operations/inventory-reconciliation': ['Chạy đối soát tồn kho'],
  'GET /health': ['Kiểm tra sức khoẻ service'],
  'GET /health/live': ['Liveness probe'],
  'GET /health/ready': ['Readiness probe (kiểm tra kết nối DB)'],

  // orders
  'GET /api/orders': ['Danh sách đơn hàng (Admin)'],
  'POST /api/orders': [
    'Đặt đơn',
    'Nên gửi `quoteId` từ `POST /api/checkout/quotes`: server khoá tồn kho, kiểm tra lại quote và chống tạo đơn trùng. Luồng cũ gửi `items` theo `productId` vẫn được giữ cho client hiện tại; khi có `quoteId` các field khác bị bỏ qua.',
  ],
  'GET /api/orders/mine': ['Đơn hàng của tôi'],
  'GET /api/orders/{id}': ['Chi tiết đơn hàng'],
  'POST /api/orders/{id}/cancel': ['Huỷ đơn'],
  'POST /api/orders/{id}/refunds': [
    'Tạo yêu cầu hoàn tiền',
    'Chỉ tạo yêu cầu `pending`; tiền và tồn kho được xử lý ở bước riêng.',
  ],
  'POST /api/orders/{id}/confirm': ['Xác nhận đơn'],
  'POST /api/orders/{id}/start-processing': ['Bắt đầu xử lý đơn'],
  'GET /api/orders/{id}/events': ['Lịch sử trạng thái đơn'],
  'POST /api/orders/{id}/cancellation-requests': ['Yêu cầu huỷ một phần hoặc toàn bộ đơn'],
  'GET /api/cancellation-requests/{id}': ['Xem yêu cầu huỷ'],
  'POST /api/cancellation-requests/{id}/approve': ['Duyệt yêu cầu huỷ'],
  'POST /api/cancellation-requests/{id}/reject': ['Từ chối yêu cầu huỷ'],

  // payments
  'POST /api/orders/{id}/payment-attempts': ['Tạo lần thanh toán'],
  'GET /api/orders/{id}/payments': ['Danh sách lần thanh toán của đơn'],
  'POST /api/admin/payments/{id}/reconcile': ['Đối soát lần thanh toán với provider'],
  'POST /api/admin/payments/{id}/cod-collection': ['Xác nhận đã thu tiền COD'],
  'POST /api/payments/{id}/mock-pay': ['Giả lập thanh toán (mock)', 'Chỉ có ngoài production.'],
  'POST /api/payments/webhook/stripe': [
    'Webhook Stripe',
    'Yêu cầu raw body và `Stripe-Signature`. Event trùng được bỏ qua.',
  ],

  // processes
  'POST /api/admin/imports/{resource}': [
    'Tải file import (CSV/XLSX)',
    'Worker kiểm tra file và trả preview; dữ liệu chỉ được ghi sau `confirm`.',
  ],
  'GET /api/admin/import-templates/{resource}': ['Tải file mẫu import'],
  'POST /api/admin/exports': ['Tạo job export (CSV/XLSX)'],
  'POST /api/files/uploads/batch': ['Tạo upload ticket cho nhiều file'],
  'POST /api/files/uploads/batch/complete': [
    'Hoàn tất upload nhiều file',
    'Worker kiểm tra từng file; file lỗi không ảnh hưởng các file còn lại.',
  ],
  'GET /api/processes': ['Danh sách process của tôi'],
  'GET /api/processes/{id}': ['Xem trạng thái process'],
  'GET /api/processes/{id}/items': ['Kết quả và lỗi từng dòng/từng file'],
  'POST /api/processes/{id}/confirm': ['Xác nhận áp dụng import'],
  'POST /api/processes/{id}/cancel': ['Huỷ process'],
  'GET /api/processes/{id}/download': ['Tải file kết quả của process'],

  // products
  'GET /api/products': ['Danh sách sản phẩm'],
  'POST /api/products': ['Tạo sản phẩm'],
  'GET /api/products/{id}': ['Chi tiết sản phẩm'],
  'PUT /api/products/{id}': ['Cập nhật sản phẩm'],
  'PATCH /api/products/{id}': ['Cập nhật sản phẩm'],
  'DELETE /api/products/{id}': ['Xoá sản phẩm'],
  'GET /api/products/{id}/reviews': ['Danh sách đánh giá của sản phẩm'],
  'POST /api/products/{id}/reviews': ['Đánh giá sản phẩm (luồng cũ)'],
  'DELETE /api/products/{id}/reviews/{reviewId}': ['Xoá đánh giá'],
  'POST /api/products/{id}/images': ['Thêm ảnh sản phẩm'],
  'DELETE /api/products/{id}/images/{imageId}': ['Xoá ảnh sản phẩm'],

  // promotions
  'GET /api/admin/promotions': ['Danh sách khuyến mãi'],
  'POST /api/admin/promotions': ['Tạo khuyến mãi'],
  'GET /api/admin/promotions/{id}': ['Chi tiết khuyến mãi'],
  'PATCH /api/admin/promotions/{id}': ['Cập nhật khuyến mãi'],
  'GET /api/admin/coupons/{id}': ['Chi tiết coupon'],
  'GET /api/admin/coupons/{id}/redemptions': ['Lịch sử dùng coupon'],

  // refunds
  'GET /api/refunds': ['Danh sách hoàn tiền'],
  'GET /api/refunds/{id}': ['Chi tiết hoàn tiền'],
  'POST /api/admin/refunds/{id}/reconcile': ['Đối soát hoàn tiền với provider'],
  'POST /api/admin/refunds/{id}/retry': [
    'Chạy lại hoàn tiền thất bại',
    'Chỉ áp dụng khi provider đã xác nhận thất bại; trường hợp chưa rõ kết quả phải đối soát trước.',
  ],
  'POST /api/admin/refunds/{id}/manual-confirmation': ['Xác nhận đã chuyển khoản hoàn tiền'],

  // reports
  'GET /api/admin/reports/sales': ['Báo cáo doanh thu'],
  'GET /api/admin/reports/orders': ['Báo cáo đơn hàng'],
  'GET /api/admin/reports/inventory': ['Báo cáo tồn kho'],
  'GET /api/admin/reports/products': ['Báo cáo sản phẩm'],
  'POST /api/admin/report-exports': ['Tạo file export báo cáo'],
  'GET /api/admin/report-exports/{id}': ['Xem trạng thái export báo cáo'],
  'GET /api/admin/report-exports/{id}/download': ['Tải file export báo cáo'],

  // returns
  'POST /api/orders/{id}/returns': ['Tạo yêu cầu trả hàng'],
  'GET /api/returns/mine': ['Yêu cầu trả hàng của tôi'],
  'GET /api/admin/returns': ['Danh sách yêu cầu trả hàng (Admin)'],
  'GET /api/returns/{id}': ['Chi tiết yêu cầu trả hàng'],
  'POST /api/returns/{id}/approve': ['Duyệt trả hàng'],
  'POST /api/returns/{id}/reject': ['Từ chối trả hàng'],
  'POST /api/returns/{id}/in-transit': ['Đánh dấu hàng trả đang về'],
  'POST /api/returns/{id}/receive': ['Đánh dấu đã nhận hàng trả'],
  'POST /api/returns/{id}/inspect': [
    'Kiểm tra hàng trả',
    'Chỉ số lượng `saleableQuantity` được cộng lại tồn kho.',
  ],
  'POST /api/returns/{id}/complete': ['Hoàn tất trả hàng'],

  // reviews
  'POST /api/order-items/{id}/reviews': [
    'Đánh giá sản phẩm đã mua',
    'Item phải đã giao và thuộc người mua; đánh giá chờ kiểm duyệt.',
  ],
  'PATCH /api/reviews/{id}': ['Sửa đánh giá của tôi'],
  'POST /api/reviews/{id}/moderation': ['Kiểm duyệt đánh giá'],
  'PUT /api/reviews/{id}/reply': ['Phản hồi đánh giá'],
  'POST /api/reviews/{id}/reports': ['Báo cáo đánh giá vi phạm'],
  'GET /api/admin/reviews': ['Danh sách đánh giá (Admin)'],
  'GET /api/products/{id}/review-summary': ['Tổng hợp điểm đánh giá của sản phẩm'],

  // settings
  'GET /api/shop/config': ['Cấu hình shop công khai'],
  'GET /api/admin/settings/shop': ['Xem cấu hình shop'],
  'PATCH /api/admin/settings/shop': ['Cập nhật cấu hình shop'],
  'GET /api/admin/settings/commerce': ['Xem cấu hình thương mại'],
  'PATCH /api/admin/settings/commerce': ['Cập nhật cấu hình thương mại'],
  'GET /api/admin/shipping-methods': ['Danh sách phương thức vận chuyển'],
  'POST /api/admin/shipping-methods': ['Tạo phương thức vận chuyển'],
  'GET /api/admin/shipping-methods/{id}': ['Chi tiết phương thức vận chuyển'],
  'PATCH /api/admin/shipping-methods/{id}': ['Cập nhật phương thức vận chuyển'],
  'POST /api/shipping/quotes': ['Tính phí vận chuyển'],

  // staff
  'GET /api/admin/roles': ['Danh sách vai trò và quyền'],
  'GET /api/admin/staff': ['Danh sách nhân viên'],
  'GET /api/admin/customers': ['Danh sách khách hàng'],
  'POST /api/admin/staff/invitations': ['Mời nhân viên'],
  'POST /api/staff/invitations/accept': ['Chấp nhận lời mời nhân viên'],
  'PATCH /api/admin/staff/{id}/role': ['Đổi vai trò nhân viên'],
  'PATCH /api/admin/staff/{id}/status': ['Đổi trạng thái nhân viên'],
  'PATCH /api/admin/customers/{id}/status': ['Đổi trạng thái khách hàng'],

  // support
  'POST /api/support/tickets': ['Tạo ticket hỗ trợ'],
  'GET /api/support/tickets/mine': ['Ticket của tôi'],
  'GET /api/admin/support/tickets': ['Danh sách ticket (Admin)'],
  'GET /api/support/tickets/{id}': ['Chi tiết ticket'],
  'GET /api/support/tickets/{id}/messages': [
    'Tin nhắn của ticket',
    'Khách không thấy ghi chú nội bộ.',
  ],
  'POST /api/support/tickets/{id}/messages': ['Gửi tin nhắn vào ticket'],
  'POST /api/admin/support/tickets/{id}/assign': ['Phân công ticket'],
  'POST /api/support/tickets/{id}/close': ['Đóng ticket'],

  // system
  'GET /api/me/capabilities': ['Quyền của tôi'],
  'GET /api/admin/system/contracts': ['Contract trạng thái của hệ thống'],

  // wishlist
  'GET /api/wishlist': ['Danh sách yêu thích của tôi'],
  'PUT /api/wishlist/items/{productId}': ['Thêm sản phẩm vào yêu thích'],
  'DELETE /api/wishlist/items/{productId}': ['Bỏ sản phẩm khỏi yêu thích'],
  'POST /api/stock-alert-subscriptions': ['Đăng ký báo còn hàng'],
  'GET /api/stock-alert-subscriptions/mine': ['Đăng ký báo còn hàng của tôi'],
  'DELETE /api/stock-alert-subscriptions/{id}': ['Huỷ đăng ký báo còn hàng'],
};

const uuid = { type: 'string', format: 'uuid' };
const quantity = { type: 'integer', minimum: 1, maximum: 99 };
const arrayOf = (items, limits = {}) => ({ type: 'array', items, ...limits });
const object = (properties, required = Object.keys(properties)) => ({
  type: 'object',
  properties,
  required,
});

const MERCHANDISING_ONLY = {
  collection: {
    title: { schema: { type: 'string', minLength: 1, maxLength: 200 }, required: true },
    productIds: {
      schema: arrayOf({ type: 'string', maxLength: 128 }, { maxItems: 100 }),
      required: true,
    },
  },
  banner: {
    title: { schema: { type: 'string', minLength: 1, maxLength: 200 }, required: true },
    thumbnailFileId: { schema: { type: 'string', minLength: 1, maxLength: 36 }, required: true },
    href: { schema: { type: 'string', minLength: 1, maxLength: 1000 }, required: true },
    placement: { schema: { type: 'string', enum: ['home', 'shop'] }, required: true },
  },
  navigation: {
    items: {
      schema: arrayOf({ ref: 'NavigationItem' }, { maxItems: 30 }),
      required: true,
    },
  },
  home: {
    sections: {
      schema: arrayOf(
        object({
          id: { type: 'string' },
          type: { type: 'string', enum: ['banner', 'collection'] },
          entryId: { type: 'string' },
        }),
        { maxItems: 30 },
      ),
      required: true,
    },
  },
};
const MERCHANDISING_FIELDS = [
  'title',
  'productIds',
  'thumbnailFileId',
  'href',
  'placement',
  'items',
  'sections',
];
const merchandising = (kind) => ({
  omit: MERCHANDISING_FIELDS,
  fields: MERCHANDISING_ONLY[kind],
});

const contentBody = {
  fields: {
    body: { schema: arrayOf({ ref: 'ContentBlock' }), required: true },
  },
};
const noInspection = { omit: ['inspection'] };
const measurements = {
  fields: {
    measurements: {
      schema: arrayOf(
        {
          type: 'object',
          properties: { size: { type: 'string', maxLength: 80 } },
          required: ['size'],
          additionalProperties: { type: 'number', exclusiveMinimum: 0, maximum: 1000 },
        },
        { minItems: 1, maxItems: 100 },
      ),
      required: true,
    },
  },
};

const reportRange = {
  parameters: [
    {
      name: 'from',
      in: 'query',
      required: true,
      description: 'Thời điểm bắt đầu theo UTC, ví dụ 2026-01-01T00:00:00Z.',
      schema: { type: 'string', format: 'date-time' },
    },
    {
      name: 'to',
      in: 'query',
      required: true,
      description: 'Thời điểm kết thúc theo UTC, sau `from` và cách tối đa 366 ngày.',
      schema: { type: 'string', format: 'date-time' },
    },
    {
      name: 'timezone',
      in: 'query',
      description: 'Múi giờ IANA để nhóm dữ liệu.',
      schema: { type: 'string', default: 'UTC' },
    },
  ],
};

const facetCount = object({ value: { type: 'string' }, count: { type: 'integer' } });
const discrepancies = {
  responseFields: { discrepancies: arrayOf(object({ id: { type: 'string' } })) },
};

const variantProperties = {
  sku: { type: 'string', minLength: 1, maxLength: 120 },
  barcode: { type: ['string', 'null'], maxLength: 120 },
  size: { type: 'string', minLength: 1, maxLength: 80 },
  color: { type: 'string', minLength: 1, maxLength: 80 },
  price: { type: 'integer', minimum: 0, maximum: 2147483647 },
  status: { type: 'string', enum: ['active', 'inactive'] },
  isDefault: { type: 'boolean' },
  imageIds: { type: 'array', maxItems: 20, items: { type: 'string', format: 'uuid' } },
  imageStorageIds: {
    type: 'array',
    maxItems: 20,
    items: { type: 'string', minLength: 1, maxLength: 1024 },
    description:
      'Ordered storage IDs from product attachments, existing images of this SKU, or completed product uploads owned by the actor. New uploads attach only to the SKU. Unknown, foreign, or detached product images return 422 at the variant row path.',
  },
};
const variantChanges = (createOnly = false) => ({
  schema: {
    type: 'object',
    additionalProperties: false,
    description:
      'Atomic SKU diff. Delete deactivates (history and inventory retained). Stock is create-only. Sold identity and reservation rules apply. Exactly one active default is ensured.',
    properties: {
      create: {
        type: 'array',
        maxItems: 500,
        items: {
          type: 'object',
          additionalProperties: false,
          properties: {
            ...variantProperties,
            stock: { type: 'integer', minimum: 0, maximum: 2147483647 },
          },
          required: ['sku', 'size', 'color', 'price'],
        },
      },
      ...(!createOnly
        ? {
            update: {
              type: 'array',
              maxItems: 500,
              items: {
                type: 'object',
                additionalProperties: false,
                properties: {
                  ...variantProperties,
                  id: { type: 'string', format: 'uuid' },
                  expectedVersion: { type: 'integer', minimum: 1 },
                },
                required: ['id'],
              },
            },
            delete: { type: 'array', maxItems: 500, items: { type: 'string', format: 'uuid' } },
          }
        : {}),
    },
  },
});

export const OVERRIDES = {
  'POST /api/products': {
    fields: { variants: variantChanges() },
    errorResponses: { 422: { $ref: '#/components/responses/ValidationError' } },
  },
  'PUT /api/products/{id}': {
    errorResponses: { 422: { $ref: '#/components/responses/ValidationError' } },
    fields: {
      variants: variantChanges(),
      imageStorageIds: {
        schema: {
          type: 'array',
          items: { type: 'string' },
          maxItems: 20,
          description:
            'Complete ordered gallery excluding the thumbnail. Omission preserves it; an empty list detaches all images. Existing product files need no upload ticket; new files require an owned completed product upload.',
        },
      },
      thumbnailStorageId: {
        schema: {
          type: ['string', 'null'],
          description:
            'Owned product upload or storage ID already attached to this product. Null clears the thumbnail; omission preserves it. The thumbnail is excluded from the gallery.',
        },
      },
    },
  },
  'PATCH /api/products/{id}': {
    errorResponses: { 422: { $ref: '#/components/responses/ValidationError' } },
    fields: {
      variants: variantChanges(),
      imageStorageIds: {
        schema: {
          type: 'array',
          items: { type: 'string' },
          maxItems: 20,
          description:
            'Complete ordered gallery excluding the thumbnail. Omission preserves it; an empty list detaches all images. Existing product files need no upload ticket; new files require an owned completed product upload.',
        },
      },
      thumbnailStorageId: {
        schema: {
          type: ['string', 'null'],
          description:
            'Owned product upload or storage ID already attached to this product. Null clears the thumbnail; omission preserves it. The thumbnail is excluded from the gallery.',
        },
      },
    },
  },
  'GET /api/products/facets': {
    responseFields: {
      sizes: arrayOf(facetCount),
      colors: arrayOf(facetCount),
      categories: arrayOf(
        object({ id: { type: 'string' }, name: { type: 'string' }, count: { type: 'integer' } }),
      ),
      range: {
        type: ['object', 'null'],
        properties: {
          minPrice: { type: ['integer', 'null'] },
          maxPrice: { type: ['integer', 'null'] },
          total: { type: 'integer' },
        },
        required: ['minPrice', 'maxPrice', 'total'],
      },
    },
  },
  'GET /api/navigation/{placement}': {
    response: object({ placement: { type: 'string' }, items: arrayOf({ ref: 'NavigationItem' }) }),
  },
  'GET /api/admin/jobs/{id}': {
    responseFields: {
      attempts: arrayOf(
        object({
          id: { type: 'string' },
          attempt: { type: 'integer' },
          status: { type: 'string' },
          error_code: { type: ['string', 'null'] },
          created_at: { type: 'string', format: 'date-time' },
        }),
      ),
    },
  },
  'GET /api/admin/inventory/reconciliation': discrepancies,
  'POST /api/admin/operations/inventory-reconciliation': discrepancies,
  'GET /api/admin/system/contracts': {
    responseFields: {
      transitions: {
        type: 'object',
        description:
          'Theo từng loại: map từ trạng thái hiện tại sang các trạng thái được chuyển tới.',
        additionalProperties: {
          type: 'object',
          additionalProperties: arrayOf({ type: 'string' }),
        },
      },
    },
  },
  'GET /api/admin/reports/sales': reportRange,
  'GET /api/admin/reports/orders': reportRange,
  'GET /api/admin/reports/inventory': reportRange,
  'GET /api/admin/reports/products': reportRange,
  'POST /api/admin/exports': {
    fields: {
      query: {
        schema: {
          type: 'object',
          description: 'Bộ lọc theo allowlist của từng resource; field lạ bị từ chối.',
          additionalProperties: { type: ['string', 'number', 'boolean', 'null'] },
        },
      },
    },
  },
  'POST /api/orders/{id}/exchanges': {
    fields: {
      items: {
        schema: arrayOf(object({ orderItemId: uuid, variantId: uuid, quantity }), {
          minItems: 1,
          maxItems: 100,
        }),
        required: true,
      },
    },
  },
  'POST /api/admin/collections': merchandising('collection'),
  'PATCH /api/admin/collections/{id}': merchandising('collection'),
  'POST /api/admin/banners': merchandising('banner'),
  'PATCH /api/admin/banners/{id}': merchandising('banner'),
  'PATCH /api/admin/navigation/{placement}': merchandising('navigation'),
  'PATCH /api/admin/home-layout': merchandising('home'),
  'POST /api/admin/posts': contentBody,
  'PATCH /api/admin/posts/{id}': contentBody,
  'POST /api/admin/pages': contentBody,
  'PATCH /api/admin/pages/{id}': contentBody,
  'POST /api/returns/{id}/approve': noInspection,
  'POST /api/returns/{id}/reject': noInspection,
  'POST /api/returns/{id}/in-transit': noInspection,
  'POST /api/returns/{id}/receive': noInspection,
  'POST /api/returns/{id}/complete': noInspection,
  'POST /api/returns/{id}/inspect': {
    fields: {
      inspection: {
        schema: arrayOf({ ref: 'ReturnInspection' }, { maxItems: 100 }),
        required: true,
      },
    },
  },
  'POST /api/cart/items': {
    fields: {
      variantId: { schema: uuid, required: true },
      quantity: { schema: quantity, required: true },
    },
  },
  'POST /api/admin/size-guides': measurements,
  'PATCH /api/admin/size-guides/{id}': measurements,
  'POST /api/orders': {
    fields: {
      quoteId: { schema: { type: 'string', maxLength: 36 } },
      items: {
        schema: arrayOf(object({ productId: { type: 'string' }, quantity })),
      },
      shippingAddress: { schema: { ref: 'ShippingAddressInput' } },
    },
  },
  'GET /api/admin/roles': {
    response: {
      type: 'object',
      description: 'Map từ vai trò sang danh sách quyền.',
      additionalProperties: arrayOf({ type: 'string' }),
    },
  },
};

const productFilterDescriptions = {
  q: 'Tìm chuỗi con literal, không phân biệt hoa thường, trong tên hoặc mô tả; %, _ không phải wildcard.',
  categoryId:
    'UUID danh mục, lặp tham số để chọn nhiều (`?categoryId=a&categoryId=b`, tối đa 20); sản phẩm thuộc một trong các danh mục.',
  size: 'Lặp tham số để chọn nhiều size (`?size=M&size=L`, OR trong nhóm, tối đa 20); API chuyển thành chữ HOA. Size, màu, giá và availability phải khớp trên cùng một SKU active.',
  color:
    'Lặp tham số để chọn nhiều màu (`?color=black&color=white`, OR trong nhóm, tối đa 20); API chuyển thành chữ thường. Size, màu, giá và availability phải khớp trên cùng một SKU active.',
  availability:
    'Tồn khả dụng của cùng SKU active: in_stock khi on_hand - reserved > 0; out_of_stock khi <= 0.',
  minPrice:
    'Giá SKU active tối thiểu (VND), bao gồm biên; cùng SKU phải khớp mọi filter variant. Validator numeric cho phép số thập phân.',
  maxPrice:
    'Giá SKU active tối đa (VND), bao gồm biên; phải >= minPrice. Validator numeric cho phép số thập phân.',
  minStock:
    'Tồn khả dụng tổng hợp Product.stock tối thiểu, bao gồm biên; khác tồn của SKU dùng cho availability.',
  maxStock: 'Tồn khả dụng tổng hợp Product.stock tối đa, bao gồm biên; phải >= minStock.',
  minRating:
    'Điểm trung bình tối thiểu (1–5) của các đánh giá published; sản phẩm chưa có đánh giá không khớp.',
};

const categoryExample = {
  id: '22222222-2222-4222-8222-222222222222',
  name: 'Áo thun',
  slug: 'ao-thun',
  description: 'Áo thun cotton hằng ngày',
};
const productExample = {
  id: '11111111-1111-4111-8111-111111111111',
  name: 'Áo thun cotton P4',
  slug: 'ao-thun-cotton-p4',
  status: 'active',
  price: 250000,
  stock: 12,
  description: 'Áo thun cotton thoáng mát',
  brand: 'P4',
  material: 'Cotton',
  careInstructions: 'Giặt nhẹ ở 30°C',
  seoTitle: 'Áo thun cotton P4',
  seoDescription: 'Áo thun cotton cho mỗi ngày',
  sizeGuideId: null,
  version: 1,
  createdAt: '2026-12-01T08:00:00.000Z',
  updatedAt: '2026-12-01T08:00:00.000Z',
  categoryId: categoryExample.id,
  category: categoryExample,
  thumbnailId: '33333333-3333-4333-8333-333333333333',
  thumbnailUrl: 'https://images.example.com/p4/ao-thun.jpg',
  thumbnail: {
    fileId: '33333333-3333-4333-8333-333333333333',
    url: 'https://images.example.com/p4/ao-thun.jpg',
    storageId: 'p4/products/ao-thun',
  },
  images: [
    {
      id: '44444444-4444-4444-8444-444444444444',
      fileId: '55555555-5555-4555-8555-555555555555',
      storageId: 'p4/products/ao-thun-back',
      url: 'https://images.example.com/p4/ao-thun-back.jpg',
      sortOrder: 0,
    },
  ],
};
const paginationExample = { page: 1, pageSize: 10, total: 1, totalPages: 1 };
const productIdDescription =
  'ID sản phẩm (cột STRING, không bắt buộc UUID); lấy từ data của danh sách sản phẩm.';

Object.assign(OVERRIDES, {
  'GET /api/admin/products': {
    ...OVERRIDES['GET /api/admin/products'],
    parameterDescriptions: productFilterDescriptions,
  },
  'GET /api/products': {
    parameterDescriptions: productFilterDescriptions,
    responseExample: { data: [productExample], meta: paginationExample },
  },
  'GET /api/products/facets': {
    ...OVERRIDES['GET /api/products/facets'],
    parameterDescriptions: {
      ...productFilterDescriptions,
      page: 'Được validator chấp nhận nhưng không phân trang facets.',
      pageSize: 'Được validator chấp nhận nhưng không giới hạn số facet.',
      sortBy: 'Được validator chấp nhận nhưng facets có thứ tự riêng theo size/màu/tên danh mục.',
      sortOrder: 'Được validator chấp nhận nhưng không đổi thứ tự facets.',
    },
    responseExample: {
      data: {
        sizes: [{ value: 'M', count: 1 }],
        colors: [{ value: 'black', count: 1 }],
        categories: [{ id: categoryExample.id, name: categoryExample.name, count: 1 }],
        range: { minPrice: 250000, maxPrice: 250000, total: 1 },
      },
    },
  },
  'GET /api/search/suggestions': {
    parameterDescriptions: {
      q: 'Tìm chuỗi con literal trong tên, không phân biệt hoa thường; trim, dưới 2 ký tự trả hai mảng rỗng. Tối đa 6 sản phẩm active và 4 danh mục, sắp tên tăng dần; không kiểm tra SKU như list.',
    },
    responseExample: {
      data: {
        products: [
          {
            id: productExample.id,
            slug: productExample.slug,
            name: productExample.name,
            price: productExample.price,
          },
        ],
        categories: [
          { id: categoryExample.id, slug: categoryExample.slug, name: categoryExample.name },
        ],
      },
    },
  },
  'GET /api/categories': {
    parameterDescriptions: {
      q: 'Tìm chuỗi con literal trong name, slug hoặc description, không phân biệt hoa thường.',
      description: 'all: tất cả; has: mô tả không rỗng sau trim; none: mô tả rỗng sau trim.',
    },
    responseExample: { data: [categoryExample], meta: paginationExample },
  },
  'GET /api/products/by-slug/{slug}': {
    parameterDescriptions: {
      slug: 'Slug hiện tại hoặc slug cũ. Đọc data.product; data.redirect là slug hiện tại nếu dùng slug cũ, ngược lại null (không phải HTTP redirect).',
    },
    responseExample: { data: { product: productExample, redirect: null } },
  },
  'GET /api/products/{id}': {
    parameterDescriptions: { id: productIdDescription },
    responseExample: { data: productExample },
  },
  'GET /api/products/{id}/variants': {
    parameterDescriptions: { id: productIdDescription },
    responseExample: {
      data: [
        {
          id: '66666666-6666-4666-8666-666666666666',
          productId: productExample.id,
          sku: 'P4-COTTON-M-BLACK',
          barcode: null,
          size: 'M',
          color: 'black',
          price: 250000,
          status: 'active',
          isDefault: true,
          images: [],
          imageIds: [],
          available: 12,
          version: 1,
        },
      ],
    },
  },
  'GET /api/products/{id}/reviews': {
    parameterDescriptions: {
      id: productIdDescription,
      q: 'Tìm chuỗi con literal trong comment của đánh giá published, không phân biệt hoa thường.',
      rating: 'Chỉ lấy đánh giá có đúng số sao này (số nguyên 1–5).',
    },
    responseExample: {
      data: [
        {
          id: '77777777-7777-4777-8777-777777777777',
          productId: productExample.id,
          userId: '88888888-8888-4888-8888-888888888888',
          rating: 5,
          comment: 'Vải mềm, đúng size.',
          createdAt: '2026-12-02T08:00:00.000Z',
          moderationStatus: 'published',
          verifiedPurchase: true,
          imageIds: [],
          reply: null,
          version: 1,
        },
      ],
      meta: paginationExample,
    },
  },
  'GET /api/products/{id}/review-summary': {
    parameterDescriptions: { id: productIdDescription },
    responseExample: {
      data: {
        count: 1,
        average: 5,
        distribution: [1, 2, 3, 4, 5].map((rating) => ({ rating, count: rating === 5 ? 1 : 0 })),
      },
    },
  },
});

export const SCHEMA_DESCRIPTIONS = {
  Product: {
    price:
      'Giá cơ sở của sản phẩm, số nguyên VND. Đồng bộ tồn kho cập nhật về giá thấp nhất của SKU active; filter giá và facets luôn dùng giá SKU, không dùng trực tiếp trường này.',
    stock:
      'Tồn khả dụng tổng hợp: tổng (onHand - reserved) của mọi SKU active sau đồng bộ ledger; không phải tồn của riêng SKU đang lọc.',
    status:
      'Trạng thái xuất bản draft/active/inactive/archived. Storefront list chỉ trả active và có ít nhất một SKU active đủ điều kiện lọc.',
    thumbnailUrl:
      'URL hiển thị: ưu tiên thumbnail, rồi ảnh gallery đầu tiên, hoặc chuỗi rỗng nếu không có ảnh.',
    thumbnail:
      'Ảnh đại diện { fileId, url, storageId } hoặc null. fileId là UUID; storageId là chuỗi storage, không phải UUID.',
    thumbnailId: 'UUID file ảnh đại diện hoặc null.',
    images:
      'Gallery có thứ tự sortOrder, không lặp ảnh đại diện; mỗi ảnh gồm id, fileId, storageId và url.',
    category: 'Danh mục nhúng để hiển thị; null khi sản phẩm không thuộc danh mục.',
    categoryId: 'UUID danh mục hoặc null khi không có danh mục.',
  },
  ProductVariant: {
    id: 'UUID của SKU.',
    productId: 'ID sản phẩm cha (cột STRING).',
    sku: 'Mã SKU duy nhất.',
    barcode: 'Mã vạch hoặc null.',
    size: 'Size của SKU, dùng chữ HOA khi lọc.',
    color: 'Màu của SKU, dùng chữ thường khi lọc.',
    price: 'Giá bán riêng SKU, số nguyên VND; dùng cho lọc giá và range facets.',
    status: 'active: đang bán; inactive: ngừng bán. Storefront chỉ trả SKU active.',
    isDefault: 'SKU mặc định của sản phẩm.',
    available: 'Tồn khả dụng của SKU = onHand - reserved; > 0 là còn hàng.',
    imageIds: 'Danh sách UUID file ảnh của SKU.',
    images: 'Ảnh SKU theo thứ tự, chứa fileId, url và storageId.',
    version: 'Version snapshot để gửi expectedVersion khi cập nhật.',
  },
  PaginationMeta: {
    page: 'Trang hiện tại, bắt đầu từ 1.',
    pageSize: 'Số phần tử tối đa mỗi trang.',
    total: 'Tổng số phần tử khớp filter trước phân trang.',
    totalPages: 'Tổng số trang = ceil(total / pageSize); 0 khi không có kết quả.',
  },
  ApiError: {
    message: 'Thông báo lỗi để hiển thị; dùng getErrorMessage(error, fallback) trong SDK.',
    code: 'Mã lỗi nghiệp vụ ổn định nếu có.',
    extensions:
      'Map tên field (có thể là đường dẫn lồng như variants.create.0.price) tới mảng thông báo string[] khi validation lỗi. Các lỗi nghiệp vụ khác có thể chứa metadata khác; SDK ánh xạ mảng thông báo vào ApiSdkError.fieldErrors.',
  },
};

OPERATIONS['GET /api/products'][1] =
  'Storefront chỉ liệt kê sản phẩm status=active có ít nhất một SKU active đủ điều kiện. Giá, size, color và availability phải khớp trên cùng SKU; không ghép điều kiện từ nhiều SKU. size được viết HOA, color viết thường. q tìm chuỗi con literal trong tên hoặc mô tả. Product.price là giá cơ sở; filter giá dùng giá SKU. Sort price/stock dùng trường Product, không phải riêng SKU khớp filter.';

/**
 * Fallback descriptions by field name, applied only where a schema property has none.
 * `Schema.field` keys win over the plain field name for names that mean different things.
 */
export const FIELD_DESCRIPTIONS = {
  // Concurrency, identity, money
  version: 'Số phiên bản bản ghi, tăng mỗi lần ghi; gửi lại qua expectedVersion để tránh ghi đè.',
  id: 'Định danh bản ghi.',
  currency: 'Mã tiền tệ ISO 4217; hiện luôn là VND.',
  amount: 'Số tiền, số nguyên VND.',
  price: 'Giá bán, số nguyên VND.',
  unitPrice: 'Đơn giá tại thời điểm tạo dòng, số nguyên VND.',
  lineTotal:
    'Thành tiền của dòng = unitPrice × quantity, chưa trừ giảm giá (giảm giá tính ở cấp đơn), số nguyên VND.',
  subtotal: 'Tổng tiền hàng trước phí vận chuyển và giảm giá, số nguyên VND.',
  discountAmount: 'Số tiền được giảm, số nguyên VND.',
  shippingFee: 'Phí vận chuyển, số nguyên VND.',
  total: 'Tổng phải trả = subtotal − discountAmount + shippingFee, số nguyên VND.',
  fee: 'Phí, số nguyên VND.',
  freeAbove: 'Miễn phí vận chuyển khi tiền hàng từ mức này (VND); null nếu không áp dụng.',
  minOrderAmount: 'Giá trị đơn tối thiểu để áp dụng (VND).',
  maxDiscount: 'Mức giảm tối đa (VND); null nếu không giới hạn.',
  priceDifference: 'Chênh lệch giá giữa hàng đổi và hàng gốc (VND); dương là khách trả thêm.',
  originalRefundAmount: 'Số tiền hoàn ban đầu trước khi điều chỉnh (VND).',
  totalRevenue: 'Doanh thu trong kỳ (VND).',
  // Quantities and stock
  quantity: 'Số lượng.',
  stock: 'Tồn kho khả dụng.',
  available: 'Số lượng còn bán được = onHand − reserved.',
  onHand: 'Tồn thực tế trong kho.',
  reserved: 'Số lượng đang giữ cho đơn chưa hoàn tất.',
  cancelledQuantity: 'Số lượng đã huỷ của dòng.',
  fulfilledQuantity: 'Số lượng đã giao cho đơn vị vận chuyển.',
  returnedQuantity: 'Số lượng đã nhận trả.',
  saleableQuantity: 'Số lượng nhận trả còn bán lại được.',
  damagedQuantity: 'Số lượng nhận trả bị hỏng, không bán lại.',
  orderCount: 'Số đơn hàng trong kỳ.',
  lowStockProducts: 'Số sản phẩm dưới ngưỡng tồn thấp.',
  usageLimit: 'Tổng số lượt dùng tối đa; null nếu không giới hạn.',
  perUserLimit: 'Số lượt dùng tối đa mỗi khách; null nếu không giới hạn.',
  usedCount: 'Số lượt đã dùng.',
  // Product and catalog
  name: 'Tên hiển thị.',
  slug: 'Slug duy nhất dùng trong URL.',
  sku: 'Mã SKU duy nhất của biến thể.',
  barcode: 'Mã vạch của biến thể; null nếu chưa có.',
  size: 'Kích cỡ của biến thể (S, M, L…); "default" khi sản phẩm không chia size.',
  color: 'Màu của biến thể; "default" khi sản phẩm không chia màu.',
  productId: 'ID sản phẩm (cột STRING, không bắt buộc UUID).',
  productName: 'Tên sản phẩm tại thời điểm tạo dòng (snapshot).',
  productSlug: 'Slug sản phẩm để dựng link.',
  thumbnailUrl: 'URL ảnh đại diện; chuỗi rỗng nếu không có.',
  description: 'Mô tả.',
  brand: 'Thương hiệu.',
  material: 'Chất liệu.',
  careInstructions: 'Hướng dẫn bảo quản.',
  seoTitle: 'Tiêu đề SEO; trống thì dùng tên.',
  seoDescription: 'Mô tả SEO.',
  categoryIds: 'Danh sách ID danh mục áp dụng; rỗng là mọi danh mục.',
  variantIds: 'Danh sách ID biến thể áp dụng; rỗng là mọi biến thể.',
  imageIds: 'Danh sách ID ảnh, theo thứ tự hiển thị.',
  imageStorageIds: 'Danh sách storageId của ảnh đã upload, theo thứ tự hiển thị.',
  storageId: 'Khoá file trong storage (chuỗi, không phải UUID).',
  url: 'URL truy cập file.',
  image: 'Ảnh đính kèm; null nếu không có.',
  images: 'Danh sách ảnh theo thứ tự hiển thị.',
  sortOrder: 'Thứ tự hiển thị, nhỏ đứng trước.',
  isDefault: 'Bản ghi mặc định.',
  isActive: 'Đang bật.',
  active: 'Đang bật.',
  // Orders, payments, fulfillment
  status: 'Trạng thái (giá trị trong enum).',
  reason: 'Lý do do người dùng nhập.',
  resolution: 'Ghi chú xử lý của nhân viên; null khi chưa xử lý.',
  carrier: 'Đơn vị vận chuyển.',
  trackingCode: 'Mã vận đơn của đơn vị vận chuyển.',
  estimatedDays: 'Số ngày giao dự kiến.',
  codEnabled: 'Cho phép thanh toán khi nhận hàng.',
  externalId: 'Mã giao dịch phía nhà cung cấp.',
  checkoutUrl: 'URL trang thanh toán của nhà cung cấp; chuyển khách tới đây.',
  attemptNumber: 'Lần thử thanh toán, bắt đầu từ 1.',
  manualReference: 'Mã tham chiếu do nhân viên nhập khi xác nhận thủ công.',
  reconciliation: 'Kết quả đối soát với nhà cung cấp.',
  settlementPolicy: 'Cách xử lý chênh lệch giá khi đổi hàng.',
  shippingAddress: 'Địa chỉ giao hàng tại thời điểm đặt (snapshot).',
  snapshot: 'Báo giá đã chốt lúc đặt hàng; null với đơn cũ.',
  payment: 'Thanh toán gần nhất của đơn; null nếu chưa có.',
  shipment: 'Vận đơn gần nhất; null nếu chưa có.',
  coupon: 'Mã giảm giá đã áp dụng; null nếu không có.',
  methodName: 'Tên phương thức vận chuyển tại thời điểm báo giá.',
  methodVersion: 'Phiên bản cấu hình phương thức vận chuyển đã dùng để tính phí.',
  cities: 'Tỉnh/thành áp dụng; rỗng là toàn quốc.',
  allocations: 'Phần giảm giá phân bổ cho từng dòng, cùng thứ tự với items (VND).',
  warnings: 'Cảnh báo của dòng (hết hàng, đổi giá…); rỗng nếu không có.',
  inspection: 'Kết quả kiểm tra hàng trả về.',
  evidenceIds: 'ID file bằng chứng (ảnh) khách gửi kèm.',
  from: 'Trạng thái trước.',
  to: 'Trạng thái sau.',
  ruleVersion: 'Phiên bản quy tắc đã áp dụng.',
  policyVersion: 'Phiên bản chính sách đã áp dụng.',
  // Addresses and accounts
  fullName: 'Họ tên người nhận.',
  phone: 'Số điện thoại.',
  line1: 'Địa chỉ (số nhà, đường).',
  city: 'Tỉnh/thành phố.',
  email: 'Địa chỉ email.',
  userEmail: 'Email của khách.',
  displayName: 'Tên hiển thị.',
  avatarUrl: 'URL ảnh đại diện; null nếu chưa có.',
  avatarStorageId: 'storageId của ảnh đại diện đã upload.',
  accountStatus: 'Trạng thái tài khoản.',
  emailVerified: 'Email đã xác minh.',
  hasPassword: 'Tài khoản đã đặt mật khẩu (false với tài khoản chỉ đăng nhập Google).',
  role: 'Vai trò.',
  staffRole: 'Vai trò nhân viên; null với khách.',
  locale: 'Ngôn ngữ (vi hoặc en).',
  timezone: 'Múi giờ IANA, ví dụ Asia/Ho_Chi_Minh.',
  currentPassword: 'Mật khẩu hiện tại.',
  newPassword: 'Mật khẩu mới.',
  password: 'Mật khẩu.',
  token: 'Token do API cấp.',
  refreshToken: 'Refresh token (chỉ route JWT cũ).',
  accessToken: 'Access token của nhà cung cấp OAuth.',
  idToken: 'ID token của nhà cung cấp OAuth.',
  scope: 'Quyền OAuth đã cấp.',
  accountId: 'ID tài khoản phía nhà cung cấp.',
  providerId: 'Nhà cung cấp đăng nhập (credential, google…).',
  identifier: 'Đối tượng cần xác minh (email…).',
  ipAddress: 'Địa chỉ IP của phiên.',
  userAgent: 'User-Agent của trình duyệt.',
  transactionalEmail: 'Nhận email giao dịch (đơn hàng, thanh toán).',
  marketingEmail: 'Nhận email khuyến mãi.',
  stockEmail: 'Nhận email báo còn hàng.',
  lifecycleStatus: 'Trạng thái vòng đời tài khoản.',
  // Content, support, settings
  title: 'Tiêu đề.',
  excerpt: 'Đoạn tóm tắt.',
  taxonomyIds: 'ID danh mục/tag bài viết.',
  subject: 'Tiêu đề.',
  category: 'Nhóm.',
  attachmentIds: 'ID file đính kèm.',
  internal: 'Ghi chú nội bộ, khách không thấy.',
  priority: 'Độ ưu tiên.',
  href: 'Đường dẫn khi bấm.',
  label: 'Nhãn hiển thị.',
  children: 'Mục con.',
  key: 'Khoá định danh.',
  rating: 'Số sao 1–5.',
  comment: 'Nội dung đánh giá.',
  reply: 'Phản hồi của shop; null nếu chưa có.',
  moderationStatus: 'Trạng thái kiểm duyệt.',
  verifiedPurchase: 'Người đánh giá đã mua sản phẩm.',
  logoUrl: 'URL logo.',
  supportEmail: 'Email hỗ trợ hiển thị cho khách.',
  supportPhone: 'Số điện thoại hỗ trợ.',
  defaultLocale: 'Ngôn ngữ mặc định.',
  reservationTtlSeconds: 'Thời gian giữ hàng cho đơn chưa thanh toán (giây).',
  quoteTtlSeconds: 'Thời hạn hiệu lực của báo giá checkout (giây).',
  returnWindowDays: 'Số ngày được yêu cầu trả/đổi sau khi giao.',
  downloadUrl: 'URL tải file; hết hạn sau một thời gian.',
  maxBytes: 'Dung lượng tối đa được upload (byte).',
  purpose: 'Mục đích upload, quyết định loại và giới hạn file.',
  private: 'File riêng tư, chỉ tải qua URL có ký.',
  resourceId: 'ID tài nguyên liên quan.',
  action: 'Hành động.',
  conditions: 'Điều kiện CASL giới hạn bản ghi được áp dụng.',
  inverted: 'true là luật cấm (cannot).',
  create: 'Biến thể cần tạo mới.',
  update: 'Biến thể cần cập nhật.',
  delete: 'ID biến thể cần xoá.',
  'Coupon.code': 'Mã giảm giá khách nhập, viết hoa.',
  'OrderCouponInfo.code': 'Mã giảm giá đã áp dụng.',
  'DiscountResult.code': 'Mã giảm giá đã áp dụng; null nếu giảm giá từ khuyến mãi.',
  'Coupon.value': 'Giá trị giảm: phần trăm khi type=percent, số tiền VND khi type=fixed.',
  'Promotion.value': 'Giá trị giảm: phần trăm khi type=percent, số tiền VND khi type=fixed.',
  'Auth_Verification.value': 'Giá trị cần xác minh (Better Auth).',
  'ContentEntry.body': 'Nội dung dạng danh sách block.',
  'Notification.body': 'Nội dung thông báo.',
  'SupportMessage.body': 'Nội dung tin nhắn.',
  'Notification.type': 'Mã sự kiện, ví dụ order.placed.',
  'LoginResponse.token': 'Access token JWT (route cũ).',
  'Auth_Session.token': 'Token phiên Better Auth.',
  items: 'Các dòng chi tiết.',
  'NavigationItem.children': 'Menu con.',
};
