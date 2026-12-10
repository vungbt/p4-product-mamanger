# Tasks — FE-10

- [x] T001 Xác nhận phụ thuộc của [FE-10](../../documents/p4/frontend/fe-10.md) và rà [plan](plan.md).
- [x] T002 (FR-001) — Dùng @p4/realtime/browser + @p4/processes/browser; kết nối theo token và dọn khi logout.
- [x] T003 (FR-002) — Progress/version không lùi; reconnect replay + polling fallback, cancel, lỗi từng item và download hết hạn.
- [x] T004 (FR-003) — Dùng được từ màn import, export và upload batch mà không viết lại logic theo dõi.
- [x] T005 (FR-004) — File đã hết hạn hiển thị rõ, không hiện nút tải bị lỗi.
- [x] T006 Chạy [nghiệm thu](checklists/acceptance.md) và ghi bằng chứng vào task nguồn.

## Việc tích hợp theo contract

- [x] T007 Nối query/SDK cho `GET /api/processes`, `GET /api/processes/{id}`, `GET /api/processes/{id}/items`. Kiểm tra trạng thái tải, lỗi, dữ liệu rỗng và URL khi có query list.
- [x] T008 Nối form hoặc action cho `POST /api/processes/{id}/cancel`. Áp dụng quyền, pending và đồng bộ snapshot theo plan.
- [x] T009 Tái sử dụng các operation ghi là **Dùng từ** trong plan. Kiểm tra wiring và dữ liệu trên màn này.
