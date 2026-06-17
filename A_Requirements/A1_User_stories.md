# A1. User Stories & Jobs-To-Be-Done (JTBD)

**Dự án:** Website mời khách tham dự chụp ảnh tốt nghiệp
**Thời gian:** 14h00 - 18h00 Chủ Nhật, ngày 21/06
**Địa điểm:** Đại học Kinh tế Quốc dân

---

## I. 02 Stakeholders chính và JTBD (Đã tinh chỉnh theo nhu cầu)

| Stakeholder (Đối tượng) | Phân loại JTBD | Jobs-To-Be-Done (Nhiệm vụ cần hoàn thành) | Ý nghĩa khi thiết kế Website |
| :--- | :--- | :--- | :--- |
| **1. Khách mời** <br>*(Bạn bè các nhóm)* | **Functional** (Chức năng) | - Cần biết chính xác thời gian và địa điểm.<br>- Cần bản đồ và hướng dẫn gửi xe chi tiết để không bị lạc.<br>- Biết các lưu ý tế nhị về quà tặng/hoa qua phần FAQs.<br>- Cần lưu sự kiện vào lịch cá nhân (Google Calendar) và nhận email xác nhận. | Tích hợp bản đồ, FAQs khéo léo. Cung cấp nút "Add to Google Calendar" và hệ thống tự động gửi email sau khi điền RSVP. |
| | **Emotional** (Cảm xúc) | - Muốn hòa mình vào không khí vui vẻ ngay từ khi mở thiệp mời.<br>- Thấy được sự đầu tư, chỉn chu và phá cách của chủ tiệc. | Thiết kế web độc đáo, có hiệu ứng chuyển động (animation) ấn tượng và có nhạc nền (background music) tự động phát. |
| | **Social** (Xã hội) | - Muốn biết có những ai cùng nhóm bạn của mình sẽ tham gia (Guest list theo nhóm). | Hiển thị danh sách khách mời (Guest list) theo từng nhóm (Ví dụ: Bạn Đại học, Bạn Cấp 3...) để họ dễ dàng rủ nhau đi chung. |
| **2. Chủ tiệc** <br>*(Tân cử nhân)* | **Functional** (Chức năng) | - Thu thập được RSVP chi tiết (Ai đi, thuộc nhóm nào, khung giờ nào).<br>- Tự động hóa khâu nhắc lịch và xác nhận (Gửi email, Google Calendar). | Form RSVP cho phép khách chọn nhóm và khung giờ. Tích hợp giải pháp gửi email tự động (vd: EmailJS) để giảm tải việc báo danh thủ công. |
| | **Emotional** (Cảm xúc) | - Tự hào vì có một thiệp mời "rất nghệ" và "có gu", không cần dài dòng kể lể cá nhân nhưng vẫn đủ sức gây ấn tượng mạnh. | Tập trung vào UI/UX mượt mà, phá cách thay vì tập trung vào nội dung storytelling dài dòng hay Guestbook. |
| | **Social** (Xã hội) | - Không quan tâm nhiều đến việc share ảnh có thumbnail đẹp, chủ yếu cần nó hoạt động hiệu quả cho những người bạn đã được chọn lọc gửi link. | Không cần tối ưu Open Graph rườm rà, tập trung nguồn lực vào trải nghiệm thao tác trên form RSVP và Guest list. |

---

## II. User Stories

### 1. Đối với Khách mời (Bạn bè)
- **US1.1:** Là một người bạn, tôi muốn trang web hiển thị các thông tin cơ bản (thời gian, địa điểm) kèm hiệu ứng đẹp mắt và nhạc nền, để tôi có trải nghiệm thú vị ngay khi mở link.
- **US1.2:** Là một người bạn, tôi muốn xem bản đồ tương tác và hướng dẫn gửi xe, để tôi đến nơi dễ dàng.
- **US1.3:** Là một người bạn, tôi muốn đọc phần FAQs (Ví dụ: về hoa/quà, nơi tập trung), để tôi biết cách chuẩn bị sao cho tinh tế và đỡ bối rối.
- **US1.4:** Là người được mời, tôi muốn sau khi xác nhận tham dự (RSVP), tôi có thể bấm thêm sự kiện vào Google Calendar và nhận được một email xác nhận, để tôi không bị quên lịch.
- **US1.5:** Là một người bạn trong nhóm, tôi muốn xem danh sách những người khác trong nhóm mình đã xác nhận tham gia, để tôi tiện rủ rê và hẹn đi chung.

### 2. Đối với Chủ tiệc (Tân cử nhân)
- **US2.1:** Là chủ sự kiện, tôi muốn khách điền form RSVP có chọn nhóm (Cấp 3, Đại học...) và khung giờ, để tôi dễ dàng phân loại và điều phối lịch chụp hình.
- **US2.2:** Là chủ sự kiện, tôi muốn một hệ thống tự động gửi email cho khách sau khi họ RSVP, để tôi không phải nhắn tin xác nhận lại bằng tay.
- **US2.3:** Là chủ sự kiện, tôi muốn website có giao diện độc đáo, sáng tạo (nhiều animation), để tạo ấn tượng mạnh với khách mời mà không cần rườm rà về nội dung.
