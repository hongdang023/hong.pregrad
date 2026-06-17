# A4. Đề xuất Cấu trúc Sitemap & Luồng Người DùnDựa trên phân tích website mẫu, các yêu cầu bổ sung của bạn và tài liệu Yêu cầu Chức năng (Functional Requirements), dưới đây là thiết kế luồng đi và cấu trúc trang web kỷ yếu của bạn. Trang web sẽ được thiết kế với **luồng 2 màn hình (2-screen flow)**: một màn hình Intro tự động phát video/nhạc, sau đó điều hướng sang trang nội dung chính.

## I. Luồng Người Dùng (Guest User Flow)

1. **Truy cập:** Khách mở link thiệp mời. Thay vì bắt nhập password, ta dùng URL có chứa sẵn định danh (VD: `?guest=minh`) để mang lại trải nghiệm mượt mà, ấn link là thấy tên mình luôn.
2. **Trải nghiệm Intro:** Video/Animation mở màn tự động phát. Màn hình hiển thị hình ảnh đẹp nhất với CTA Button "Mở thiệp mời". Âm nhạc tự động phát (sau lần chạm đầu tiên vào màn hình).
3. **Điều hướng (Navigation):** Khách ấn vào nút "Mở thiệp mời", hệ thống chuyển cảnh (transition) mượt mà sang trang chứa Nội dung chính.
4. **Đọc thông tin:** Xem lời mời cá nhân hóa, xem thông tin chi tiết về sự kiện (Thời gian, địa điểm, bản đồ).
5. **Tham khảo Concept:** Xem ý tưởng chụp ảnh "Not Your Typical Graduation" và gợi ý tạo dáng (Pose) qua link Canva.
6. **Xem FAQs:** Đọc các lưu ý quan trọng về cách di chuyển, cổng vào, chỗ gửi xe, cách liên lạc.
7. **Xác nhận (RSVP):** Điền form xác nhận tham gia (Đi / Không đi / Đi muộn), nhập Email và chọn khung giờ (chia block 1 tiếng).
8. **Xem danh sách (Guest List):** Tò mò xem những ai khác trong nhóm cũng đi.
9. **Hoàn tất:** Nhận thông báo thành công, nhận email xác nhận tự động, và tùy chọn thêm sự kiện vào Google Calendar.

---

## II. Chi tiết Cấu trúc Trang (Sitemap)

### Trang 1: Màn Hình Intro (Mở Màn)

Đây là màn hình đầu tiên người dùng nhìn thấy, chiếm toàn bộ khung hình (fullscreen).

- **Video/Animation:** Đoạn video ngắn hoặc hiệu ứng mở màn tự động phát để tạo sự chú ý (Lấy từ folder **Input** tôi đưa cho bạn)
- **CTA Button:** Nút "Mở thiệp mời". Khi người dùng ấn vào sẽ kích hoạt hiệu ứng chuyển cảnh sang Trang 2.

---

### Trang 2: Nội Dung Thiệp Mời (Main Content)

Trang này là một trang cuộn dài (long-scroll) chứa toàn bộ thông tin chi tiết về sự kiện.

#### 1. Section 1: Lời Mời & Câu Chuyện

- Lời mời chân thành. Ý nghĩa của cột mốc tốt nghiệp này đối với bạn.
- **Nội dung thư mời:**
  > "Thân gửi [xưng hô] [Tên người nhận],
  >
  > Hồng xin mời [xưng hô] đến tham gia chụp hình buổi Pre-Graduation. Hồng đã ấp ủ việc chụp choẹt này từ tít những ngày đang viết khoá luận (Ý là khoá luận chưa xong nhưng đã máu muốn lên guest list rồi chụp ảnh tốt nghiệp rồi :)))).
  >
  > Những trải nghiệm gần đây giúp Hồng nhận ra rằng Hồng tiến xa được như vậy chính là nhờ những mối nhân duyên với các anh chị em bè bạn xung quanh. Bởi ở bên mọi người, Hồng là chính Hồng thui, chả cần giả vờ là ai khác.
  >
  > Đây tạm coi là cột mốc to to đánh dấu trên hành trình trưởng thành của Hồng, giúp Hồng nhận ra aha ra là mình vẫn còn trẻ trung lắm ấy, mới là em sinh viên 22 tuổi chuẩn bị ra trường thôi mà. Đây và cũng là lần đầu trong đời book hẳn photoshoot cá nhân luôn, nên run phết. Nên mời [xưng hô] [Tên người nhận] đến run cùng Hồng.
  >
  > Concept của buổi này là "Not Your Typical Graduation", chả có dress code gì cả, mỗi người là một màu sắc và cứ tự nhiên là mình nhất có thể là quá okie rồi ^^
  >
  > Mong được gặp [xưng hô] tại buổi chụp nhé <3
  >
  > Thân mến,
  > Hồng"

#### 2. Section 2: Thời Gian & Địa Điểm (The Details)

- **Thời gian cụ thể:** 14h00 - 18h00, Chủ nhật, ngày 21/06/2026.
- **Địa điểm:** Toà A2 trường Đại học Kinh tế Quốc dân (NEU).
- **Bản đồ:** Tích hợp Google Maps (FR1.2), khu vực gửi xe, điểm hẹn.

#### 3. Section 3: Góc Chuẩn Bị (Concept & Posing)

- Giới thiệu ngắn về concept chụp: "Not Your Typical Graduation", chả có dress code gì cả, mỗi người là một màu sắc.
-
- **Nút/Link liên kết:** Tham khảo Concept và Gợi ý tạo dáng tại [Link Canva](https://canva.link/y8yp0nd038yc9c0).

#### 4. Section 4: Các Câu Hỏi Thường Gặp (FAQs - FR1.3)

Sử dụng thiết kế Accordion (Mở/Thu gọn) cho các thông tin quan trọng:

- **Cổng vào & Gửi xe:** _"Đi vào bằng cổng Trần Đại Nghĩa hoặc Phố Vọng (Cổng Giải Phóng chỉ cho Ô tô vào). Nếu gửi xe thì ngay đối diện các cổng này đều có chỗ gửi."_
- **Cách liên lạc khi đến nơi:** _"Vì NEU rất rộng nên khi đến nơi, mọi người cứ nhắn tin Messenger cho Hồng hoặc alo trực tiếp qua số: **0985.679.417** nhé!"_

#### 5. Section 5: Form Xác Nhận Tham Dự (RSVP - FR1.4)

- **Các trường thông tin:**
  - Trạng thái: Đi / Không đi / Đi muộn.
  - Email (Email input - dùng để nhận thư xác nhận và gửi lịch).
  - Khung giờ dự kiến đến (Dropdown/Radio): Chia theo block 1 tiếng (14h00 - 15h00, 15h00 - 16h00, 16h00 - 17h00, 17h00 - 18h00).
- Nút Submit (Có trạng thái Loading/Validation - FR1.5).
- **Hành động sau khi Submit:**
  - Hiển thị Modal Cảm ơn (FR1.7).
  - Nút "Thêm vào Google Calendar" (FR1.7).
  - Gửi Email xác nhận tự động (FR1.8).

#### 6. Section 6: Ai sẽ đến? (Guest List - FR1.6)

- Hiển thị danh sách khách mời đã RSVP thành công.
- **Lọc danh sách theo nhóm:** Để tăng tính riêng tư và cá nhân hóa, hệ thống **chỉ hiển thị những khách mời thuộc cùng nhóm** với người đang xem. Ví dụ: Khách mời thuộc nhóm MO sẽ chỉ thấy danh sách những người có ID bắt đầu bằng MO (MO1, MO2, MO3...), không thể xem danh sách của các nhóm khác.
- _Lưu ý bảo mật: Chỉ hiển thị Tên, không hiển thị Email._

#### 7. Footer

- Lời cảm ơn chốt lại và một bức ảnh dễ thương.
- Nút "Lên đầu trang".

---

## III. Luồng Quản Trị Viên (Admin Flow & Sitemap)

_(Dành riêng cho chủ tiệc tại đường dẫn `/admin.html`)_

### 1. Luồng Thao Tác (Admin Flow)

1. **Đăng nhập:** Truy cập `/admin.html` và nhập mật khẩu bảo vệ.
2. **Quản lý Khách Mời:**
   - Xem danh sách toàn bộ khách mời ban đầu (Import từ CSV).
   - **Thêm/Sửa/Xóa khách:** Có thể thêm khách mời mới trực tiếp trên giao diện Admin (ví dụ lúc nhớ ra thiếu người), sửa thông tin, hoặc xóa người khỏi danh sách.
   - Copy các URL cá nhân hóa (VD: `domain.com/?guest=minh`) để đi gửi cho từng người.
3. **Theo dõi RSVP:** Xem nhanh có ai mới xác nhận tham gia hay không.
4. **Kiểm tra Thống kê:** Nhìn số liệu tổng hợp (bao nhiêu người đi nhóm nào, khung giờ nào) để chuẩn bị đón tiếp.
5. **Xuất Dữ Liệu:** Có thể copy danh sách những người đã đăng ký để tiện check-in ngày sự kiện.

### 2. Cấu trúc Trang Admin (Dashboard)

Trang Admin sẽ được thiết kế thành một Dashboard tối giản gồm các phần:

- **Cổng Đăng Nhập:** Yêu cầu nhập mật khẩu (FR2.1). Chỉ khi nhập đúng mới load dữ liệu bên trong.
- **Thống Kê Tổng Quan:** Các thẻ (cards) hiển thị: Tổng khách dự kiến, Số lượng đã RSVP, Thống kê theo khung giờ/nhóm (FR2.2).
- **Tab 1 - Quản lý Link Mời (Guest Links):**
  - Hiển thị bảng danh sách khách mời.
  - **Nút "Thêm khách mời":** Cho phép chủ tiệc tạo nhanh 1 ID mới.
  - **Nút "Xóa/Sửa":** Để quản lý thông tin ở từng dòng khách mời.
  - Nút **"Copy Link"** cho từng khách (Ví dụ bấm vào sẽ tự copy `domain.com/?guest=minh` vào clipboard) để chủ tiệc tiện gửi qua chat.
  - Hiển thị trạng thái của người đó: _Chờ phản hồi_ / _Đã xác nhận_.
- **Tab 2 - Bảng Dữ Liệu RSVP (RSVP Responses):**
  - Bảng tổng hợp chi tiết những form khách đã submit (FR2.3).
  - Bao gồm: Tên (lấy từ dữ liệu hệ thống), Khung giờ, Nhóm, Trạng thái (Đi/Không).
