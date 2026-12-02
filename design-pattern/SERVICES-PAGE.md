# Trang Gia công & Dịch vụ — MID Việt Nam

Trang `../services.html` dùng style tại `../services.css`, hành vi form trong `../script.js` và header/footer chung của website.

## Cấu trúc

- Banner giới thiệu và sáu anchor tới từng nhóm dịch vụ.
- Lưới sáu card dịch vụ, mỗi card ghi rõ đơn vị phụ trách.
- Dải năng lực MID Factory.
- Quy trình gia công năm bước.
- Biểu mẫu yêu cầu báo giá và đính kèm tài liệu.

## Nhóm dịch vụ

1. Gia công SMT & lắp ráp — MID Factory.
2. Thiết kế phần cứng — MID Factory.
3. Gia công phần mềm — MID Software.
4. Xây dựng hạ tầng máy chủ — MID Software.
5. Đo kiểm và hợp chuẩn, hợp quy — MID Việt Nam.
6. Tổng đài và điều phối kỹ thuật — MID Care.

Mỗi card dùng số thứ tự `34px`, H2 `24px`, body và danh sách `14px`. Nội dung kỹ thuật, tiêu chuẩn và phạm vi dịch vụ phải được đơn vị phụ trách phê duyệt.

## Năng lực nhà máy

- Dải navy có bốn chỉ số: số line SMT, công suất, diện tích và ISO 9001:2015.
- Các giá trị `[số]` và `[m²]` là placeholder, không được xuất bản trước khi có dữ liệu xác nhận.
- Địa chỉ nhà máy và phạm vi chứng nhận ISO phải đối chiếu hồ sơ pháp lý, chứng nhận còn hiệu lực.

## Quy trình gia công

- Năm bước: tiếp nhận, báo giá, mẫu thử, sản xuất loạt và giao hàng.
- Quy trình hiện mô tả luồng cấp cao; cần bổ sung SLA, điều kiện duyệt mẫu, QC/QA, thanh toán và giao nhận trong tài liệu nghiệp vụ.

## Form báo giá

- Trường bắt buộc: dịch vụ, công ty, người liên hệ, điện thoại, email và mô tả yêu cầu.
- Cho phép chọn file PDF, Office, ZIP/RAR và Gerber. Đây chỉ là giới hạn giao diện; backend phải kiểm tra lại MIME, dung lượng, virus và quyền truy cập.
- JavaScript hiện kiểm tra HTML validity, focus trường lỗi đầu tiên và hiển thị trạng thái trong vùng `aria-live`.
- Bản demo không gửi dữ liệu ra ngoài. Cần tích hợp API/CRM, consent bảo mật, CSRF, rate limit, upload an toàn và thông báo thành công/thất bại từ máy chủ.
- Không ghi file đính kèm hoặc dữ liệu khách hàng vào log công khai.

## Responsive và accessibility

- Lưới dịch vụ: 3 cột desktop, 2 cột tablet, 1 cột mobile.
- Năng lực và quy trình tự chuyển 4/5 cột xuống 2 rồi 1 cột.
- Label liên kết trực tiếp với control qua cấu trúc bao; input có focus outline rõ.
- Status form dùng `role="status"` và `aria-live="polite"`.

## Dữ liệu cần bổ sung

- Số line SMT, công suất, diện tích nhà xưởng.
- Hồ sơ ISO và các QCVN áp dụng thực tế.
- Email/SĐT đầu mối từng dịch vụ.
- Endpoint nhận báo giá, CRM routing và chính sách lưu trữ dữ liệu.
- Giới hạn dung lượng và loại file đính kèm được phép.
