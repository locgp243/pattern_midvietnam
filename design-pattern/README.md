# Design system — MID Việt Nam

Tài liệu này là nguồn quy chuẩn giao diện chung cho toàn dự án. Trang demo áp dụng trực tiếp các token và quy tắc bên dưới tại `../index.html` và `../styles.css`.

## 1. Nguyên tắc

- Giao diện sáng, rõ ràng, có khả năng mở rộng cho website doanh nghiệp nhiều trang.
- Xanh sáng dùng cho hành động và trạng thái đang chọn; xanh đậm dùng cho nền thương hiệu và tiêu đề.
- Không thu nhỏ chữ để cố nhét nội dung. Khi chiều rộng không đủ, chuyển sang bố cục responsive.
- Mỗi khu vực có một thông điệp chính và một hành động chính.
- Các trang mới phải dùng token chung, không tự tạo thêm cỡ chữ hoặc khoảng cách gần giống.

## 2. Font chữ

Font chính dùng cho toàn giao diện:

```css
font-family: Inter, "Segoe UI", Arial, Helvetica, sans-serif;
```

`Inter` được ưu tiên khi dự án có file font. Các font còn lại giúp trang demo chạy độc lập.

| Kiểu | Cỡ chữ | Line-height | Weight | Dùng cho |
| --- | ---: | ---: | ---: | --- |
| Display | `clamp(40px, 4.5vw, 68px)` | `1.08` | `700` | Tiêu đề hero |
| H1 | `clamp(36px, 4vw, 56px)` | `1.12` | `700` | Tiêu đề trang |
| H2 | `clamp(28px, 3vw, 42px)` | `1.18` | `700` | Tiêu đề section |
| H3 | `20px` | `1.3` | `700` | Tiêu đề card lớn |
| H4 | `16px` | `1.4` | `700` | Tiêu đề card nhỏ |
| Body large | `18px` | `1.65` | `400` | Mở đầu nội dung |
| Body | `16px` | `1.6` | `400` | Nội dung mặc định |
| Body small | `14px` | `1.55` | `400` | Mô tả phụ |
| Navigation | `15px` | `1.2` | `500` | Menu header desktop |
| Button | `14px` | `1.2` | `700` | Nút hành động |
| Label | `12px` | `1.3` | `700` | Eyebrow, nhãn viết hoa |
| Utility | `13px` | `1.3` | `500` | Top header |

- Tiêu đề dùng màu `--navy` và letter-spacing từ `-0.03em` đến `-0.015em`.
- Nội dung dài dùng màu `--ink`; mô tả phụ dùng `--muted`.
- Không dùng chữ nhỏ hơn `12px`, ngoại trừ chú thích không mang thông tin chính.
- Nav desktop luôn giữ `15px`; khi thiếu chỗ phải chuyển sang menu mobile.

## 3. Màu sắc

| Token | Giá trị | Dùng cho |
| --- | --- | --- |
| `--blue` | `#075db5` | CTA, liên kết, trạng thái chọn |
| `--blue-bright` | `#0d66c2` | Hover, đồ họa kỹ thuật |
| `--navy` | `#0b2545` | Tiêu đề, nền top header |
| `--ink` | `#0f172a` | Nội dung chính |
| `--muted` | `#475569` | Nội dung phụ |
| `--surface` | `#f5f8fc` | Nền section xen kẽ |
| `--line` | `#d6e0eb` | Viền và đường phân cách |
| `--white` | `#ffffff` | Nền card, chữ trên nền đậm |
| `--success` | `#0ca76d` | Trạng thái hoạt động |

## 4. Khoảng cách và kích thước

Thang khoảng cách: `4 / 8 / 12 / 16 / 20 / 24 / 32 / 40 / 48 / 64 / 80 / 96px`.

| Thành phần | Quy chuẩn |
| --- | --- |
| Container nội dung | Tối đa `1280px`, padding ngang desktop `48px` |
| Container header | Tối đa `1520px`, padding ngang `32px` |
| Section desktop | Padding dọc `80–96px` |
| Section tablet | Padding dọc `64px` |
| Section mobile | Padding dọc `48px` |
| Khoảng cách card | `16–24px` |
| Card padding | `24–32px` |
| Nút tiêu chuẩn | Cao tối thiểu `44px` |
| Vùng chạm mobile | Tối thiểu `44 × 44px` |

## 5. Bo góc, viền và bóng

| Token | Giá trị | Dùng cho |
| --- | --- | --- |
| `--radius-sm` | `8px` | Tag, input nhỏ |
| `--radius-md` | `12px` | Button, card nhỏ |
| `--radius-lg` | `16px` | Card chính |
| `--radius-pill` | `999px` | Header, pill CTA |
| `--shadow-sm` | `0 4px 16px rgba(16,43,83,.08)` | Card nổi nhẹ |
| `--shadow-md` | `0 12px 32px rgba(16,43,83,.14)` | Dropdown, sticky header |

Viền mặc định là `1px solid var(--line)`. Focus bàn phím dùng outline xanh `2px`, offset `3–4px`.

## 6. Button và liên kết

- Primary: nền `--blue`, chữ trắng, cao tối thiểu `44px`, padding ngang `18–24px`.
- Secondary: nền trắng, chữ `--navy`, viền `--line`.
- Pill CTA: bo tròn `999px`, weight `700`.
- Hover không làm thay đổi kích thước layout.
- Link trong nội dung dùng `--blue`; link nav đổi xanh khi active hoặc hover.

## 7. Header

### Top header

- Nền `--navy`, chữ trắng, cỡ `13px`, chiều cao tối thiểu `34px`.
- Trái: hotline và email. Phải: hồ sơ năng lực, tuyển dụng, đăng nhập và ngôn ngữ.
- Nút ngôn ngữ nằm tại top header, hiển thị cờ Việt Nam và `VI`.

### Main header

- Thanh trắng phẳng, có đường phân cách mảnh và trạng thái sticky rõ ràng.
- Chia ba vùng: **logo | navigation | CTA**.
- Desktop: `220px minmax(0, 1fr) 170px`, khoảng cách cột `16px`.
- Logo dùng `img/logo.webp`, cao `52px`; không thêm chữ HTML bên cạnh.
- Nav cỡ `15px`, weight `500`, khoảng cách mục `14–20px`. Mục active màu xanh, weight `700`.
- CTA “Nhận tư vấn & báo giá” ở cột riêng, cỡ `15px`, cao tối thiểu `48px`, radius `8px`.
- Dưới `1240px`, nav chuyển thành menu ba gạch. Không giảm cỡ chữ để cố giữ một hàng.
- Khi cuộn quá `24px`, thanh dùng nền trắng mờ và `backdrop-filter`.

## 8. Card, section và lưới

- Card nền trắng, viền `--line`, bo góc `16px`, padding `24–32px`.
- Section xen kẽ nền trắng và `--surface`.
- Lưới desktop thường dùng 3 cột; tablet 2 cột; mobile 1 cột.
- Tiêu đề section gồm eyebrow, H2 và liên kết phụ; eyebrow cách H2 `12px`.
- Không đặt quá một CTA chính trong cùng một card.

## 9. Responsive

| Breakpoint | Hành vi |
| --- | --- |
| Trên `1240px` | Header ba vùng, nav đầy đủ |
| `769–1240px` | Menu ba gạch, logo và CTA giữ trên header |
| Tối đa `768px` | Lưới 1–2 cột, giảm padding section |
| Tối đa `580px` | Lưới 1 cột, vùng chạm vẫn tối thiểu 44px |

## 10. Accessibility và hành vi

- Mọi ảnh có `alt`; logo liên kết về đầu trang.
- Dùng `:focus-visible` cho điều hướng bàn phím.
- Menu và dropdown cập nhật `aria-expanded`.
- Nhấn `Escape` đóng menu và dropdown ngôn ngữ.
- Anchor section dùng `scroll-margin-top` để không bị sticky header che.
- Tôn trọng `prefers-reduced-motion` nếu bổ sung animation lớn.

## 11. Quy tắc triển khai

- Dùng token CSS thay vì nhập lại màu, radius hoặc shadow rời rạc.
- Trang mới tái sử dụng `.container`, `.section`, `.section-heading`, `.button`, `.eyebrow`.
- Nội dung demo phải được thay bằng dữ liệu đã duyệt trước khi phát hành.
- Hồ sơ năng lực, tuyển dụng và đăng nhập hiện dẫn đến phần liên hệ vì chưa có trang riêng.

## 12. Banner và cụm nội dung đầu trang

- Banner dùng nền xanh `#116edf` kết hợp pattern chấm nhỏ. Desktop chia hai cột gần cân bằng: nội dung bên trái và dashboard minh họa bên phải.
- H1 banner dùng `clamp(44px, 4.5vw, 66px)`, line-height `1.02`; mô tả dùng `18px`, line-height `1.55`.
- Hai CTA gồm nút trắng chính “Nhận tư vấn giải pháp” và nút viền trắng “Về MID Việt Nam”.
- Dashboard là hình minh họa UI, dùng dữ liệu placeholder `[số]`; không trình bày các số chưa được xác thực như dữ liệu thật.
- Ba thẻ năng lực đặt chồng lên cạnh dưới banner, đánh số `01–03`, dùng card trắng và shadow nhẹ.
- Sau ba thẻ là “Đối tác chiến lược”, rồi “Sản phẩm & Thương hiệu”; cả hai dùng lưới 6 cột trên desktop, 2–3 cột trên màn hình nhỏ.

### Note về tài sản và nội dung

- Thư mục `img` hiện chỉ có logo MID. Wordmark đối tác và thiết bị trong cụm đầu trang đang được dựng bằng chữ/CSS để giữ bố cục demo độc lập.
- Trước khi phát hành, phải thay các wordmark bằng file SVG/PNG chính thức do đối tác cung cấp và thay minh họa CSS bằng ảnh sản phẩm đã duyệt.
- Tên đối tác, thương hiệu, chứng nhận ISO, số chi nhánh, hotline và nội dung năng lực phải được phía MID xác nhận trước khi xuất bản.
- Logo đối tác phải giữ đúng tỷ lệ, vùng an toàn, màu thương hiệu; không tự ý kéo giãn hoặc đổi màu.
- Ảnh sản phẩm nên dùng nền trong suốt, cùng góc chụp và chiều cao thị giác để các card cân bằng.

## 13. Quy chuẩn từng section trang chủ

Tất cả section dưới đây dùng chung container `1160px`, H2 theo thang `32–48px`, body `16px`, card radius `16–22px` và khoảng cách section desktop `96px`.

### 13.1. Hệ sinh thái thành viên

- Eyebrow: `HỆ SINH THÁI MID`; tiêu đề H2 và link xem thành viên nằm cùng hàng trên desktop.
- Nội dung chia hai vùng: card công ty mẹ màu navy bên trái và lưới công ty thành viên bên phải.
- Công ty thành viên dùng nhãn chức năng, H3 `20px` và mô tả `14px`.
- Trên tablet chuyển card công ty mẹ lên trên; mobile chuyển lưới thành một cột.
- Cần xác nhận tên pháp lý, vai trò và mô tả chính thức của từng công ty thành viên.

### 13.2. Số liệu nổi bật

- Dải nền navy có pattern chấm, gồm bốn chỉ số bằng nhau.
- Số dùng `46px/700`; nhãn dùng `15px`. Mobile hiển thị lưới hai cột.
- Các số `9+`, `15.000+`, `40.000+`, `10` là nội dung demo và phải có nguồn nội bộ trước khi phát hành.

### 13.3. Giải pháp

- Nền section dùng `--surface`; header gồm eyebrow, H2 và link “Tất cả giải pháp”.
- Bố cục desktop gồm một card chủ lực lớn và hai card giải pháp phụ xếp dọc.
- Card chủ lực có nền xanh, pattern chấm, H3 `32px`; card phụ nền trắng, H3 `23px`.
- Nội dung liên quan Nghị định 319 phải được bộ phận pháp lý hoặc sản phẩm xác nhận.

### 13.4. Sản phẩm tiêu biểu

- Lưới ba card đồng chiều cao; mỗi card gồm vùng ảnh `200px` và vùng nội dung tối thiểu `150px`.
- Category dùng `12px/700`, tên sản phẩm dùng `22px/700`, mô tả dùng `14px`.
- Placeholder `[Ảnh sản phẩm]` phải được thay bằng ảnh chính thức cùng tỷ lệ và nền trước khi xuất bản.
- Tên tiêu chuẩn `TCVN 13396`, `QCVN 31` và phạm vi áp dụng cần được kiểm tra.

### 13.5. Gia công và dịch vụ

- Section nền xanh toàn chiều rộng, chia hai cột: thông điệp và lưới sáu năng lực.
- H2 trắng theo thang chung; mô tả `16px`; CTA trắng cao tối thiểu `44px`.
- Mỗi năng lực ghi rõ đơn vị phụ trách ở dòng phụ để thể hiện mô hình hệ sinh thái.
- Cần bổ sung đường dẫn tới hồ sơ năng lực hoặc trang dịch vụ khi có.

### 13.6. Vì sao chọn MID và mạng lưới

- Bên trái là lưới lợi thế cạnh tranh; bên phải là card mạng lưới navy.
- Card lợi thế dùng H3 `18px`, mô tả `14px`; card mạng lưới nhấn số lớn `60px`.
- Dòng khách hàng chỉ dùng wordmark chữ trong demo. Khi phát hành phải có quyền sử dụng logo hoặc tên thương hiệu.
- Các tuyên bố eSIM từ 2022, chứng nhận, số chi nhánh và địa bàn cần được xác nhận.

### 13.7. Tin tức

- Nền `--surface`, lưới ba bài viết. Card gồm ảnh `180px`, category, tiêu đề và ngày đăng.
- Tiêu đề bài viết dùng `18px/700`; ngày dùng `13px` và thẻ HTML `time`.
- Placeholder ảnh, tiêu đề và ngày phải được lấy từ CMS hoặc dữ liệu thật.

### 13.8. CTA tư vấn

- Banner navy bo góc `22px`, pattern chấm, gồm thông điệp bên trái và một CTA trắng bên phải.
- H2 theo thang `32–48px`; hotline dùng body `16px`; nút tối thiểu `205px × 44px` trên desktop.
- Hotline và email nhận yêu cầu phải được kiểm tra trước khi đưa website lên môi trường thật.

## 14. Footer

### Cấu trúc

- Footer nền navy đậm `#071831`, có họa tiết đường mạch điện mờ để liên kết với lĩnh vực công nghệ.
- Desktop chia bốn cột: **thông tin công ty | công ty thành viên | khám phá | hỗ trợ & chính sách**.
- Cột công ty dùng logo `img/logo.webp`, tên pháp lý, số đăng ký kinh doanh, email, hotline và địa chỉ.
- Dòng cuối gồm copyright bên trái; badge Bộ Công Thương và các mạng xã hội bên phải.
- Nút tròn về đầu trang đặt ở góc phải trên của footer.

### Typography và khoảng cách

- Footer padding trên `64px`; khoảng cách cột `54px`; đường phân cách nằm trước dòng copyright.
- Tiêu đề cột dùng `16px/700`; tên công ty `17px/700`; nội dung và link dùng `14px`, line-height khoảng `1.5`.
- Logo cao `72px` trên desktop và `62px` trên mobile.
- Link có hover trắng và underline; focus tiếp tục dùng quy chuẩn focus chung của dự án.

### Responsive

- Dưới `1000px`, footer chuyển thành hai cột; khối công ty chiếm hai hàng để giữ thông tin dễ đọc.
- Dưới `650px`, toàn bộ footer chuyển thành một cột; copyright, badge và social xếp dọc.

### Note dữ liệu và tài sản

- Số ĐKKD, tên pháp lý, địa chỉ, email và hotline trong demo phải được đối chiếu hồ sơ doanh nghiệp trước khi phát hành.
- Badge “Đã thông báo Bộ Công Thương” hiện là minh họa CSS. Phải thay bằng badge và liên kết xác thực chính thức sau khi website hoàn tất thủ tục.
- Các biểu tượng Facebook, Zalo và YouTube hiện là minh họa; phải thay bằng SVG chính thức và URL tài khoản thật.
- Các trang câu hỏi thường gặp, API, bảo hành, giao hàng, thanh toán, bảo mật và khiếu nại hiện dẫn về phần liên hệ; cần tạo URL riêng khi nội dung sẵn sàng.
- Chỉ hiển thị tên đối tác, chứng nhận và thông tin pháp lý đã được MID phê duyệt.
