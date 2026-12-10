# Nghiệm thu — FE-10 · Process center và kết nối realtime

[Task nguồn](../../../documents/p4/frontend/fe-10.md) · [Spec](../spec.md)

- [x] AC-001 (FR-001) — Dùng @p4/realtime/browser + @p4/processes/browser; kết nối theo token và dọn khi logout.
- [x] AC-002 (FR-002) — Progress/version không lùi; reconnect replay + polling fallback, cancel, lỗi từng item và download hết hạn.
- [x] AC-003 (FR-003) — Dùng được từ màn import, export và upload batch mà không viết lại logic theo dõi.
- [x] AC-004 (FR-004) — File đã hết hạn hiển thị rõ, không hiện nút tải bị lỗi.

## Ca kiểm thử theo contract

- [x] API-01 `GET /api/processes` · Seed đủ hai trang; đổi trang, sort, tìm kiếm và kiểm tra tham số, dữ liệu và tổng số từ server.
- [x] API-02 `GET /api/processes/{id}` · Hiển thị dữ liệu từ response 200 và trạng thái tải/lỗi. ID/slug không tồn tại hiện trạng thái 404.
- [x] API-03 `GET /api/processes/{id}/items` · Seed đủ hai trang; đổi trang, sort, tìm kiếm và kiểm tra tham số, dữ liệu và tổng số từ server. ID/slug không tồn tại hiện trạng thái 404.
- [x] API-04 `POST /api/processes/{id}/cancel` · Thao tác hợp lệ phản ánh kết quả server; lỗi giữ dữ liệu nhập và hiện thông báo phù hợp. Gửi version cũ, xử lý 409 và tải snapshot mới.

## Kịch bản kiểm tra luồng

- [x] E2E-01 Bắt đầu job, ngắt kết nối rồi reconnect với offset cuối. Cập nhật replay không lặp và version cũ không ghi đè snapshot; khi socket không dùng được, polling vẫn thấy trạng thái cuối.

## Bằng chứng

| AC | Môi trường và dữ liệu | Kết quả | Bằng chứng |
| --- | --- | --- | --- |
| AC-001…004, API-01…04, E2E-01 | API + worker local, Postgres dev, export categories/products, import categories 3 dòng | Đạt | [FE-10 · Kết quả thực hiện](../../../documents/p4/frontend/fe-10.md#kết-quả-thực-hiện) |
