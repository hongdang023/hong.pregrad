# A3. Functional & Non-Functional Requirements (Yêu cầu Chức năng & Phi Chức năng)

**Dự án:** Website mời khách tham dự chụp ảnh tốt nghiệp
**Cơ sở dữ liệu & Hosting:** Cloudflare Ecosystem (Pages, Functions, KV)

---

## I. Functional Requirements (Yêu cầu Chức năng - FR)

Đây là những tính năng cụ thể mà hệ thống và người dùng có thể thực hiện được.

### 1. Phía Khách Mời (Guest UI - `index.html`)
- **FR1.1 (Music Player):** Người dùng có thể nghe nhạc nền tự động (sau tương tác chạm/click đầu tiên) và có nút bấm để Play/Pause (Bật/Tắt) âm thanh tùy ý.
- **FR1.2 (Event Info):** Người dùng xem được thời gian, địa điểm cụ thể và có bản đồ Google Maps tương tác (có thể zoom/pan).
- **FR1.3 (FAQs):** Người dùng có thể bấm để mở rộng/thu gọn các câu hỏi thường gặp (ví dụ: chỗ gửi xe, lưu ý quà tặng).
- **FR1.4 (RSVP Form):** Người dùng điền thông tin xác nhận tham gia bao gồm: Tên (Text input), Email (Email input), Nhóm khách (Dropdown), Khung giờ (Dropdown).
- **FR1.5 (Form Validation):** Hệ thống kiểm tra tính hợp lệ của form (không được bỏ trống trường nào, email phải đúng định dạng) trước khi cho phép nhấn nút Gửi.
- **FR1.6 (Guest List Viewer):** Người dùng có thể xem danh sách những người đã xác nhận tham gia, danh sách này được phân loại và hiển thị theo từng Nhóm khách (Ví dụ: Tab Cấp 3, Tab Đại học...).
- **FR1.7 (Success Modal & Calendar):** Sau khi gửi form thành công, hệ thống hiện thông báo cảm ơn (Popup/Modal) kèm một nút bấm "Add to Google Calendar" để tự động thêm sự kiện vào lịch chuẩn của khách.
- **FR1.8 (Email Confirmation):** Hệ thống tự động kích hoạt tích hợp (EmailJS) để gửi một email xác nhận đến địa chỉ email mà khách vừa nhập.

### 2. Phía Chủ Tiệc (Admin Dashboard - `admin.html`)
- **FR2.1 (Authentication):** Quản trị viên (Chủ tiệc) phải nhập đúng mật khẩu mới có quyền truy cập trang thống kê.
- **FR2.2 (Data Overview):** Quản trị viên xem được các số liệu tổng quan nhanh: Tổng số khách, Số lượng khách theo từng Nhóm, Số lượng khách theo từng Khung giờ.
- **FR2.3 (Guest Table):** Quản trị viên xem được bảng dữ liệu chi tiết của toàn bộ khách mời đã đăng ký.

### 3. Phía Máy chủ (Backend - Cloudflare Functions & KV)
- **FR3.1 (Submit API):** API (POST `/api/submit`) nhận dữ liệu từ form và lưu bản ghi (record) vào cơ sở dữ liệu Cloudflare KV.
- **FR3.2 (Fetch API):** API (GET `/api/guests`) lấy danh sách khách mời từ Cloudflare KV trả về cho Client. (Lưu ý: Để bảo mật, API khi gọi từ trang chủ chỉ trả về Tên và Nhóm, không trả về Email. API gọi từ Admin Dashboard mới trả về đầy đủ).

---

## II. Non-Functional Requirements (Yêu cầu Phi Chức năng - NFR)

Đây là những tiêu chuẩn về chất lượng, hiệu năng và bảo mật mà hệ thống cần đáp ứng.

### 1. Hiệu năng (Performance)
- **NFR1.1 (Tốc độ tải):** Tốc độ tải trang cực nhanh (Dưới 2 giây trên mạng 4G) nhờ được tối ưu hoá assets (bằng Vite) và phân phối qua mạng lưới CDN toàn cầu (Cloudflare Pages).
- **NFR1.2 (Độ mượt mà):** Các hiệu ứng chuyển động (Animation) do GSAP xử lý phải mượt mà, đạt mức 60 FPS (khung hình/giây) và không gây nặng/giật máy khi cuộn trang.

### 2. Trải nghiệm người dùng (Usability & UI/UX)
- **NFR2.1 (Mobile-First):** Giao diện phải được thiết kế Responsive tối ưu hoá cho điện thoại di động trước tiên (Mobile-first), vì dự kiến >90% khách mời sẽ mở link thiệp bằng smartphone. Các nút bấm (tap target) phải đủ lớn để dễ thao tác.
- **NFR2.2 (Trạng thái phản hồi):** Cung cấp phản hồi trực quan (Visual Feedback) lập tức trong mọi thao tác: Nút Submit có trạng thái loading (quay tròn) khi đang xử lý dữ liệu, hiển thị báo lỗi màu đỏ rõ ràng nếu người dùng điền sai form.

### 3. Bảo mật (Security)
- **NFR3.1 (Bảo mật thông tin):** Trang Admin phải được chặn bằng màn hình nhập mật khẩu. API trả dữ liệu hiển thị Guest List công khai tuyệt đối không chứa địa chỉ Email của khách mời để tránh rò rỉ dữ liệu cá nhân.
- **NFR3.2 (Bảo vệ dữ liệu):** Toàn bộ truy cập sử dụng kết nối mã hóa HTTPS.
- **NFR3.3 (Chống Spam):** Thêm cơ chế Debounce hoặc vô hiệu hóa (disable) nút Submit sau khi click lần đầu để tránh việc một người gửi duplicate nhiều lần dữ liệu liên tiếp do lag mạng.

### 4. Độ tin cậy và Tính khả dụng (Reliability & Availability)
- **NFR4.1:** Tận dụng hạ tầng Serverless của Cloudflare (Pages & Workers/Functions) giúp đảm bảo Uptime đạt 99.9%, không bao giờ có tình trạng "sập server" kể cả khi có nhiều người truy cập cùng lúc.

### 5. Khả năng bảo trì (Maintainability)
- **NFR5.1:** Mã nguồn tuân thủ tiêu chuẩn hiện đại, phân tách rõ ràng cấu trúc thư mục (`src/styles/`, `src/js/`, `functions/`) và viết comment đầy đủ để dễ dàng chỉnh sửa, nâng cấp về sau.
