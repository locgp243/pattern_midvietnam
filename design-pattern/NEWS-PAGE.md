# Trang Tin tức & Tài nguyên

## Phạm vi triển khai

- Route demo: `../news.html`.
- Style riêng: `../news.css`; kế thừa token, header và footer từ `../styles.css`.
- Hành vi dùng chung: `../script.js`.
- Giữ cấu trúc tham chiếu gồm hero, bộ lọc, tìm kiếm, vùng bài viết, phân trang và tài nguyên hỗ trợ.

## Cấu trúc section

1. Hero ngắn với breadcrumb, H1 và mô tả phạm vi nội dung.
2. Thanh công cụ gồm sáu danh mục và ô tìm kiếm.
3. Vùng bài nổi bật và lưới bài viết được dành cho dữ liệu đã duyệt từ CMS.
4. Empty state được hiển thị khi chưa có bài hoặc không có kết quả phù hợp.
5. Khối tài nguyên tách biệt tin tức với ba hành động thật: gọi MID Care, gửi email yêu cầu tài liệu và gửi yêu cầu tư vấn.
6. Header/footer dùng chung toàn site; mục Tin tức có active state.

## Quy tắc dữ liệu bài viết

Theo yêu cầu của chủ dự án, giao diện demo tiếp tục giữ dữ liệu mẫu dạng `[Tiêu đề]`, `[Ngày đăng]` và `[Ảnh bài viết]` để phục vụ nghiệm thu bố cục. Các giá trị này phải được thay bằng CMS trước production; JavaScript vẫn hỗ trợ empty state khi filter/search không có kết quả.

Khi kết nối dữ liệu, mỗi bài cần tối thiểu:

- `id`, `slug`, `title`, `summary`;
- `category` thuộc một trong: `business`, `feature`, `guide`, `regulation`, `career`;
- ngày xuất bản ISO hợp lệ và ngày hiển thị tiếng Việt;
- ảnh 16:9 đã được phép sử dụng, có `alt` phù hợp;
- trạng thái xuất bản và cờ bài nổi bật;
- URL chi tiết hợp lệ.

Không tự tạo tin doanh nghiệp, nội dung pháp lý, tin tuyển dụng, tác giả hoặc ngày xuất bản. Featured article chỉ xuất hiện khi có bài được đánh dấu nổi bật từ nguồn chính thức.

## Hành vi filter, search và pagination

- Filter và search được kết hợp; thay đổi một điều kiện sẽ quay về trang 1.
- Mỗi trang hiển thị tối đa 6 bài.
- Số trang được tính từ số kết quả thực tế.
- Kết quả được thông báo bằng vùng `aria-live="polite"`.
- Filter dùng `button`, cập nhật `aria-pressed`; trang hiện tại dùng `aria-current="page"`.
- Khi dữ liệu rỗng, filter/search vẫn hoạt động ổn định và hiển thị `0 bài viết`.

## Typography và layout

- H1 dùng thang page hero của design system, co giãn bằng `clamp()`.
- Body và control kế thừa font chung của dự án.
- Grid bài viết mục tiêu: 3 cột desktop, 2 cột tablet, 1 cột mobile.
- Ảnh bài viết dùng tỷ lệ 16:9 khi có asset thật.
- Touch target của filter và pagination tối thiểu 44px.
- Card dùng radius 12–18px, border nhẹ; không dùng shadow dày.

## Accessibility

- Có một H1 nội dung chính, breadcrumb có nhãn, landmark `main`, `nav` và `footer` rõ ràng.
- Search có accessible name; filter và pagination dùng phần tử tương tác native.
- Focus ring không bị tắt.
- Empty state có `role="status"` và cung cấp hành động tiếp theo.
- Không dùng ảnh giả, text trong ảnh hoặc màu sắc đơn độc để truyền đạt trạng thái.

## SEO và route chi tiết

- Trang listing có title và meta description tiếng Việt.
- Khi có bài thật, route chi tiết cần canonical, H1 duy nhất, ngày xuất bản thật, nội dung có readable measure và liên kết bài liên quan.
- Chỉ thêm `Article` structured data khi nội dung, tác giả/ngày và URL đều có nguồn chính thức.

## Trạng thái và blocker trước production

- **Done:** layout, responsive CSS, filter, search, pagination, live status, empty state và dữ liệu mẫu phục vụ demo.
- **Blocked:** bài viết, ảnh, ngày xuất bản, featured article và route chi tiết production vì chưa có CMS/data đã duyệt.
- **Cần MID cung cấp:** endpoint hoặc export CMS, ảnh 16:9, taxonomy chính thức, URL tài liệu/API/FAQ, quy tắc phân quyền xuất bản.
- Không xem kiểm tra tĩnh là chứng nhận WCAG; cần browser QA ở các viewport mục tiêu sau khi có dữ liệu thật.
