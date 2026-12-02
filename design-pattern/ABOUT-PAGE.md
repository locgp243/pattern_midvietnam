# Trang Giới thiệu — MID Việt Nam

## Cập nhật Transport Journey

Timeline dạng lưới cũ đã được thay tại đúng vị trí bằng `Transport Journey — Hành trình phát triển`. Component giữ nguyên tám mốc mẫu 2017–2026 từ giao diện hiện tại theo yêu cầu chủ dự án.

- Desktop: SVG road chữ S, card xen kẽ hai bên.
- Mobile: road riêng bên trái, card một cột bên phải.
- Truck bám SVG path theo scroll bằng `getPointAtLength()` và xoay theo tiếp tuyến.
- Road progress, trạng thái `visited`/`active`, resize và initial-load-in-section được xử lý trong `script.js`.
- Không JavaScript và reduced motion vẫn hiển thị toàn bộ nội dung lịch sử.
- Dữ liệu mốc hiện là dữ liệu demo do chủ dự án yêu cầu giữ lại; cần xác minh trước production.

Tài liệu này mô tả cấu trúc, style và dữ liệu của `../about.html`. Trang sử dụng chung `../styles.css`, `../script.js`, header và footer với trang chủ; `../about.css` chỉ chứa layout dành riêng cho nội dung giới thiệu.

## Nguyên tắc dùng chung

- Tuân thủ toàn bộ token trong `README.md`: font, màu, thang chữ, khoảng cách, radius, shadow và breakpoint.
- Container nội dung tối đa `1160px`; section desktop cách dọc `96px`.
- H2 dùng `clamp(34px, 3.4vw, 48px)`, line-height `1.12`, màu navy.
- Body dùng `16px`, line-height `1.6–1.7`; mô tả phụ dùng `14px`.
- Header và footer phải được giữ đồng bộ với trang chủ khi thay đổi cấu trúc hoặc nội dung.

## 1. Banner giới thiệu

- Nền xanh có pattern chấm, breadcrumb `Trang chủ / Giới thiệu`, H1 và đoạn mô tả.
- H1 dùng `clamp(42px, 4.2vw, 60px)`; đoạn mở đầu `19px` trên desktop, `16px` trên mobile.
- Nội dung giới thiệu năm thành lập và mô hình hệ sinh thái cần được xác nhận trước khi phát hành.

## 2. Câu chuyện MID

- Bố cục hai cột: câu chuyện bên trái và ảnh trụ sở/nhà máy bên phải.
- Hai đoạn văn mô tả giai đoạn 2017 và bước hoàn thiện mô hình năm 2025.
- Vùng `[Ảnh trụ sở / nhà máy MID]` là placeholder; thay bằng ảnh thật tối thiểu 1200px chiều ngang, có quyền sử dụng và alt phù hợp.
- Tablet/mobile chuyển thành một cột, nội dung luôn đứng trước ảnh.

## 3. Tầm nhìn, sứ mệnh và giá trị cốt lõi

- Lưới ba card cùng hàng. Card Tầm nhìn dùng nền navy; hai card còn lại nền trắng trên section `--surface`.
- Tiêu đề card dùng `22px`; nội dung chính `17px`; mô tả giá trị `14px`.
- Nội dung tuyên bố thương hiệu phải được Ban điều hành duyệt.

## 4. Cơ cấu tổ chức

- MID Việt Nam là node gốc màu navy; năm đơn vị chức năng nằm ở hàng dưới.
- Đường nối dùng `#cad9ec`, chỉ hiển thị trên desktop. Tablet/mobile bỏ đường nối để tránh rối bố cục.
- Tên pháp lý, phạm vi trách nhiệm và số chi nhánh phải được cập nhật theo cơ cấu thật.
- Sơ đồ mô tả chức năng, không thay thế sơ đồ pháp nhân hoặc tài liệu quản trị nội bộ.

## 5. Hành trình phát triển

- Lưới card theo năm, desktop 5 cột, tablet 3 cột, mobile 1–2 cột.
- Năm dùng `30px/800`, màu xanh; card có viền xanh phía trên.
- Các mốc 2017–2026 hiện là nội dung demo dựa trên brief thiết kế. Cần kiểm tra ngày, sản phẩm, chứng nhận, đối tác và chi nhánh trước khi công bố.
- Không đưa mốc tương lai thành thành tựu đã hoàn thành nếu chưa có xác nhận.

## 6. Tiêu chuẩn và chứng nhận

- Header section gồm eyebrow, H2 và CTA tải hồ sơ năng lực.
- Lưới ba card: ISO 9001:2015, TCVN 13396 và QCVN 31.
- Vùng `[Ảnh chứng nhận]` là placeholder; thay bằng bản scan rõ nét đã che thông tin nhạy cảm nếu cần.
- CTA tải hồ sơ hiện dẫn đến phần liên hệ. Khi có PDF chính thức, cập nhật `href`, tên file, dung lượng và thuộc tính tải xuống.
- Phạm vi áp dụng và tình trạng hiệu lực của chứng nhận phải được bộ phận chất lượng xác nhận.

## 7. CTA tư vấn

- Dùng lại component CTA của trang chủ để giữ trải nghiệm đồng nhất.
- Hotline, email nhận yêu cầu và SLA phản hồi phải được kiểm tra trước khi phát hành.

## 8. Header và footer dùng chung

- Nav `Giới thiệu` có `aria-current="page"`; các link còn lại trỏ về section tương ứng của `index.html`.
- Logo header/footer trỏ về `index.html`.
- Footer giữ nguyên bốn cột, thông tin pháp lý, badge minh họa và social như trang chủ.
- Khi dự án chuyển sang template engine hoặc framework, tách header và footer thành component dùng chung để tránh sửa lặp ở nhiều file HTML.

## 9. Dữ liệu và tài sản cần bổ sung

- Ảnh trụ sở hoặc nhà máy MID.
- Ảnh/bản scan chứng nhận còn hiệu lực.
- File hồ sơ năng lực 2026 đã duyệt.
- URL trang công ty thành viên, tuyển dụng, chính sách và mạng xã hội.
- Nội dung pháp lý, timeline và mô tả cơ cấu đã được phê duyệt.
