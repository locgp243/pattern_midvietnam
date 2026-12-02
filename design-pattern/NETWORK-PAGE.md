# Trang Mạng lưới — MID Việt Nam

Trang `../network.html` dùng style tại `../network.css`, hành vi lọc trong `../script.js` và header/footer chung.

## Cấu trúc

- Banner có breadcrumb, H1, mô tả và bốn chỉ số mạng lưới.
- Bộ lọc vùng: Tất cả, Miền Bắc, Tây Nguyên, TP.HCM – Miền Đông và Miền Tây.
- Danh sách 13 địa điểm bên trái, bản đồ minh họa sticky bên phải.
- CTA đăng ký đại lý/đối tác địa phương.

## Bộ lọc khu vực

- Nút dùng `data-region-filter`; card dùng `data-region`.
- JavaScript cập nhật class active, `aria-pressed`, thuộc tính `hidden`, số điểm trên bản đồ và tên vùng trong `aria-live`.
- Bộ lọc là button thật nên hỗ trợ Tab, Enter và Space mặc định.
- Tablet đưa bản đồ lên trên danh sách; mobile xếp bộ lọc thành 1–2 cột.

## Card địa điểm

- Mỗi card gồm tên, loại địa điểm, địa chỉ, liên kết `tel:` và Google Maps.
- Link bản đồ mở tab mới với `rel="noopener"`.
- Nội dung dùng H2 `17px`, địa chỉ `14px`, action `13px`.
- Các URL Google Maps hiện dùng truy vấn địa chỉ. Khi có tọa độ chính xác nên thay bằng latitude/longitude hoặc place ID.

## Bản đồ

- Bản đồ hiện là placeholder trực quan; chưa tải SDK bên thứ ba nên trang demo chạy độc lập.
- Khi tích hợp bản đồ thật cần lazy-load, API key giới hạn domain, consent cookie nếu nhà cung cấp đặt cookie và fallback khi script lỗi.
- Marker không được chứa dữ liệu cá nhân của nhân viên hoặc khách hàng.

## Dữ liệu cần xác nhận

- Tên pháp lý, địa chỉ, số điện thoại và trạng thái hoạt động của đủ 13 địa điểm.
- Phân vùng hành chính sau thay đổi địa giới, đặc biệt An Giang, Phú Quốc, Trà Vinh/Vĩnh Long và TP.HCM.
- Số liệu 1 trụ sở, 1 nhà máy, 1 MID Care và 10 chi nhánh phải khớp danh sách thực tế.
- Địa chỉ nhà máy/trung tâm và phạm vi chi nhánh cần được Ban vận hành duyệt.
- Email tiếp nhận đăng ký đại lý, chính sách hợp tác và quy trình phân phối lead.

## Header và footer

- Nav `Mạng lưới` có `aria-current="page"`.
- Các trang hiện có đã trỏ menu Mạng lưới sang `network.html`.
- Footer dùng chung thông tin pháp lý, thành viên, chính sách, badge và social của toàn website.
