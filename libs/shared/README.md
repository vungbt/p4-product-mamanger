# @p4/shared

Types dùng chung giữa `apps/api` và `apps/web`.

```typescript
import type {
  Product,
  User,
  Order,
  ApiSuccess,
  ApiPaginatedSuccess,
  PaginationMeta,
} from '@p4/shared';
```

API response: `ApiSuccess<T>` / `ApiPaginatedSuccess<T>` — xem `apps/api/README.md`.

## State transitions

`TRANSITIONS` là nguồn duy nhất cho các bước chuyển trạng thái hợp lệ của
`order`, `payment`, `shipment`, `return`, `refund`, `exchange`, `product`,
`content` và `job` (kiểu khoá: `LifecycleStates`).

- API kiểm tra bằng `assertTransition(kind, from, to)` trong
  `apps/api/src/shared/commerce/transitions.ts` và trả 409
  `invalid_state_transition` khi sai.
- Web chỉ dùng graph để hiện các action hợp lệ; API vẫn có guard riêng (version,
  quyền, tracking code, thanh toán…), nên UI vẫn phải xử lý lỗi 409.

```typescript
import { TRANSITIONS } from '@p4/shared';

const nextStates = TRANSITIONS.shipment[shipment.fulfillmentStatus];
```

Không khai báo lại graph trong app. Đổi graph là đổi contract: cập nhật
`CONTRACT_VERSION` trong `apps/api/src/shared/commerce/contracts.ts` và
`documents/p4/api/STATES.md`.
