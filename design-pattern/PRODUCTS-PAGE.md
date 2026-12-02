# Trang Sản phẩm & Thương hiệu — MID Việt Nam

Trang `../products.html` dùng style riêng tại `../products.css`, hành vi lọc trong `../script.js` và header/footer chung từ design system.

## Cấu trúc

- Banner gồm breadcrumb, H1, mô tả và CTA tải catalogue.
- Thanh lọc gồm: Tất cả, Camera AI, Định vị GPS, Cảm biến, Phần mềm, Vận tải công cộng và Smarthome.
- Grid hiện có 9 card sản phẩm và CTA thiết kế thiết bị theo yêu cầu.
- Desktop hiển thị 4 cột; màn hình trung bình 2–3 cột; mobile 1 cột.

## Hành vi lọc

- Mỗi nút dùng `data-filter`; mỗi card dùng `data-category`.
- Khi chọn bộ lọc, JavaScript cập nhật class `active`, `aria-pressed`, thuộc tính `hidden` và số lượng kết quả trong vùng `aria-live`.
- Giá trị `all` hiển thị toàn bộ sản phẩm. Một card có thể thuộc nhiều nhóm bằng cách ghi nhiều category cách nhau bằng dấu cách.
- Bộ lọc dùng button thật nên hỗ trợ Tab, Enter và Space mặc định.
- Hiệu ứng card xuất hiện được tắt khi người dùng bật `prefers-reduced-motion`.

## Card sản phẩm

- Vùng ảnh cao `200px`; nội dung dùng category `12px`, tên `21px`, mô tả `14px`.
- Tag kỹ thuật nằm phía trên hai CTA “Chi tiết” và “Báo giá”.
- Card dùng flex column để CTA luôn cân hàng dù độ dài mô tả khác nhau.
- Placeholder `[Ảnh sản phẩm]` phải thay bằng ảnh thật cùng tỷ lệ, nền và góc chụp.

## Dữ liệu cần xác nhận

- Tên thương mại, model, mô tả và category của từng sản phẩm.
- TCVN 13396, QCVN 31, Nghị định 319 và phạm vi áp dụng.
- Tính năng 5G eSIM, API, lưu trữ và khả năng tích hợp.
- Giá, chính sách báo giá, catalogue và URL trang chi tiết.
- MID Home Hub hiện là sản phẩm demo để hoàn thiện nhóm Smarthome; phải thay bằng sản phẩm thực tế đã duyệt.
