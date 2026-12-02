# MID Việt Nam — Design handoff

## Concept và phạm vi

Website demo áp dụng hướng Industrial Intelligence: xanh dương MID cho hành động và tiến độ, navy cho authority, nền trắng/xanh nhạt cho nội dung dài. Đã refactor xuyên suốt 8 route tĩnh: Trang chủ, Giới thiệu, Thành viên, Giải pháp, Sản phẩm, Gia công & Dịch vụ, Mạng lưới và Tin tức & Tài nguyên.

Theo yêu cầu chủ dự án, toàn bộ dữ liệu mẫu hiện có được giữ lại để phục vụ demo, bao gồm placeholder ảnh/số liệu và các mốc lịch sử 2017–2026. Chúng không được xem là dữ liệu production đã xác minh.

## Shared system đã áp dụng

- Token màu theo `design-pattern/AGENTS.md`: Navy `#0B2545`, Blue `#075DB5`, Bright Blue `#0D66C2`, surface/border/text semantic.
- Container tối đa 1280px; section rhythm 96px desktop, 64/56px tablet/mobile.
- Header phẳng ba vùng `logo | nav | CTA`, utility bar, mobile menu và một CTA `Nhận tư vấn & báo giá`.
- Header/footer và route footer được chuẩn hóa bằng shared CSS/JS hiện hữu; không thêm framework hoặc dependency.
- Skip link, focus-visible, reduced motion, semantic heading/landmark và live region cho các kết quả lọc.
- Responsive grid theo desktop/tablet/mobile; CTA/input giữ touch target tối thiểu khoảng 44–48px.

## Transport Journey — trang Giới thiệu

Nguồn dữ liệu là timeline mẫu có sẵn trong `about.html`: 2017, 2018–2019, 2020–2021, 2022, 2023, 2024, 2025, 2026. Nội dung được giữ nguyên và bổ sung tiêu đề ngắn để hỗ trợ scan.

- Desktop dùng SVG path chữ S trong `viewBox 0 0 1200 1900`; mobile dùng path riêng `viewBox 0 0 360 1900` đặt đường bên trái.
- Scroll progress của stage được clamp về `[0,1]`; truck dùng `getTotalLength()`, `getPointAtLength()` và `getScreenCTM()` để bám centerline.
- Góc truck lấy từ tiếp tuyến giữa điểm hiện tại và điểm lân cận; progress road và truck dùng cùng `currentProgress`.
- RAF chỉ chạy khi target khác current và dừng khi sai số dưới ngưỡng; không chặn wheel/touch, không scroll hijack.
- Marker/card lấy `data-progress`, được định vị lại khi resize/breakpoint; visited giữ nguyên khi cuộn ngược.
- Không JavaScript: toàn bộ danh sách mốc vẫn hiển thị; truck ẩn. Reduced motion: tắt truck/reveal và hiện toàn bộ nội dung.

### QA Transport Journey

| Bài kiểm tra | Trạng thái |
| --- | --- |
| Logic scroll xuống/lên và progress đồng bộ | Static verified; browser visual not verified |
| Fast scroll/Home/End không bỏ visited | Implemented by progress threshold; browser not verified |
| Initial load giữa section | Implemented in `recalculate()` |
| RAF dừng khi settle | Static verified |
| Resize/breakpoint chọn path đúng | Implemented; browser visual not verified |
| Mobile 320–430px | CSS implemented; browser visual not verified |
| Reduced motion | Implemented |
| JavaScript-off fallback | Implemented |
| Keyboard/screen reader order | Semantic `ol/li`; screen reader not run |
| Performance/layout thrashing | Không có loop vô hạn/dependency; profiler chưa chạy |

## Chức năng đã refactor

- Solutions tabs: click + keyboard Arrow/Home/End, URL state `?solution=`.
- Product filter: count thực tế và URL state `?category=`.
- Network locator: region filter kết hợp tìm kiếm, count, live status và empty state.
- News: category + search + pagination 6 bài/trang, live result status.
- RFQ: native constraint validation, focus trường lỗi và trạng thái demo rõ ràng; không fake backend success.
- Mobile navigation: Escape đóng, cập nhật ARIA và trả focus về trigger.

## Trạng thái theo ưu tiên

| Mức | Trạng thái | Ghi chú |
| --- | --- | --- |
| P0 | Done for demo | Dữ liệu mẫu được giữ theo chỉ định; không xem là dữ liệu production. |
| P1 | Done/Partial | Design system, header/footer, tabs/filter/form/locator hoàn thành; backend/map/CMS blocked. |
| P2 | Done/Partial | Đủ 8 route và Transport Journey; asset thật còn thiếu. |
| P3 | Partial | Reduced motion và interaction cơ bản có; chưa browser/performance audit. |

## Dữ liệu, tài sản và tích hợp còn thiếu

- CMS/API bài viết, bài nổi bật, ngày xuất bản và ảnh 16:9.
- Ảnh chính thức cho sản phẩm, nhà máy, đội ngũ, chứng nhận và giao diện mSOFT.
- File/URL thật của catalogue, hồ sơ năng lực, tài liệu API/FAQ, đăng nhập và tuyển dụng.
- Map provider/API key và tọa độ chi nhánh đã xác minh.
- Endpoint RFQ, server validation và quy tắc upload file.
- Xác nhận pháp lý cho số liệu, chứng nhận, đối tác, địa chỉ và claim đang dùng trong dữ liệu mẫu.

## Kiểm thử đã chạy

- `node --check script.js`: đạt.
- Structural scan 8 trang: mỗi trang đúng 1 H1, 1 main, 1 footer; không trùng ID; không thiếu fragment nội bộ.
- CSS brace balance: đạt trên toàn bộ file CSS.
- Chưa có browser/headless browser trong môi trường, nên chưa chụp screenshot 1440/390, chưa visual regression, contrast audit, screen-reader audit, Core Web Vitals hoặc backend integration.

## Trước production

1. Thay dữ liệu mẫu bằng asset/CMS đã duyệt mà không đổi component contract.
2. Kết nối backend form và map provider thật.
3. Chạy browser QA ở 320, 375, 390, 768, 1024, 1280, 1440, 1920px.
4. Kiểm tra focus, zoom 200%, text spacing, contrast và screen reader.
5. Chạy Lighthouse/lab performance và kiểm tra console/broken links trên môi trường tích hợp.
