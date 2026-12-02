# Trang Giải pháp — MID Việt Nam

Tài liệu mô tả `../solutions.html` và `../solutions.css`. Trang dùng chung `styles.css`, `script.js`, header, footer và design token của toàn website.

## Quy chuẩn chung

- Container `1160px`; khoảng cách section desktop `96px`.
- H1 `42–60px`; H2 `34–48px`; body `16px`; nội dung card `14px`.
- Xanh sáng dùng cho tab active, nhãn, số bước và CTA; navy dùng cho tiêu đề và CTA cuối quy trình.
- Bố cục không giảm font để vừa màn hình; lưới chuyển cột theo breakpoint.

## 1. Banner giải pháp

- Banner nền xanh có pattern chấm, breadcrumb, H1 và đoạn mô tả.
- Nội dung xác định MID cung cấp thiết bị, nền tảng và dịch vụ trọn gói theo ngành.
- Tuyên bố phạm vi giải pháp phải khớp hồ sơ năng lực đã được duyệt.

## 2. Tab lĩnh vực

- Ba tab: Vận tải & logistics, Smarthome, IoT doanh nghiệp.
- Tab active nền xanh, chữ trắng; tab còn lại nền trắng, viền xanh nhạt.
- Cả ba lĩnh vực nằm trong **một tab panel dùng chung**. Nhấn tab chỉ thay nội dung giới thiệu, media, đối tượng phù hợp và tính năng tại cùng vị trí; trang không cuộn sang section khác.
- Component dùng `role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-controls`, `aria-labelledby` và `aria-selected`.
- Bàn phím hỗ trợ `ArrowLeft`, `ArrowRight`, `Home` và `End`. Chỉ tab active có `tabindex="0"`; panel không active dùng thuộc tính `hidden`.
- Mobile xếp ba tab thành một cột để vùng chạm đủ lớn.

## 3. Giám sát vận tải & logistics

- Bố cục hai cột: mô tả và nhóm khách hàng bên trái; ảnh/video minh họa bên phải.
- Nhãn `SẢN PHẨM CHỦ LỰC`, H2 `34–48px`, body `16px`.
- Nhóm phù hợp gồm doanh nghiệp vận tải, xe khách/xe buýt, logistics/chuỗi lạnh và cảng/kho bãi.
- Placeholder ảnh/video phải thay bằng media thật, không chứa biển số hoặc dữ liệu khách hàng chưa được phép công bố.
- Nội dung liên quan Nghị định 319 và quy định thiết bị giám sát phải được pháp chế kiểm tra về tên văn bản, phạm vi và hiệu lực.

## 4. Tính năng chính

- Lưới bốn card: GPS 5G eSIM, Camera AI Mobicam, cảm biến nhiên liệu/nhiệt độ và điều phối mSOFT.
- Card dùng H3 `17px`, body `14px`, border xanh xám và radius `16px`.
- Tính năng cảnh báo AI, độ chính xác, thời gian thực và eSIM phải khớp tài liệu kỹ thuật sản phẩm.

## 5. Mô hình triển khai ba đơn vị

- Ba card MID Factory, MID Software và MID Care, thể hiện trách nhiệm thiết bị – nền tảng – triển khai/hỗ trợ.
- Section dùng nền `--surface`; card có viền xanh trên để thể hiện chuỗi liên kết.
- Chứng nhận ISO, phạm vi bảo mật dữ liệu và hỗ trợ 24/7 cần được xác nhận.

## 6. Quy trình bốn bước

- Bốn bước: tiếp nhận yêu cầu, tùy biến giải pháp, triển khai và hỗ trợ lâu dài.
- Mỗi card có số lớn `36px`, H3 `19px`, mô tả và đơn vị phụ trách.
- Quy trình mô tả luồng bán hàng/triển khai cấp cao; cần đối chiếu SLA và quy trình vận hành thực tế.

## 7. CTA tư vấn

- CTA navy đặt ngay sau quy trình, gồm câu hỏi nhu cầu và nút “Nhận tư vấn miễn phí”.
- Email nhận yêu cầu, thời gian phản hồi và điều kiện “miễn phí” phải được xác nhận trước khi công bố.

## 8. Smarthome và IoT doanh nghiệp

- Hai lĩnh vực dùng cùng component và cùng vị trí với Vận tải: phần giới thiệu hai cột, nhóm khách hàng, media và bốn tính năng.
- Bộ tab chỉ xuất hiện một lần. JavaScript trong `script.js` đồng bộ trạng thái active, ARIA, focus và thuộc tính `hidden` của ba panel.
- Smarthome hướng tới hộ gia đình, căn hộ/biệt thự, chủ đầu tư và khách sạn/homestay. Bốn tính năng gồm camera an ninh, điều khiển thiết bị, kịch bản tự động và lắp đặt tận nơi.
- IoT doanh nghiệp hướng tới nhà máy, kho/cảng, nông nghiệp công nghệ cao và doanh nghiệp phát triển sản phẩm IoT. Bốn tính năng gồm thiết bị theo yêu cầu, nền tảng quản trị, hạ tầng riêng và hợp chuẩn/hợp quy.
- Placeholder media phải được thay bằng ảnh hoặc video thật. Hình Smarthome không được lộ không gian riêng tư; hình công nghiệp không được lộ dữ liệu vận hành hoặc bí mật nhà máy.
- Các tuyên bố về lưu trữ đám mây, ERP, bảo mật, sản xuất loạt và hồ sơ chứng nhận phải được đơn vị phụ trách xác nhận.

## 9. Header và footer dùng chung

- Nav `Giải pháp` có `aria-current="page"`.
- Trang chủ, Giới thiệu và Thành viên trỏ tới các file HTML tương ứng.
- Footer giữ nguyên thông tin công ty, link thành viên, chính sách, badge và social.
- Khi chuyển sang framework, tách header/footer thành component để bảo đảm cập nhật đồng bộ.

## 10. Dữ liệu và tài sản cần bổ sung

- Ảnh hoặc video minh họa vận tải đã được cấp quyền.
- Trang chi tiết Smarthome và IoT doanh nghiệp.
- Datasheet GPS, camera AI, cảm biến và mSOFT.
- Văn bản pháp lý, chứng nhận và tiêu chuẩn còn hiệu lực.
- Form tư vấn, CRM endpoint và quy trình phân phối lead.
