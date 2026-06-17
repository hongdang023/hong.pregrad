# A2. Tech Stack & Required Information

**Dự án:** Website mời khách tham dự chụp ảnh tốt nghiệp
**Mục tiêu:** Tạo file lưu trữ cấu trúc công nghệ sẽ sử dụng và các thông tin cần thiết từ chủ tiệc để chuẩn bị cho việc lập trình.

---

## I. Công nghệ sử dụng (Tech Stack)

Đã chốt sử dụng hệ sinh thái "All-in-one" của Cloudflare để đảm bảo tốc độ, đồng bộ và chuyên nghiệp.

1. **Frontend (Giao diện người dùng):**
   - **Cốt lõi:** HTML5, CSS3, JavaScript thuần (Vanilla JS).
   - **Công cụ Build:** Vite (Giúp đóng gói và khởi chạy dự án cực nhanh).
   - **Animation (Hiệu ứng):** GSAP (Thư viện tạo hiệu ứng chuyển động mượt mà).

2. **Backend & API (Xử lý dữ liệu & Cá nhân hóa):**
   - **Nền tảng:** Cloudflare Pages Functions (Serverless API).
   - **Nhiệm vụ:** 
     - Xử lý form RSVP gửi lên và cung cấp dữ liệu cho Admin Dashboard.
     - **Cá nhân hóa (Personalization):** Dùng `HTMLRewriter` kết hợp với URL ngắn (VD: `/i/anh-nam`) để chèn trực tiếp Tên và Danh xưng vào file HTML tĩnh tại Edge trước khi gửi cho khách (Không lộ tham số trên URL, bảo mật và tốc độ load siêu nhanh).

3. **Database (Cơ sở dữ liệu):**
   - **Công nghệ:** Cloudflare KV (Key-Value Store).
   - **Nhiệm vụ:** 
     - Lưu trữ danh sách khách mời dạng mapping (VD: key `anh-nam` -> value `{"name":"Nam", "title":"Anh"}`) phục vụ việc tự động gọi tên.
     - Lưu trữ kết quả RSVP sau khi khách điền (Tên, Nhóm, Khung giờ).

4. **Tiện ích bổ sung:**
   - **Gửi Email tự động:** EmailJS (Gửi email xác nhận ngay lập tức sau khi RSVP thành công).
   - **Google Calendar:** Sử dụng URL Template để khách bấm thêm sự kiện vào lịch cá nhân.

5. **Hosting (Lưu trữ web):**
   - **Nền tảng:** Cloudflare Pages (Miễn phí, an toàn, tốc độ siêu nhanh).

---

## II. Các thông tin cần cung cấp (To-Do List cho Chủ Tiệc)

Dưới đây là các thông tin bạn cần bổ sung để tôi có thể hoàn thiện code. Bạn có thể mở file này trên máy tính và điền trực tiếp vào chỗ trống:

### 1. Danh sách Nhóm Khách (Guest Groups)
*(Dùng để hiển thị trong Menu thả xuống của form RSVP và làm các mục phân loại trên Guest List).*
- [ ] Nhóm 1: `[Điền tên nhóm...]` (Ví dụ: Nhóm Đại học)
- [ ] Nhóm 2: `[Điền tên nhóm...]`
- [ ] Nhóm 3: `[Điền tên nhóm...]`
- [ ] ...

### 2. File Nhạc Nền (Background Music)
*(Nhạc sẽ tự động phát khi khách bấm vào nút Play hoặc tương tác với trang).*
- [ ] Link nhạc/File MP3: `[Điền link MP3 hoặc Youtube...]` *(Nếu chưa có, tôi sẽ gắn 1 bài mẫu acoustic nhẹ nhàng trước).*

### 3. Thông tin cho Email Xác Nhận (EmailJS)
- [ ] Tên người gửi hiển thị: `[Tên của bạn...]`
- [ ] Nội dung lời cảm ơn ngắn gọn trong Email: `[Điền nội dung...]`

### 4. Admin Dashboard
- [ ] Mật khẩu mong muốn để đăng nhập trang `admin.html`: `[Điền mật khẩu...]`
