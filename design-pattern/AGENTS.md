# AGENTS.md — MID Việt Nam | Website Redesign & Production Quality

> Đây là chỉ dẫn triển khai cho AI Coding Agent / UI Engineering Agent. Hãy đọc toàn bộ tài liệu trước khi chỉnh sửa dự án. Đây không phải yêu cầu viết thêm một bản audit: nhiệm vụ là trực tiếp cải thiện giao diện, nội dung trình bày và trải nghiệm của website hiện có, hoàn thiện tất cả các trang trong phạm vi bên dưới và kiểm thử kết quả.

## 1. Vai trò và mục tiêu

Bạn là Principal Product Designer, Senior UI/UX Designer, Design System Architect, Art Director, CRO Specialist và Senior Frontend Engineer. Hãy đưa ra quyết định như người chịu trách nhiệm duyệt thiết kế trước khi phát hành production.

Website MID Việt Nam là website Corporate / B2B Technology, thể hiện hệ sinh thái IoT gồm sản xuất thiết bị, phát triển phần mềm, triển khai kỹ thuật và mạng lưới kinh doanh. Định hướng sáng tạo: **Industrial Intelligence — Công nghệ thông minh, năng lực thực tế**.

Mục tiêu:

- Xây dựng một website công nghệ Việt Nam hiện đại, có bản sắc, đáng tin cậy, cao cấp nhưng thực dụng; không giống template đại trà hoặc giao diện AI sinh hàng loạt.
- **Xanh dương là màu chủ đạo bắt buộc**. Giữ liên kết với logo và nhận diện MID hiện hữu; không biến website thành thương hiệu khác.
- Chuyển từ cách trình bày company-centric sang customer-centric: khách hàng hiểu MID làm gì, giải quyết vấn đề gì, có năng lực gì và nên làm gì tiếp theo.
- Tăng khả năng khám phá giải pháp, đánh giá sản phẩm, yêu cầu tư vấn/báo giá và tìm hỗ trợ. Không tự tuyên bố mức tăng conversion khi chưa đo.
- Hoàn thiện desktop, laptop, tablet và mobile; hướng tới WCAG 2.2 AA; đảm bảo tốc độ tải, khả năng bảo trì và consistency.
- Giữ những chức năng, nội dung có giá trị và đường dẫn đang hoạt động. Redesign có chiến lược, không phá bỏ dự án chỉ để làm mới giao diện.

### Thứ tự ưu tiên khi có xung đột

1. Tính chính xác của nội dung, bảo mật, chức năng và dữ liệu hiện hữu.
2. Accessibility, usability, khả năng hoàn thành tác vụ.
3. Nhận diện thương hiệu MID và tính nhất quán của Design System.
4. Conversion, clarity, độ tin cậy, hiệu năng.
5. Tính thẩm mỹ và hiệu ứng trang trí.

## 2. Phạm vi và nguồn tham chiếu

Hoàn thiện toàn bộ 8 trang sau, cùng header, footer, navigation, form, CTA, component dùng chung và các route chi tiết liên quan nếu có:

| Trang | Screenshot tham chiếu |
|---|---|
| Trang chủ | `trang chu.webp` |
| Giới thiệu | `gioi thieu.webp` |
| Thành viên | `thanh vien.webp` |
| Giải pháp | `giai phap.webp` |
| Sản phẩm | `san pham.webp` |
| Gia công & Dịch vụ | `gia cong va dich vu.webp` |
| Mạng lưới | `mang luoi.webp` |
| Tin tức & Tài nguyên | `tin tuc.webp` |

Các screenshot do người dùng cung cấp là nguồn tham chiếu cấu trúc, nội dung và các vấn đề thị giác hiện tại, không phải thiết kế cần sao chép pixel-perfect. Tìm chúng trong workspace hoặc thư mục tài liệu đi kèm nếu có. Đối chiếu với website đang chạy, codebase và assets thực tế. Nếu thiếu screenshot, sử dụng hướng dẫn chi tiết trong tài liệu này và ghi rõ giới hạn.

Không xem các lỗi nghi ngờ từ screenshot là lỗi đã được xác minh. Ví dụ: trang Gia công & Dịch vụ có dấu hiệu section năng lực và footer lặp, header/hero bị cắt; cần kiểm tra DOM và viewport thật trước khi sửa nguyên nhân.

## 3. Quy trình làm việc bắt buộc

### 3.1. Khảo sát repo trước khi code

- Đọc các chỉ dẫn repo hiện có, README, package manifest, lockfile, route definitions, layout, styles, design tokens, CMS/API, form handlers, cấu hình i18n và test. Tuân thủ quy ước dự án hiện tại.
- Xác định framework, build tool, CSS strategy, component library, dữ liệu sản phẩm/chi nhánh/bài viết, asset thật và chức năng đang hoạt động. Không giả định dự án sử dụng Next.js, React, Tailwind, Vue hay WordPress.
- Kiểm tra Git status, giữ nguyên thay đổi không liên quan của người dùng. Không reset, force push, xóa dữ liệu, thay secrets hoặc deploy production nếu chưa được yêu cầu.
- Nếu môi trường cho phép, khởi chạy ứng dụng và chụp baseline từng trang ở desktop và mobile. Ghi nhận console errors, broken links, overflow, hành vi menu, filter, form và footer.
- Lập kế hoạch ngắn theo P0/P1/P2/P3, lập danh sách route thực tế và xác định shared components cần refactor. Sau đó tiến hành triển khai; không dừng ở kế hoạch hoặc đề xuất.

### 3.2. Nguyên tắc triển khai

- Ưu tiên tái sử dụng và mở rộng kiến trúc hiện có. Không chuyển framework, thêm dependency lớn hay viết lại backend nếu không cần thiết.
- Tạo hoặc chuẩn hóa semantic design tokens và shared components trước, sau đó áp dụng toàn bộ 8 trang. Không hardcode màu, font, spacing lặp lại ở từng trang.
- Bảo toàn API, CMS, routing, deep links, chức năng đăng nhập, download, analytics, tracking, dữ liệu form và logic nghiệp vụ. Nếu đổi URL, chỉ thực hiện khi cần thiết và có redirect tương ứng.
- Nếu có backend thật, kết nối với backend thật; không dùng fake success, fake data hoặc nút chỉ trang trí. Nếu không có backend/credential, giữ UI đúng trạng thái, triển khai phần khả thi và ghi rõ blocker; không bịa endpoint hoặc tự cấu hình dịch vụ ngoài.
- Hạn chế sửa file ngoài phạm vi. Không chèn các thay đổi không liên quan chỉ để đạt tiêu chí hình thức.
- Tiếp tục xử lý những phần độc lập khi gặp blocker. Chỉ yêu cầu thêm thông tin khi thiếu dữ liệu thực sự ngăn cản triển khai an toàn.
- Mỗi nhóm thay đổi phải được kiểm tra bằng build/lint/test và browser nếu công cụ có sẵn. Không tuyên bố pass nếu chưa chạy kiểm tra.

## 4. Art Direction bắt buộc

### 4.1. Visual language

Thiết kế theo hướng Industrial Technology / Enterprise Intelligence:

- Xanh dương rõ ràng ở Hero, primary CTA, các điểm nhấn công nghệ và một số section thương hiệu. Navy tạo chiều sâu và cảm giác tin cậy. Nền trắng và xanh rất nhạt giúp đọc thông tin dài.
- Tạo chất kỹ thuật qua đường nối mảnh, sơ đồ luồng dữ liệu, grid kỹ thuật và chi tiết phần cứng; chỉ dùng ở những nơi giúp giải thích hoặc tạo nhận diện.
- Headline mạnh, hình ảnh lớn có mục đích, phân cấp dứt khoát. Bố cục editorial 5:7, 6:6, 7:5 xen kẽ với danh mục grid.
- Khai thác đặc trưng MID: Factory — Software — Care — mạng lưới triển khai. Đây là câu chuyện thương hiệu xuyên suốt, không chỉ là sơ đồ tổ chức nội bộ.
- Không dùng đỏ làm màu CTA chính. Màu đỏ logo là signature accent có tiết chế; không thay thế logo hoặc thay đổi tỷ lệ logo.
- Không dùng glassmorphism tràn lan, gradient tím/hồng, glow neon, hiệu ứng 3D vô nghĩa, bo góc dạng pill cho mọi component, shadow dày hoặc nền tối toàn website.
- Không đóng khung mọi nội dung trong Card. Chỉ dùng Card cho các item độc lập cần so sánh/lựa chọn, như sản phẩm, bài viết, dịch vụ hoặc địa điểm. Quy trình, timeline, số liệu và tuyên ngôn nên có layout riêng.

### 4.2. Image direction và tính trung thực

Ưu tiên ảnh, video, logo và screenshot phần mềm chính thức đã có trong repo hoặc CMS:

- Factory: dây chuyền SMT, PCB, R&D, QC/QA, nhà máy và kỹ sư thật.
- Software: dashboard mSOFT, web/mobile app, bản đồ, dữ liệu vận hành thật đã được phép công bố hoặc đã ẩn thông tin nhạy cảm.
- Care: tổng đài, kỹ thuật viên, lắp đặt, hỗ trợ khách hàng.
- Solutions: môi trường vận tải/logistics, doanh nghiệp, thiết bị IoT và tình huống ứng dụng.
- Products: ảnh thiết bị đồng nhất góc chụp, tỷ lệ 4:3 hoặc 1:1, nền sáng trung tính; ưu tiên nhìn rõ sản phẩm hơn hiệu ứng.
- News: ảnh bài viết thật, tỷ lệ 16:9. Certifications: ảnh/tài liệu chứng nhận thật.

**Không được bịa** ảnh nhà máy MID, sản phẩm MID, giao diện mSOFT, khách hàng, đối tác, chứng nhận, review, số liệu vận hành, địa chỉ, hotline hoặc kết quả triển khai. Ảnh minh họa hợp pháp nếu dùng phải được phân biệt rõ và không tạo ấn tượng đó là tài sản thật của MID. Không hotlink ảnh ngẫu nhiên từ Internet. Không lấy logo khách hàng/đối tác khi chưa có nguồn hợp lệ.

Khi thiếu ảnh thật: kiểm tra assets trước; nếu vẫn thiếu, ưu tiên layout text-first, icon/sơ đồ trung tính hoặc ẩn media slot chưa cần thiết để không có khối `[Ảnh sản phẩm]` trên giao diện production. Không tự chế ảnh mang danh nghĩa MID. Ghi yêu cầu tài sản còn thiếu trong `DESIGN_HANDOFF.md`.

## 5. Design System — thông số mục tiêu

Các giá trị dưới đây là thông số thiết kế đề xuất, không phải CSS được đo từ screenshot. Áp dụng bằng token phù hợp với stack hiện tại. Có thể điều chỉnh nhỏ khi cần đảm bảo usability, nhưng giữ xanh dương làm chủ đạo.

### 5.1. Color tokens

| Token | HEX | Vai trò |
|---|---|---|
| `brand-navy` | `#0B2545` | Nền Hero tối, headline, section authority |
| `brand-blue` / `primary` | `#075DB5` | Màu chính, CTA, active, nhận diện |
| `brand-blue-bright` | `#0D66C2` | Link, icon, đồ họa công nghệ |
| `primary-hover` | `#064A91` | Hover CTA |
| `primary-pressed` | `#063A73` | Pressed CTA |
| `brand-red` | `#C92736` | Accent nhỏ liên kết logo MID |
| `ice-blue` | `#EAF3FC` | Nền hỗ trợ, selected surface |
| `surface-subtle` | `#F5F8FC` | Nền section nhẹ |
| `surface` | `#FFFFFF` | Nền chính |
| `text-primary` | `#0F172A` | Body và nội dung chính |
| `text-secondary` | `#475569` | Mô tả, metadata |
| `border-subtle` | `#D6E0EB` | Card, divider trang trí |
| `border-control` | `#64748B` | Viền input/control khi cần nhận diện |
| `focus-ring` | `#0D66C2` | Focus trên nền sáng; chọn màu phù hợp trên nền tối |
| `footer` | `#0B192F` | Footer |
| `success` | `#067647` | Thành công |
| `warning` | `#92400E` | Cảnh báo |
| `error` | `#B42318` | Lỗi |

Tỷ lệ định hướng: nền trung tính trắng/xanh nhạt khoảng 60–70%, các vùng Blue/Navy khoảng 25–35%, đỏ accent khoảng 2–3% hoặc ít hơn; đây không phải quota pixel bắt buộc. Xanh vẫn phải là nhận diện chủ đạo. Gradient xanh chỉ dùng nhẹ khi có mục đích, chẳng hạn Navy → Blue trong Hero. Không đặt headline Navy trên nền xanh bão hòa nếu contrast không đạt. Đo contrast thực tế của tất cả cặp màu, kể cả gradient và trạng thái tương tác. Border nhạt trang trí không mặc định đạt contrast cho input.

### 5.2. Typography

Ưu tiên **Be Vietnam Pro** nếu có nguồn font hợp lệ và hỗ trợ đầy đủ dấu tiếng Việt; dùng font hiện tại nếu chất lượng tương đương và có lý do kỹ thuật. Fallback: system sans-serif. Không tải quá nhiều weights; ưu tiên 400/500/600/700, WOFF2, font-display phù hợp. Không bắt buộc font pairing.

| Token | Desktop | Mobile | Weight | Line-height |
|---|---:|---:|---:|---:|
| Display / Home Hero | 52–56px | 32–36px | 700 | 1.15–1.2 |
| H1 page | 44–48px | 32px | 700 | 1.2 |
| H2 section | 36px | 28px | 700 | 1.25 |
| H3 | 24px | 22px | 600 | 1.35 |
| Card title | 20px | 18px | 600 | 1.4 |
| Body large | 18px | 17px | 400 | 1.6 |
| Body | 16px | 16px | 400 | 1.6–1.7 |
| Navigation | 15–16px | 16px | 500–600 | 1.5 |
| Button | 15–16px | 16px | 600 | 1.4 |
| Caption/metadata | 13–14px | 13–14px | 400–500 | 1.5 |
| KPI | 40–48px | 28–36px | 700 | 1.1–1.2 |

Headline tracking khoảng -0.02em khi phù hợp, body 0, eyebrow viết hoa ngắn +0.04em. Dùng tabular numerals cho KPI/thông số. Độ dài dòng body khoảng 55–75 ký tự; tránh xuống dòng tiếng Việt gượng ép, chữ quá nhạt hoặc clipping dấu. Không dùng cỡ chữ nhỏ để ép desktop layout vào mobile. Dùng `rem`/fluid typography tương thích zoom và text resize.

### 5.3. Grid, spacing và layout

- 4px base unit; nhịp chính 8px. Spacing scale: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 112, 120px.
- Desktop max container 1280px, 12-column grid, gutter 24–32px; outer padding 48px khi đủ rộng, có thể giảm theo viewport. Tablet 8 cột, gutter 20–24px; mobile 4 cột, margin 16–24px, gutter 12–16px.
- Section padding desktop 80–112px (mặc định 96px), compact 48–64px; mobile 48–64px. Hero desktop 88–120px theo chiều dọc nếu đủ không gian; mobile 48–64px. Không cố định chiều cao khiến chữ bị cắt.
- Eyebrow → headline: 8–12px; headline → mô tả: 16px; mô tả → CTA: 24–32px; section heading → content: 32–40px. Card padding 20–24px, gap 24px desktop và 16px mobile.
- Dùng CSS Grid/Flex và intrinsic sizing, tránh absolute positioning cho nội dung chính; dùng `min-width: 0` khi cần. Căn các section theo cùng trục nhưng linh hoạt chia cột. Không kéo giãn card lẻ để lấp chỗ trống một cách vô lý.

### 5.4. Components và trạng thái

| Component | Quy cách |
|---|---|
| Header | Flat corporate header, 72–80px desktop; 60–64px mobile; logo thật, menu có vùng click đủ lớn |
| Utility topbar | 32–36px desktop; giản lược mobile, hotline/link cần thiết |
| Primary button | Blue nền đặc, chữ trắng, min-height 48–52px, padding ngang 20–24px, radius 8px |
| Secondary button | Outline Blue hoặc neutral tương phản, min-height 44–48px, radius 8px |
| Tertiary | Text link có underline/arrow phù hợp, vùng bấm đủ lớn |
| Card | Radius 12px, border subtle, shadow nhẹ chỉ khi cần elevation; feature panel tối đa 16px |
| Input / select | Min-height 48px, radius 8px, label rõ, placeholder chỉ là ví dụ, border có thể nhận diện |
| Badge | 12–13px, có ý nghĩa phân loại/trạng thái; không dùng dày đặc |
| Icon | Outline 20–24px, stroke 1.75–2px, nhất quán thư viện có sẵn; icon-only phải có accessible name |
| Image | Radius 8–12px, aspect-ratio hợp nội dung, object-fit đúng; không crop mất chi tiết sản phẩm |

Thiết kế default, hover, active/pressed, focus-visible, disabled, loading, empty, error, success ở component tương ứng. Không dùng màu sắc đơn độc để biểu thị trạng thái. Focus ring rõ trên cả nền sáng và tối, offset khoảng 2–3px khi phù hợp. Không tắt outline nếu chưa có chỉ báo thay thế. Button thao tác là `<button>`, link điều hướng là `<a>` hoặc primitive tương đương. Tránh nested interactive elements. Không làm button/CTA giả.

## 6. Header, navigation và footer toàn site

- Giữ đầy đủ nội dung 8 trang, có thể nhóm lại menu theo nhu cầu khách hàng: Giải pháp, Sản phẩm, Gia công & Dịch vụ, Về MID (Giới thiệu, Thành viên, Mạng lưới), Hỗ trợ (MID Care, FAQ, API, bảo hành), Tin tức & Tài nguyên. Logo về Trang chủ. Giữ truy cập đăng nhập, tuyển dụng, tải tài liệu, ngôn ngữ hiện có nếu đang hoạt động.
- Ưu tiên một CTA header: **Nhận tư vấn & báo giá**. Giữ hotline dễ tìm. Không tạo hai primary CTA cạnh tranh trong cùng cụm.
- Desktop: menu phẳng, bỏ vỏ pill khổng lồ không cần thiết; dropdown/mega menu chỉ khi thực sự hữu ích, dùng được bằng chuột, touch và keyboard. Active state rõ, breadcrumb trên trang con.
- Mobile: menu drawer/accordion, mở/đóng rõ ràng, Escape và focus management phù hợp, trả focus về trigger, tránh scroll lock lỗi. Chỉ sticky header nếu không che anchor, focus hoặc nội dung.
- Footer: duy nhất một footer ở cuối layout; giữ thông tin pháp nhân, địa chỉ, hotline/email, link thành viên, khám phá, hỗ trợ/chính sách và social thật. Chữ khoảng 14px, line-height 1.6; giảm họa tiết trang trí. Không tự thêm logo/chứng nhận pháp lý chưa được xác minh.

## 7. Redesign chi tiết từng trang

### 7.1. Trang chủ — Homepage (P1, P0 với placeholder/contrast)

Thiết kế lại Hero và các section chiến lược. Tránh biến homepage thành bản sao của tất cả trang con. Trình tự đề xuất:

1. Header và Hero 2 cột (6:6 hoặc 5:7). Navy/Blue đậm hoặc nền sáng với điểm nhấn xanh, headline tương phản cao. Eyebrow `THIẾT BỊ · NỀN TẢNG · DỊCH VỤ`. H1 đề xuất: **Giải pháp IoT toàn diện. Làm chủ vận hành doanh nghiệp.** Mô tả: `Từ thiết kế và sản xuất thiết bị đến nền tảng quản lý và hỗ trợ kỹ thuật — MID giúp doanh nghiệp kết nối, giám sát và tối ưu vận hành trên một hệ sinh thái thống nhất.` Primary `Khám phá giải pháp`, secondary `Nhận tư vấn chuyên gia`. Cột media: sản phẩm và bối cảnh vận hành hoặc screenshot mSOFT thật; nếu thiếu thì dùng sơ đồ chuỗi giá trị trung thực. Không dùng dashboard số liệu mẫu `[số]`.
2. Trust strip gần Hero: số liệu, đối tác, chứng nhận có nguồn xác minh. Screenshot nêu 9+ sản phẩm, 15.000+ người dùng, 40.000+ phương tiện và 10 chi nhánh; không tự xác nhận, làm tròn hay sửa nghĩa của các số liệu. Chỉ hiện số có dữ liệu đáng tin; kèm định nghĩa/mốc cập nhật khi có. Không dùng counter chạy vô nghĩa.
3. Giải pháp theo nhu cầu: Vận tải & logistics (featured nếu đúng chiến lược hiện tại), Smarthome, IoT doanh nghiệp. Featured 7 cột và hai mục hỗ trợ 5 cột, ảnh thật hoặc bố cục text-first. Mỗi mục có benefit và CTA.
4. Hệ sinh thái MID: minh họa Factory → Software → Care, điều phối của MID Việt Nam và mạng lưới; thể hiện các năng lực bổ trợ, không khẳng định quan hệ pháp lý hoặc chuỗi tuyến tính cứng nếu không đúng. Có link từng đơn vị.
5. Sản phẩm nổi bật: hợp nhất các section sản phẩm bị trùng, ưu tiên Mobicam, thiết bị GPS, mSOFT hoặc sản phẩm chiến lược xác nhận từ dữ liệu. Card có ảnh, mô tả, thông số chọn lọc, CTA chi tiết.
6. Năng lực sản xuất: section editorial có ảnh nhà máy thật, dịch vụ SMT/hardware, số liệu và chứng nhận có nguồn. CTA `Xem năng lực nhà máy`.
7. Case study/bằng chứng: thách thức → giải pháp → kết quả xác thực. Nếu không có case study hợp lệ, dùng quy trình/năng lực đã xác minh thay vì tạo case giả; ghi backlog nội dung.
8. Mạng lưới & MID Care: phạm vi hỗ trợ, link tìm chi nhánh, hotline thật; số liệu chỉ hiện khi có nguồn.
9. Tin tức & tài nguyên: 3 bài thật, ngày đăng, category. Nếu chưa có bài, ẩn section hoặc liên kết tài nguyên thật.
10. CTA cuối trang và footer: một thông điệp rõ về bước tiếp theo, liên kết đến form thực tế.

### 7.2. Giới thiệu — About (P1/P2)

- Hero riêng với H1 `Về MID Việt Nam`, mô tả ngắn, có hình ảnh hoặc chi tiết nhận diện phù hợp; không lặp máy móc banner xanh như mọi trang.
- Câu chuyện MID: layout 5:7, ảnh trụ sở/nhà máy/đội ngũ thật; headline `Làm chủ công nghệ để khách hàng làm chủ vận hành` hoặc nội dung gốc phù hợp.
- Tầm nhìn, sứ mệnh, giá trị: một statement nổi bật, các nội dung hỗ trợ mở; không đóng Card giống hệt nhau.
- Cơ cấu: bảo toàn thông tin quản trị/đơn vị; thêm sơ đồ giá trị `Một hệ sinh thái thống nhất. Chất lượng được kiểm soát xuyên suốt.` Không sửa quan hệ pháp lý theo suy đoán. Phân biệt sơ đồ pháp lý và sơ đồ vận hành.
- Timeline: **thay timeline tĩnh hiện tại bằng section `Transport Journey — Hành trình phát triển`** theo đặc tả chi tiết bên dưới. Section phải nằm ngay tại vị trí section lịch sử phát triển / `Các cột mốc quan trọng` trên trang Giới thiệu; không tạo thêm một timeline thứ hai ở vị trí khác. Giữ tất cả mốc lịch sử có nguồn và không tự thêm mốc.

#### Transport Journey — Hành trình phát triển (bắt buộc triển khai trong trang Giới thiệu)

**Mục tiêu và câu chuyện**

Biến lịch sử phát triển MID thành một hành trình vận tải trực quan: một xe tải đi theo con đường chữ S dọc section; mỗi điểm dừng tương ứng một cột mốc doanh nghiệp. Khi người dùng cuộn trang, xe di chuyển theo đúng scroll position; khi xe chạm một mốc, nội dung mốc đó xuất hiện. Trải nghiệm phải kể chuyện có chủ đích, không phải animation trang trí tách rời nội dung.

- Chỉ thay thế section timeline trong trang Giới thiệu. Không tạo lại toàn bộ trang, không thay Header/Footer, không đổi các section About khác ngoài những chỉnh sửa cần thiết để bảo đảm flow và spacing.
- Tên nội bộ/component: `Transport Journey`; heading hiển thị tiếng Việt: `Hành trình phát triển`. Có thể dùng eyebrow `TRANSPORT JOURNEY` và một đoạn dẫn ngắn nếu nội dung thương hiệu hiện có hỗ trợ.
- Phong cách: Modern, Premium, Minimalist, Corporate Logistics; xanh dương MID là màu nhấn tiến độ và cột mốc, Navy cho typography, nền trắng/ice-blue. Con đường dùng asphalt trung tính để dễ nhận biết; không biến section thành minh họa hoạt hình trẻ con.
- Desktop: con đường chữ S nằm ở vùng trung tâm; các milestone card xen kẽ trái/phải. Có marker trên đường và connector nối marker với card tương ứng.
- Mobile: con đường thu gọn về phía trái; toàn bộ milestone card chuyển sang bên phải, theo một cột. Không cố giữ bố cục xen kẽ desktop trên màn hình nhỏ.
- Năm/mốc thời gian phải là điểm nhấn typography lớn, đậm; tiêu đề và mô tả ngắn, có thể scan nhanh. Duy trì nhịp dọc thoáng, không nhồi quá nhiều nội dung vào card.

**Nguồn dữ liệu và tính chính xác lịch sử**

- Đọc timeline hiện tại trong CMS, source code, nội dung website và các tài liệu được cung cấp trước khi triển khai. Screenshot About hiện có thể hiện các mốc giai đoạn 2017, 2018–2019, 2020–2021, 2022, 2023, 2024, 2025 và 2026; phải xác minh nội dung/mốc thực tế từ nguồn đang dùng trước khi đưa lên giao diện. Không tự suy diễn mô tả từ thumbnail screenshot.
- Các mốc ví dụ `2012`, `2016`, `2020`, `2024`, `NEXT` chỉ là dữ liệu minh họa trong brief, **không phải lịch sử MID đã được xác nhận**. Tuyệt đối không xuất bản chúng như dữ kiện thật trừ khi tìm được nguồn chính thức xác minh.
- Không tự tạo năm thành lập, số lượng xe, tuyến vận tải, chi nhánh, khách hàng, đối tác, chứng nhận, doanh thu hoặc thành tựu. Giữ nguyên nội dung đã được xác minh; nếu một mốc thiếu tiêu đề/mô tả thì dùng thông tin có thật hoặc ẩn phần chưa có, không viết bù theo suy đoán.
- Mốc tương lai `NEXT` là định hướng/tầm nhìn, không phải sự kiện lịch sử. Chỉ sử dụng khi có thông điệp chiến lược được duyệt; phải ghi rõ là `Tương lai`, `Định hướng tiếp theo` hoặc tương đương, không gắn năm giả. Nếu chưa có nội dung tương lai được duyệt, không tạo mốc `NEXT`.
- Quản lý dữ liệu tập trung bằng CMS/schema hiện tại hoặc một data array/typed object duy nhất nếu dự án chưa có CMS. Mỗi item tối thiểu có `id`, `yearLabel`, `title`, `description`, `type` (historical/future) và `pathProgress` tùy chọn. Không hardcode nội dung lặp lại trong JSX/HTML, animation script và connector script. Thêm/sửa/xóa mốc phải không đòi viết lại thuật toán animation.
- Nếu số lượng milestone thay đổi, tự phân bổ vị trí dọc theo đường trong khoảng an toàn đầu/cuối (ví dụ 0.06–0.94); không hardcode chỉ số cho đúng 5 mốc. Cho phép override `pathProgress` trong data khi cần điều chỉnh thủ công.

**Bố cục và art direction**

- Section có container cùng hệ thống lưới của About, max-width theo design token (mục tiêu 1200–1280px), padding dọc desktop 96–120px và mobile 56–72px. Không tạo một khung card khổng lồ bao quanh toàn bộ timeline.
- Dùng một SVG path dọc dạng chữ S làm tim đường. Đường có lớp shadow mềm, hai viền/shoulder sáng, mặt đường graphite/navy trung tính, vạch phân làn đứt đoạn. Phần đường đã đi qua được tô xanh MID bằng một path trùng khít với centerline; phần chưa đi qua giữ màu asphalt. Dùng `vector-effect="non-scaling-stroke"` hoặc cách tương đương để độ dày nét không méo khi resize.
- Ví dụ path desktop trong `viewBox="0 0 1200 1900"` (được phép điều chỉnh để khớp layout thực tế): `M600 70 C600 220 450 230 450 410 C450 590 750 600 750 780 C750 960 450 980 450 1160 C450 1340 750 1360 750 1540 C750 1710 600 1720 600 1850`. Đây là geometry khởi điểm, không phải tọa độ bắt buộc; phải kiểm tra marker, card và connector ở viewport thật.
- Có thể dùng một path riêng cho mobile để đường chạy gần mép trái thay vì scale ngang path desktop. Nếu dùng hai path responsive, JavaScript phải chọn đúng path đang hiển thị và tính lại `getTotalLength()` sau breakpoint change.
- Road width mục tiêu desktop khoảng 84–104px; mobile khoảng 44–56px. Dùng màu lane marking đủ nhìn nhưng không cạnh tranh headline. Không dùng ảnh/video nền để giả lập con đường hoặc chuyển động.
- Milestone card nền trắng hoặc ice-blue, border mảnh, radius 12–16px, shadow rất nhẹ khi cần. Không biến từng mốc thành các card nặng nề; giữ năm nổi bật (mục tiêu desktop 40–56px, mobile 28–36px), tiêu đề 18–22px, mô tả 14–16px với line-height dễ đọc.
- Marker là điểm tròn/đĩa kỹ thuật gắn đúng centerline; trạng thái hiện tại có vòng nhấn xanh/pulse rất nhẹ. Các marker đã qua có trạng thái completed rõ; các marker phía trước ở trạng thái subdued nhưng vẫn có thể được đọc bởi screen reader.
- Connector là đường mảnh từ marker trên đường đến cạnh gần nhất của milestone card. Connector phải bám đúng vị trí marker sau khi resize, không cắt xuyên qua chữ/card và không tạo giao cắt rối mắt. Có thể dùng SVG overlay hoặc pseudo-element được tính vị trí bằng JS.
- Xe tải phải là hình vector SVG/HTML được dựng riêng cho component, ưu tiên góc nhìn top-down để bám đường và xoay chính xác. Có trailer, cabin, kính chắn gió, bánh xe và highlight/shadow đủ phân biệt đầu/đuôi; hình khối tinh gọn, corporate, không dùng emoji, icon xe tải chung chung hoặc ảnh tĩnh giả chuyển động. Không cần Three.js cho yêu cầu này.
- Kích thước xe mục tiêu desktop khoảng 48–58px rộng và 82–100px dài; mobile khoảng 30–38px rộng và 54–68px dài. Xe có shadow nhẹ, luôn nằm trên mặt đường và không che marker hoặc nội dung.

**Scroll-driven truck animation — yêu cầu kỹ thuật bắt buộc**

- Xe **không tự chạy theo thời gian**. Vị trí xe chỉ phụ thuộc scroll progress của section. Không dùng autoplay, timer, `setInterval`, animation loop vô hạn hoặc tự động cuộn trang.
- Scroll xuống: xe tiến về cuối path. Scroll lên: xe chạy ngược về vị trí tương ứng trên path. Khi người dùng dừng cuộn, xe nội suy đến đúng target rồi dừng hoàn toàn. Không hijack wheel/touch, không gọi `preventDefault`, không khóa scroll, không snap-scroll và không thay đổi hành vi cuộn tự nhiên của trình duyệt.
- Ưu tiên SVG API native: `getTotalLength()` để lấy tổng chiều dài path; `getPointAtLength()` để lấy tọa độ xe theo quãng đường. Tính tiếp tuyến bằng hai điểm lân cận (trước/sau vị trí hiện tại), sau đó tính góc bằng `Math.atan2(dy, dx)`. Xoay xe theo tiếp tuyến; hiệu chỉnh góc offset theo hướng đầu xe của SVG (đầu xe mặc định hướng lên hay xuống) và xác minh trực quan ở cả đoạn cua trái/phải.
- Vị trí SVG cần chuyển sang tọa độ CSS của stage bằng `getScreenCTM()`/`DOMPoint` hoặc phép biến đổi tương đương. Không ước lượng bằng các mốc phần trăm CSS khiến xe lệch khỏi centerline. Xe phải nằm đúng tâm path ở mọi vị trí, kể cả sau resize và đổi orientation.
- Tính scroll progress bằng `getBoundingClientRect()` của section/stage và clamp về `[0, 1]`. Công thức tham khảo để hành trình diễn ra khi section đi qua viewport: `progress = clamp((window.innerHeight - rect.top) / (rect.height + window.innerHeight), 0, 1)`. Có thể điều chỉnh start/end offset để cảm giác di chuyển hợp lý nhưng phải nhất quán và không tạo khoảng nhảy ở đầu/cuối.
- Dùng scroll listener `passive: true` chỉ để cập nhật target progress và lên lịch `requestAnimationFrame`. Trong RAF, nội suy `currentProgress` đến `targetProgress` theo delta time (ví dụ exponential smoothing/lerp ổn định theo frame rate). Dừng RAF khi sai số nhỏ hơn ngưỡng; không chạy RAF liên tục khi không có chuyển động.
- Cập nhật truck transform và `stroke-dashoffset` của progress path từ cùng một `currentProgress` để xe và phần đường đã đi qua luôn đồng bộ. Không tính lại toàn bộ layout/DOM tree trong mỗi frame; cache path length, hạn chế đọc layout, gom DOM writes và chỉ tính lại geometry khi resize/layout thực sự thay đổi.
- Dùng `ResizeObserver` cho stage/content khi phù hợp và listener resize/orientation có debounce hoặc scheduling qua RAF. Khi thay đổi kích thước, font load, content wrap hoặc breakpoint, tính lại path metrics, marker positions, connector positions và truck position; không để vị trí cũ tồn tại gây lệch.
- Dùng vanilla JavaScript + SVG theo mặc định. Nếu repo đã tích hợp GSAP, có thể dùng ScrollTrigger/MotionPathPlugin khi thực sự giúp đơn giản hóa và không tạo xung đột; không thêm GSAP/Three.js/dependency nặng chỉ cho một section. Không dùng Three.js trừ khi dự án đã có và có lý do rõ ràng, đo hiệu năng cho thấy cần thiết.
- Nếu component được unmount, phải cleanup scroll/resize/media-query listeners, `ResizeObserver` và `requestAnimationFrame`. Tránh memory leak khi điều hướng SPA.

**Milestone reveal, progress và trạng thái**

- Trước khi xe chạm milestone, card có thể ở trạng thái chờ về mặt thị giác; khi xe chạm/đi qua, marker sáng nhẹ và card xuất hiện bằng opacity + translateY khoảng 16–24px + scale 0.97→1.
- Thứ tự reveal: year → title → description, stagger nhẹ khoảng 80–140ms; tổng thời lượng một lần reveal khoảng 350–550ms. Ưu tiên opacity/transform, tránh animate height, top/left hoặc filter nặng. Không làm nội dung nhấp nháy.
- Một milestone được xem là `visited` khi `currentProgress` đạt/vượt `pathProgress` của nó. `visited` giữ nguyên sau khi đã đi qua, kể cả khi người dùng cuộn ngược lên; không ẩn lại các mốc đã đọc. Khi scroll ngược, xe di chuyển ngược và `active` chuyển về mốc gần nhất đang ở phía sau xe, nhưng trạng thái `visited` vẫn giữ.
- Nếu người dùng tải trang khi section đã ở giữa viewport, khởi tạo progress theo scroll position hiện tại và đánh dấu các milestone trước đó là visited; không bắt người dùng cuộn lên đầu để animation hoạt động đúng. Hỗ trợ scroll nhanh/nhảy đến cuối: tất cả milestone đã vượt qua phải được kích hoạt đúng, không phụ thuộc từng frame có đi qua chính xác từng mốc hay không.
- Marker hiện tại có thể pulse nhẹ; không pulse liên tục các mốc đã hoàn tất. Màu sắc không phải dấu hiệu duy nhất: dùng thêm hình dạng, viền, trạng thái completed/active hoặc nhãn phù hợp.
- Không dùng `aria-live` để đọc liên tục scroll progress hoặc vị trí xe. Nội dung milestone có sẵn trong DOM và thứ tự đọc hợp lý; animation chỉ là enhancement thị giác.

**Responsive behavior**

- Desktop (≥1024px): road ở trung tâm; milestone card luân phiên trái/phải; mỗi bên có vùng nội dung đủ rộng; connector không giao nhau. Chiều cao stage tăng theo số mốc, không ép mọi nội dung vào một viewport.
- Tablet (768–1023px): thu hẹp card, road và gap; nếu không đủ không gian cho hai bên, chuyển sang một bên theo breakpoint thay vì để text/card đè lên đường.
- Mobile (<768px): road nằm phía trái (khoảng 48–64px tính từ mép content); card ở bên phải theo một cột; truck 30–38px rộng; road 44–56px; connector ngắn và dễ nhìn. Card dùng padding 16–20px; year 28–36px; mô tả không nhỏ hơn 14px.
- Đảm bảo không có horizontal overflow ở 320, 360, 375, 390 và 430px; không để xe, marker, connector hoặc card đè nhau. Với tên/mô tả dài, để nội dung tự wrap và tăng chiều cao section thay vì cắt chữ.
- Không dùng sticky/pinned full-screen timeline nếu nó làm người dùng mất cảm giác cuộn tự nhiên hoặc tạo scroll trap. Section phải nằm trong document flow; xe di chuyển theo scroll bình thường.

**Progressive enhancement, accessibility và reduced motion**

- Nội dung lịch sử phải đọc được khi JavaScript lỗi hoặc bị tắt. Mặc định HTML/CSS hiển thị tất cả milestone và đường tĩnh; xe ẩn. Chỉ thêm class trạng thái enhanced sau khi JS khởi tạo thành công; khi đó mới bật hiệu ứng reveal và xe di chuyển. Không để CSS mặc định opacity 0 khiến toàn bộ lịch sử biến mất nếu script không chạy.
- Với `prefers-reduced-motion: reduce`: tắt nội suy, pulse, stagger và reveal; hiển thị tất cả milestone ngay lập tức, đường tĩnh, xe ẩn hoặc cố định không chuyển động. Không yêu cầu người dùng bật animation để tiếp cận thông tin. Theo dõi thay đổi media query trong runtime nếu ứng dụng hỗ trợ.
- Dùng semantic `<section aria-labelledby>`, heading hierarchy đúng, danh sách milestone theo thứ tự thời gian (`ol`/`li` hoặc cấu trúc tương đương). SVG đường, marker trang trí và truck có `aria-hidden="true"` nếu không mang nội dung độc lập. Không dùng canvas làm nguồn nội dung duy nhất.
- Tất cả năm, tiêu đề và mô tả phải nằm trong DOM và đọc được theo thứ tự lịch sử; opacity 0 chỉ là trạng thái trình bày tạm thời, không loại nội dung khỏi accessibility tree. Không đặt `aria-hidden` trên card chưa reveal.
- Focus không bị che; không tạo interaction giả cho xe/marker nếu chúng không có hành động. Contrast text và control tuân thủ mục tiêu WCAG 2.2 AA ở cả trạng thái active, visited và subdued.

**Namespace, kiến trúc và bảo trì**

- Toàn bộ markup/component được bọc trong một root độc lập, ví dụ `<section class="mid-transport-journey" data-transport-journey>`. Tất cả CSS phải bắt đầu bằng `.mid-transport-journey`; không sửa `body`, `html`, `:root`, global heading, global button hoặc style của header/footer để phục vụ section này. Dùng design token hiện hữu qua CSS variables, không khai báo lại palette cạnh tranh.
- JS phải được scope theo root element; không dùng selector chung như `.card`, `.active`, `.truck` trên toàn document. Có thể dùng `data-*` hooks ổn định cho path, truck, marker, card và connector.
- Theo framework hiện có: nếu React/Vue/Next hoặc framework khác, tạo component tương ứng và cleanup lifecycle đúng cách; nếu trang server-rendered/static, dùng HTML semantic + module JS. Không chuyển framework hoặc thêm dependency chỉ vì hiệu ứng.
- Tách data, rendering và motion controller; không nhúng nội dung milestone vào thuật toán path. Dùng CSS custom properties cho màu/kích thước responsive; không hardcode style trực tiếp lặp lại trên từng card.
- Không dùng placeholder trong giao diện production. Không chèn dữ liệu mẫu `2012/2016/2020/2024/NEXT` nếu chưa được xác minh.

**QA bắt buộc cho Transport Journey**

1. Scroll chậm xuống: xe đi đúng centerline, xoay đúng hướng ở mọi đoạn cua, progress road khớp vị trí xe.
2. Scroll ngược lên: xe chạy ngược mượt, active milestone đổi đúng; các mốc đã visited vẫn hiển thị.
3. Scroll nhanh, Page Down, Home/End hoặc kéo scrollbar qua nhiều mốc: không bỏ lỡ trạng thái visited/reveal.
4. Tải trực tiếp trang ở giữa section: progress/xe/milestone khởi tạo đúng từ scroll position hiện tại.
5. Dừng scroll: xe settle rồi dừng, không còn RAF chạy liên tục.
6. Resize desktop ↔ tablet ↔ mobile, đổi orientation, thay đổi font/content: path, truck, marker và connector vẫn thẳng hàng.
7. Kiểm tra 320–430px: đường bên trái, card bên phải, không overlap/horizontal overflow.
8. Bật `prefers-reduced-motion`: toàn bộ nội dung hiện sẵn, không có chuyển động bắt buộc. Tắt JavaScript: toàn bộ lịch sử vẫn đọc được.
9. Kiểm tra keyboard/screen reader: thứ tự milestone đúng, không có focus trap, SVG trang trí không gây nhiễu.
10. Kiểm tra performance: không có animation loop vô hạn, long task, layout thrashing hoặc dependency 3D không cần thiết.

Không được nghiệm thu section nếu xe chỉ chạy bằng CSS keyframes/autoplay, xe không bám path, scroll ngược không hoạt động, milestone bị ẩn khi JS lỗi, hoặc nội dung lịch sử được thay bằng dữ liệu mẫu chưa xác minh.
- Chứng nhận: bản chụp thật, tên, phạm vi, thời hạn nếu được xác minh; có thể xem chi tiết hoặc tải tài liệu có sẵn. Không biến claim trong screenshot thành chứng nhận pháp lý đã kiểm chứng.
- CTA tải hồ sơ năng lực hoặc liên hệ đúng đơn vị; link thật.

### 7.3. Thành viên — Ecosystem (P1/P2)

- Page Hero và sub-navigation theo anchor: MID Factory, MID Software, MID Care, Kinh doanh khu vực.
- Khối MID Việt Nam: rút gọn các vai trò quản trị thành sơ đồ hoặc danh sách có phân cấp. Không bỏ vai trò quan trọng đã có.
- MID Factory: ảnh sản xuất, R&D phần cứng, thu mua linh kiện, SMT/lắp ráp, QC/QA; link dịch vụ gia công.
- MID Software: ảnh/demo mSOFT thật, web/mobile, hạ tầng máy chủ, dịch vụ phần mềm; link giải pháp và dịch vụ.
- MID Care: tổng đài, điều phối kỹ thuật, lắp đặt/bảo hành, chăm sóc khách hàng; link hỗ trợ và mạng lưới.
- TDC, MID Mekong và chi nhánh: trình bày theo nhóm khu vực; không để hàng Card lẻ thiếu cân bằng hoặc kéo giãn gượng ép. Giữ đúng tên và thông tin gốc. Chỉ hiện đầu mối liên hệ có dữ liệu thật; loại bỏ `[Email/SĐT ...]`.
- CTA có ngữ cảnh từng đơn vị, tự chuyển lựa chọn sang form nếu logic hiện có cho phép.

### 7.4. Giải pháp — Solutions (P1)

- Giữ ba nhóm Vận tải & logistics, Smarthome, IoT doanh nghiệp theo dữ liệu gốc. Tab thực sự thay đổi nội dung, có deep link/URL state nếu phù hợp; keyboard và active state rõ.
- Mỗi giải pháp theo cấu trúc: Pain point → Benefit → How it works → Sản phẩm liên quan → Bằng chứng → Quy trình → FAQ → CTA. Chỉ hiện FAQ và bằng chứng có nội dung hợp lệ.
- Vận tải: trình bày GPS 5G eSIM, camera AI Mobicam, cảm biến nhiên liệu/nhiệt độ, điều phối mSOFT; giải thích lợi ích đi cùng tính năng. Không hứa loại bỏ tai nạn, tiết kiệm phần trăm hoặc đảm bảo tuân thủ nếu chưa được xác minh.
- Phần `Mỗi giải pháp được ba thành viên cùng đảm nhận`: chuyển thành sơ đồ thiết bị, nền tảng, triển khai/hỗ trợ.
- Giữ quy trình 4 bước (tiếp nhận, tùy biến, triển khai, hỗ trợ lâu dài); dùng timeline/stepper thay vì các Card giống nhau, bổ sung deliverable có thật.
- CTA `Nhận tư vấn giải pháp` gần hero và sau các bằng chứng; prefill giải pháp đang xem. Nếu không có dữ liệu đủ cho Smarthome/IoT doanh nghiệp, không copy nội dung vận tải sang hai tab, dùng thông tin thật hiện có và ghi thiếu nội dung.

### 7.5. Sản phẩm — Product Listing & Detail (P1)

- Giữ danh mục và sản phẩm hiện có, bao gồm Mobicam, GPS 5G eSIM, mGPS, Xanh GPS, cảm biến nhiên liệu, cảm biến nhiệt độ, mSOFT, Buspay, MID Home Hub nếu vẫn có trong dữ liệu. Không tự thêm model/spec.
- Hero `Sản phẩm & thương hiệu` với tải catalogue có file thật. Bộ lọc theo nhóm hiện có, số lượng kết quả thực tế; tìm kiếm khi cần. Filter hoạt động, có empty state, reset và URL state nếu phù hợp.
- Grid 4 cột khi đủ rộng, 3 cột laptop, 2 cột tablet, 1–2 mobile tùy độ rộng/nội dung. Không làm card quá hẹp để cố giữ 2 cột.
- Product Card: ảnh thật, category, tên/mã model, benefit ngắn, 2–3 spec quan trọng đã xác nhận, CTA `Xem thông số` (hoặc `Xem chi tiết` nếu chưa có spec), secondary `Yêu cầu báo giá`. Badge tiêu chuẩn/ứng dụng có ý nghĩa, không lặp hoặc bịa.
- Product Detail: sử dụng route chi tiết hiện có hoặc bổ sung template phù hợp nếu chưa có và có dữ liệu. Breadcrumb, gallery, overview, features/benefits, specification table, compatibility, tài liệu tải về, chứng nhận/phạm vi, bảo hành, sản phẩm liên quan và CTA báo giá có ngữ cảnh. Các trường thiếu được ẩn hoặc ghi là cần xác nhận, không sinh bảng thông số giả.
- Giữ cross-link `Cần thiết bị theo thông số riêng?` → Gia công & Dịch vụ. Không hiển thị giá hoặc tình trạng hàng nếu không có nguồn.

### 7.6. Gia công & Dịch vụ — Services / RFQ (P0/P1)

- Kiểm tra lỗi nghi ngờ trong screenshot: header/hero bị cắt, section MID Factory lặp, footer giữa trang. Xác định nguyên nhân thật, sửa nếu tái hiện được; một footer duy nhất sau form/CTA cuối.
- Hero hoàn chỉnh: năng lực thiết kế, sản xuất, phần mềm và hỗ trợ kỹ thuật. CTA `Yêu cầu báo giá` cuộn hoặc điều hướng đúng form.
- Giữ đủ 6 dịch vụ: Gia công SMT & lắp ráp; Thiết kế phần cứng; Gia công phần mềm; Xây dựng hạ tầng máy chủ; Đo kiểm & hợp chuẩn – hợp quy; Tổng đài & điều phối kỹ thuật. Nhóm theo mục đích, mỗi dịch vụ có đơn vị phụ trách, phạm vi và CTA phù hợp.
- Section Factory: hình ảnh dây chuyền, năng lực kỹ thuật, quy trình kiểm soát chất lượng, chứng nhận có nguồn. Loại bỏ `[số] line`, `[số]`, `[m²]`; nếu dữ liệu chưa có, ẩn KPI tương ứng, không điền số ước lượng.
- Mô tả quy trình hợp tác: yêu cầu → đánh giá kỹ thuật → báo giá/thỏa thuận → triển khai và nghiệm thu theo quy trình thực tế. Không tự đặt MOQ, công suất, lead time hoặc SLA.
- Form RFQ: dịch vụ chọn sẵn từ CTA; họ tên, công ty, kênh liên hệ, mô tả nhu cầu, file kỹ thuật tùy chọn theo nghiệp vụ. Với lead tư vấn ngắn, chỉ yêu cầu một kênh liên hệ nếu backend cho phép; nếu quy trình báo giá cần cả email/điện thoại, giữ và giải thích. Không tự làm mất trường bắt buộc của backend.
- Label/required rõ, autocomplete hợp lý, validation client và server theo kiến trúc hiện có, lỗi tại trường, pending/loading, ngăn double submit, success sau khi backend xác nhận, error giữ lại dữ liệu đã nhập, retry phù hợp. Không fake success.
- File upload BOM/Gerber/tài liệu: hiển thị loại/dung lượng thật được backend hỗ trợ, xử lý lỗi upload, không gửi dữ liệu sang bên thứ ba không được phép. Không log file, nội dung dự án hoặc PII vào analytics. Có thông tin quyền riêng tư phù hợp và kênh liên hệ thay thế. Không cam kết thời gian phản hồi nếu chưa có SLA.

### 7.7. Mạng lưới — Branch Locator (P0/P1)

- Giữ dữ liệu trụ sở, nhà máy, MID Care và chi nhánh từ nguồn thật. Screenshot nêu 13 điểm gồm 1 trụ sở, 1 nhà máy, 1 trung tâm và 10 chi nhánh; xác minh số lượng, địa chỉ, vùng trước khi hiển thị. Không tự sửa địa chỉ hoặc bịa tọa độ.
- Desktop: tìm kiếm và filter theo vùng ở trên; danh sách 5 cột, map 7 cột. Map sticky hoặc panel có chiều cao phù hợp viewport (ví dụ 560–680px tùy viewport); đồng bộ marker, danh sách, selected state. Không để vùng trống lớn bên phải kéo dài toàn trang. Nếu dùng scroll riêng, đảm bảo không có scroll trap.
- Mobile: chế độ `Danh sách` / `Bản đồ`, ưu tiên danh sách và tìm kiếm; có địa chỉ, gọi tổng đài, chỉ đường. Chỉ hiển thị giờ làm việc/dịch vụ tại điểm nếu có dữ liệu.
- Tích hợp map bằng provider đã được dự án cấu hình, không tự phát sinh tài khoản, API key hay chi phí. Nếu thiếu provider/key/toạ độ xác thực, dùng danh sách hữu dụng, link chỉ đường dựa trên địa chỉ thật và ẩn map chưa hoạt động; ghi blocker. Không hiển thị bản đồ giả hoặc marker bịa.
- Có empty state tìm kiếm, reset, focus rõ, marker có phương án truy cập qua danh sách. CTA `Đăng ký hợp tác` kết nối tới flow hợp lệ.

### 7.8. Tin tức & Tài nguyên — News / Knowledge Base (P1/P2)

- Hero ngắn, rõ. Giữ category Tin doanh nghiệp, Tính năng mới, Hướng dẫn, Quy định ngành, Tuyển dụng nếu có trong dữ liệu.
- Tìm kiếm, filter, featured article, số lượng kết quả và pagination thực sự hoạt động. Featured article layout 7:5 hoặc 6:6; grid bài viết 3 cột desktop, 2 tablet, 1 mobile.
- Ảnh 16:9, headline rõ, ngày đăng thật, summary và category; không dùng `[Tiêu đề]`, `[Ngày đăng]`, `[Ảnh bài viết]`.
- Bài viết chi tiết (nếu có): readable measure, heading semantics, date/author nếu có, link liên quan. Không tự viết tin doanh nghiệp, tin pháp lý hoặc tuyển dụng giả.
- Phân biệt tin tức với tài liệu sử dụng, API, FAQ và release notes. Tài liệu cần tìm được, có version/ngày cập nhật nếu có. Giữ link tài liệu thật. Nếu CMS chưa có nội dung, có empty state hữu ích hoặc ẩn nhóm chưa sẵn sàng.

## 8. CRO, nội dung và hành trình người dùng

Thiết kế theo bốn hành trình chính:

| Persona / mục tiêu | Hành trình |
|---|---|
| Doanh nghiệp vận tải | Giải pháp → lợi ích → sản phẩm/demo → bằng chứng → tư vấn |
| Người mua thiết bị | Danh mục → chi tiết → thông số/tương thích → báo giá |
| Đối tác gia công | Dịch vụ → năng lực → chất lượng → quy trình → RFQ |
| Khách hàng hiện hữu | Hỗ trợ → tài liệu hoặc chi nhánh/MID Care → hành động |

- Một primary CTA rõ theo ngữ cảnh mỗi cụm. Cho phép khám phá, tải catalogue, xem thông số và tài liệu trước khi yêu cầu liên hệ. CTA có tên hành động, hạn chế `Tìm hiểu thêm` không rõ đích.
- Giải thích thuật ngữ kỹ thuật khi cần; không làm mất độ chính xác chuyên môn. Nội dung tiếng Việt tự nhiên, ngắn, có phân cấp; giữ tên thương hiệu/sản phẩm và thuật ngữ cần thiết. Không tự chỉnh sửa claim pháp lý, số chứng nhận, thông tin liên hệ, dữ liệu tài chính hoặc điều khoản chính sách.
- Thêm social proof đã được phép công bố. Không dùng testimonial giả, badge `#1`, logo đối tác giả, khan hiếm giả, đồng hồ đếm ngược hay dark pattern.
- Nếu analytics đã có, giữ và bổ sung sự kiện phù hợp: `view_solution`, `view_product`, `download_catalogue`, `click_quote`, `form_start`, `form_error`, `form_submit_success`, `click_hotline`. Không gửi PII/file/form text vào analytics. Không tự cài tracker ngoài hoặc tuyên bố conversion tăng khi không có dữ liệu.
- Sử dụng Nielsen heuristics, Gestalt (proximity, similarity, figure-ground), Fitts, Hick và Jakob như tiêu chí quyết định; không biến chúng thành khẩu hiệu trang trí trong UI.

## 9. Responsive, accessibility và motion

### 9.1. Responsive

- Mobile-first; breakpoint linh hoạt theo nội dung, có thể bắt đầu 768px / 1024px / 1280px. Kiểm tra 320, 375, 390, 768, 1024, 1280, 1440 và 1920 CSS px.
- Mobile: Hero xếp dọc, CTA trước media nếu phù hợp; menu drawer; filter dạng wrap/accordion; form một cột; timeline/sơ đồ có phương án đọc dọc; footer có thể nhóm thu gọn nhưng giữ khả năng truy cập.
- Touch target mục tiêu 44–48px cho tương tác phổ biến. Không đặt hai action nhỏ sát nhau. Không horizontal overflow ngoài component có cuộn hợp lệ, ví dụ bảng kỹ thuật cần xem ngang với chỉ dẫn phù hợp.
- Không ép chiều cao cố định hoặc truncate nội dung quan trọng. Kiểm tra chuỗi tiếng Việt dài, tên sản phẩm, địa chỉ và lỗi form. Sticky CTA mobile chỉ khi không che nội dung, keyboard/focus hoặc nút khác.

### 9.2. WCAG 2.2 AA target

- Text contrast 4.5:1 cho chữ thường; 3:1 cho chữ lớn đủ điều kiện. Non-text contrast 3:1 khi tiêu chí áp dụng. Target size tối thiểu 24×24 CSS px theo WCAG 2.2 AA khi không thuộc ngoại lệ; mục tiêu UX 44–48px.
- Semantic headings (một H1 nội dung chính theo template), landmarks, skip link, accessible names, alt text cho ảnh có ý nghĩa, ảnh trang trí có alt rỗng phù hợp, `lang` đúng ngôn ngữ.
- Keyboard Tab/Shift+Tab/Enter/Space/Escape phù hợp component; focus visible và không bị sticky header/footer che. Menu, tab, dialog, filter, form, map/list dùng được bằng bàn phím hoặc có phương án tương đương.
- Form label liên kết input, error text và trạng thái thông báo phù hợp screen reader. Không chỉ báo lỗi bằng màu. Cập nhật kết quả filter/form status bằng live region khi cần, tránh thông báo quá nhiều.
- Kiểm tra zoom 200%, reflow ở 320 CSS px và các text spacing override. Không đánh đồng điểm kiểm thử tự động với chứng nhận WCAG. Ghi rõ các tiêu chí chưa test.

### 9.3. Interaction và micro-animation

- Hover 120–180ms, menu/tab transition 150–200ms, ưu tiên opacity/transform nhẹ. Không làm chuyển động chặn click/đọc. Hỗ trợ `prefers-reduced-motion`.
- Không scroll hijacking, cursor tùy biến, parallax nặng, video autoplay có âm thanh, scroll reveal khiến nội dung biến mất nếu JS lỗi, hoặc lạm dụng animation count-up.
- Riêng Transport Journey trong About: scroll-driven motion phải đồng bộ scroll position, có thể đảo chiều, không hijack native scroll, dừng RAF khi settle, và có fallback tĩnh/reduced-motion như đặc tả tại mục 7.2.
- State loading chỉ khi xử lý thật; empty/error/success có thông điệp và hành động tiếp theo phù hợp.

## 10. Frontend quality, SEO và performance

- Dùng component tái sử dụng: SiteHeader, SiteFooter, PageHero, SectionHeading, CTA, ProductCard, ServiceCard, SolutionFeature, TrustStrip, EcosystemDiagram, Timeline, BranchLocator, ArticleCard, FilterBar, FormField, RFQForm và các primitive phù hợp stack. Tên chỉ mang tính gợi ý; không tạo duplicate component nếu đã có.
- Đưa nội dung lặp vào cấu trúc dữ liệu hoặc CMS hiện có; typed props/schema nếu dự án hỗ trợ. Không hardcode cùng một dữ liệu ở nhiều trang khi đã có nguồn dùng chung.
- Tối ưu ảnh responsive, WebP/AVIF khi phù hợp, khai báo width/height hoặc aspect-ratio, lazy-load ảnh dưới fold, ưu tiên tài nguyên Hero/LCP đúng cách. Không lazy-load ảnh Hero quan trọng một cách máy móc.
- Giảm bundle/JS không cần thiết, tránh thêm thư viện animation/chart/map nặng nếu đã có giải pháp phù hợp. Không làm mất SSR/SSG, cache hoặc SEO hiện có.
- Giữ metadata, canonical, sitemap, robots, heading hierarchy, internal links và URL quan trọng. Chỉ tạo structured data dựa trên nội dung đúng loại và có thật. Không thay production domain theo phỏng đoán.
- Mục tiêu Core Web Vitals khi có dữ liệu thực tế: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 ở percentile 75. Dữ liệu lab là chỉ dấu, không được báo như field data. Không tuyên bố tốc độ/điểm Lighthouse nếu chưa chạy đo.
- Không expose secret/API key, không làm yếu authentication, upload security hay kiểm tra dữ liệu server để đơn giản hóa UI.

## 11. Roadmap triển khai theo ưu tiên

| Mức | Việc cần thực hiện | Điều kiện hoàn thành |
|---|---|---|
| P0 | Placeholder, dữ liệu chưa điền, contrast Hero, lỗi render/footer nếu tái hiện, form/map/link chặn tác vụ | Không còn nội dung mẫu trên production UI; chức năng chính có trạng thái đúng hoặc blocker được ghi rõ |
| P1 | Design tokens, header/footer, Hero, IA/navigation, Solutions, Products, Services, RFQ, branch locator, responsive/accessibility và proof | Hoàn thiện shared system và các hành trình mua hàng/hỗ trợ |
| P2 | About, Members, News, timeline, imagery, layout rhythm, resources | Toàn bộ 8 trang đồng nhất và có cấu trúc/nội dung hữu dụng |
| P3 | Micro-interaction có mục đích, tinh chỉnh icon, spacing và CRO sau khi có dữ liệu | Không phát sinh trang trí vô ích hoặc regression |

Thực hiện P0 trước, xây dựng shared system, triển khai 8 trang, rồi QA xuyên suốt và lần cuối. Roadmap không phải lý do để bỏ dở các trang P2. Nếu thiếu tài sản hoặc backend, hoàn thành phần khả thi và ghi blocker thay vì giả lập production.

## 12. Definition of Done — tiêu chí nghiệm thu bắt buộc

- [ ] Đã đọc repo, xác định stack/route/data source, giữ nguyên các thay đổi không liên quan.
- [ ] Toàn bộ 8 trang đã được cập nhật; không chỉ sửa homepage hoặc tạo mockup rời.
- [ ] Xanh dương là màu nhận diện chủ đạo; logo và tên MID giữ đúng, palette/token nhất quán.
- [ ] Hero rõ value proposition, CTA đúng ngữ cảnh, contrast được kiểm tra.
- [ ] Không còn placeholder hiển thị công khai, số liệu `[số]`, bài viết mẫu, ảnh giả mang danh MID hoặc thông tin bịa đặt.
- [ ] Có bố cục editorial đa dạng, không lạm dụng Card/Badge; grid, typography và spacing rõ ràng.
- [ ] Header/menu/footer/breadcrumb nhất quán; không có footer lặp nếu lỗi đã được xác nhận.
- [ ] Filter sản phẩm/tin tức, tabs giải pháp, CTA, liên kết, catalogue, tài liệu và tìm chi nhánh được kiểm thử nếu có chức năng tương ứng.
- [ ] Product detail và form RFQ sử dụng dữ liệu thật; submit, validation, loading, success/error đúng backend. Không fake success.
- [ ] Hành trình tư vấn, báo giá và hỗ trợ không bị gián đoạn bởi redesign.
- [ ] Kiểm tra viewport desktop/laptop/tablet/mobile, không overflow ngoài trường hợp hợp lệ, không clipping chữ tiếng Việt.
- [ ] Trang Giới thiệu đã thay timeline tĩnh bằng Transport Journey tại đúng vị trí; dữ liệu lịch sử được xác minh, xe SVG bám centerline theo scroll, xoay theo tiếp tuyến, scroll xuống/lên đều hoạt động, milestone reveal/visited đúng và connector không lệch.
- [ ] Transport Journey đã test initial-load-in-section, fast scroll, resize/orientation, mobile 320–430px, reduced motion, JavaScript-off fallback, keyboard/screen reader và không có RAF chạy liên tục khi dừng.
- [ ] Kiểm tra keyboard, focus, contrast, form labels, alt text, zoom/reflow và reduced motion; ghi kết quả và hạn chế WCAG.
- [ ] Không có console error mới nghiêm trọng, broken link mới hoặc regression chức năng đã phát hiện.
- [ ] Build/lint/typecheck/test theo lệnh thực tế của repo đã chạy hoặc có lý do cụ thể chưa chạy; không ghi pass giả.
- [ ] Tối ưu hình ảnh, layout shift, tài nguyên tải trang; giữ SEO, analytics và bảo mật hiện hữu.
- [ ] Có screenshot desktop/mobile sau redesign nếu công cụ hỗ trợ và có báo cáo handoff minh bạch.

## 13. Deliverables cuối cùng

1. Source code đã được sửa trực tiếp trong dự án, không chỉ là báo cáo, prompt khác hoặc hình minh họa.
2. Shared Design System và component library được áp dụng thực tế cho toàn bộ phạm vi.
3. Screenshot before/after của các trang chính, desktop 1440px và mobile 390px; ưu tiên đủ 8 trang nếu môi trường hỗ trợ. Không tạo screenshot giả bằng hình sinh nếu không render được website.
4. Tài liệu `DESIGN_HANDOFF.md` tại vị trí phù hợp trong repo (hoặc cập nhật tài liệu thiết kế đang có), gồm:
   - Tóm tắt concept, route đã chỉnh và các component/tokens chính.
   - Với Transport Journey: mô tả data source/mốc lịch sử đã xác minh, path strategy desktop/mobile, cách map scroll progress → SVG path → truck transform, reduced-motion/no-JS fallback và kết quả 10 bài QA trong mục 7.2.
   - Danh sách vấn đề P0/P1/P2/P3, tình trạng `Done / Partial / Blocked / Not verified`.
   - Các file thay đổi, quyết định thiết kế quan trọng và lý do.
   - Danh sách ảnh, số liệu, chứng nhận, case study, API/credential hoặc nội dung còn thiếu; không chứa secret/PII.
   - Kết quả build/lint/test, viewport, accessibility, kiểm thử hành trình và performance thực sự đã chạy; ghi rõ kết quả chưa kiểm chứng.
   - Các vấn đề còn lại và bước cần con người cung cấp/xác nhận trước production.
5. Báo cáo cuối ngắn cho người dùng bằng tiếng Việt: đã làm gì, đã kiểm thử gì, chưa thể hoàn thành gì, và cách chạy/preview theo lệnh thực tế của repo.

**Tiêu chuẩn chất lượng nội bộ:** hướng tới ≥ 80/100 (Senior-level), mục tiêu 85/100 sau khi có đủ dữ liệu. Không tự chấm điểm cho hạng mục chưa kiểm chứng, không cam kết đạt chuẩn quốc tế hoặc tỷ lệ chuyển đổi chỉ dựa vào hình ảnh.

**Lệnh thực thi:** Hãy bắt đầu từ codebase hiện có. Đọc chỉ dẫn, xác minh thực trạng, thiết lập Design System màu xanh dương và trực tiếp redesign tất cả 8 trang. Hoàn thiện các chức năng liên quan trong phạm vi có thể, chạy kiểm thử, rà soát lần cuối và bàn giao. Không dừng ở việc phân tích hoặc đưa ra kế hoạch. Không tự deploy production, không bịa dữ liệu và không tuyên bố hoàn tất những việc chưa được kiểm chứng.
