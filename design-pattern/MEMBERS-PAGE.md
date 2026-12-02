# Trang Công ty thành viên — MID Việt Nam

Tài liệu mô tả `../members.html` và `../members.css`. Trang dùng chung `styles.css`, `script.js`, header, footer và toàn bộ token với trang chủ.

## Quy chuẩn chung

- Container `1160px`; section desktop cách dọc `96px`.
- H1 `42–60px`; H2 đơn vị `36–50px`; body `16px`; nội dung card `13–14px`.
- Màu xanh chính dùng cho nhãn đơn vị và CTA; navy dùng cho vai trò công ty mẹ.
- Card bo góc `14–22px`, không dùng bóng mạnh trong các lưới thông tin.
- Mỗi đơn vị có cùng cấu trúc để trang dễ mở rộng và so sánh.

## 1. Banner Công ty thành viên

- Gồm breadcrumb, H1, mô tả mô hình chuyên trách và bốn anchor điều hướng nhanh.
- Anchor dẫn đến MID Factory, MID Software, MID Care và Kinh doanh khu vực.
- H1 và khoảng cách dùng cùng pattern với banner trang Giới thiệu.
- Nội dung về quyền điều hành và kiểm soát phải được MID xác nhận.

## 2. Vai trò MID Việt Nam

- Card navy chia hai vùng: thông điệp công ty mẹ và danh sách năm chức năng quản trị.
- Chức năng gồm chiến lược, tài chính, chất lượng, thương hiệu và nhân sự.
- Tablet chuyển phần chức năng thành ba cột; mobile một hoặc hai cột.
- Danh sách này mô tả vai trò vận hành, không thay thế tài liệu quản trị pháp nhân.

## 3. Pattern đơn vị thành viên

MID Factory, MID Software và MID Care dùng chung cấu trúc:

1. Nhãn lĩnh vực `11px/800`.
2. Tên đơn vị H2 `36–50px`.
3. Mô tả mở đầu `16px`, line-height `1.7`.
4. Lưới bốn năng lực, hai cột trên desktop và một cột trên mobile.
5. CTA và thông tin đầu mối.
6. Ảnh đơn vị ở cột đối diện.

Các section xen kẽ vị trí ảnh và nội dung để tạo nhịp thị giác, nhưng thứ tự đọc trên mobile luôn là nội dung trước ảnh.

### MID Factory

- Nội dung: R&D phần cứng, thu mua linh kiện, SMT & lắp ráp, QC/QA.
- Placeholder `[Ảnh MID Factory]` phải thay bằng ảnh nhà máy hoặc dây chuyền đã duyệt.
- Năm thành lập, phạm vi gia công và ISO 9001:2015 cần được bộ phận chất lượng xác nhận.
- CTA cần trỏ tới trang dịch vụ SMT hoặc biểu mẫu báo giá khi có.

### MID Software

- Nội dung: mSOFT, web & mobile, hạ tầng máy chủ, gia công phần mềm.
- Placeholder `[Ảnh MID Software]` nên thay bằng ảnh đội ngũ, trung tâm vận hành hoặc dashboard thật đã ẩn dữ liệu nhạy cảm.
- Mô tả về lưu trữ, bảo mật và hạ tầng phải khớp phạm vi dịch vụ thực tế.

### MID Care

- Nội dung: tổng đài 24/7, điều phối kỹ thuật, lắp đặt & bảo hành, chăm sóc khách hàng.
- Hotline dùng liên kết `tel:`; email và số đầu mối phải cập nhật khi có dữ liệu chính thức.
- Placeholder `[Ảnh MID Care]` nên dùng ảnh tổng đài hoặc đội kỹ thuật.

## 4. Kinh doanh khu vực

- Section nền `--surface`, gồm TDC, MID Mekong, Hà Nội, Tây Nguyên và Miền Đông.
- Desktop hiển thị bốn cột; tablet hai cột; mobile một cột.
- Tên vùng dùng `13px/700` màu xanh; H3 `20px`; mô tả `14px`.
- Phạm vi TDC đang có ghi chú `[cần xác nhận]`; không phát hành nguyên placeholder này.
- Danh sách tỉnh, địa chỉ, phạm vi phụ trách và số chi nhánh phải đối chiếu dữ liệu vận hành mới nhất.

## 5. CTA kết nối

- Dùng lại contact banner của trang chủ với nội dung chuyển yêu cầu đến đúng đơn vị thành viên.
- Email nhận yêu cầu và quy trình phân phối lead cần được xác nhận.

## 6. Header và footer dùng chung

- Nav `Thành viên` có `aria-current="page"`.
- Header trỏ Trang chủ và Giới thiệu sang `index.html`, `about.html`; các mục sản phẩm/dịch vụ trỏ về section trang chủ.
- Footer liên kết trực tiếp đến anchor của từng đơn vị trên trang này.
- Khi chuyển sang framework, header và footer cần được tách thành component dùng chung.

## 7. Dữ liệu và tài sản cần bổ sung

- Ảnh MID Factory, MID Software và MID Care.
- Email, số điện thoại và người phụ trách của từng đơn vị.
- Trang chi tiết dịch vụ SMT, phần mềm và tổng đài.
- Địa chỉ đầy đủ của toàn bộ chi nhánh.
- Tên pháp lý, phạm vi hoạt động và mô tả đã được Ban điều hành duyệt.
