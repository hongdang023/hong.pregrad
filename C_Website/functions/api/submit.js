// POST /api/submit - Save guest RSVP to Cloudflare KV and send confirmation email
export async function onRequestPost(context) {
  try {
    const data = await context.request.json();
    const { name, email, group, slot, note } = data;
    
    // Server-side validation
    if (!name || !email || !group || !slot) {
      return new Response(JSON.stringify({ error: "Vui lòng điền đầy đủ thông tin bắt buộc" }), {
        status: 400,
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*"
        }
      });
    }

    const kv = context.env.PREGRAD_KV;
    if (kv) {
      // Save record to KV
      const timestamp = Date.now();
      const rand = Math.random().toString(36).substring(2, 6);
      const key = `rsvp:${timestamp}_${rand}`;
      
      const record = {
        name,
        email,
        group,
        slot,
        note: note || "",
        timestamp: new Date().toISOString()
      };
      
      await kv.put(key, JSON.stringify(record));
      console.log(`Successfully saved guest RSVP with key: ${key}`);
    } else {
      console.warn("Cloudflare KV PREGRAD_KV is not bound. Skipping DB storage.");
    }

    // Outgoing confirmation email using Resend API (if API Key is configured in Cloudflare env)
    if (context.env.RESEND_API_KEY) {
      const resendApiKey = context.env.RESEND_API_KEY;
      try {
        const emailResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${resendApiKey}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            from: "Chụp ảnh Tốt nghiệp <onboarding@resend.dev>", // Resend default domain sandbox email
            to: email,
            subject: "Xác nhận tham gia Lễ Tốt Nghiệp của Hồng 🎓",
            html: `
              <div style="font-family: Arial, sans-serif; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 20px; border: 2px solid #1e1e1e; border-radius: 8px; background-color: #f5eedc;">
                <h2 style="color: #e76f51; text-align: center;">Cảm ơn bạn đã xác nhận tham dự! 🎉</h2>
                <p>Chào bạn <strong>${name}</strong>,</p>
                <p>Hồng rất vui khi bạn sẽ đến chung vui cùng Hồng tại buổi chụp hình kỷ yếu tốt nghiệp sắp tới.</p>
                <div style="background-color: #ffffff; padding: 15px; border-left: 5px solid #fcca46; margin: 20px 0; border-radius: 4px;">
                  <p style="margin: 5px 0;"><strong>📅 Thời gian:</strong> 14h00 - 18h00 Chủ Nhật, ngày 21/06/2026</p>
                  <p style="margin: 5px 0;"><strong>📍 Địa điểm:</strong> Đại học Kinh tế Quốc dân (NEU)</p>
                  <p style="margin: 5px 0;"><strong>⏰ Khung giờ bạn chọn:</strong> ${slot}</p>
                </div>
                <p><strong>Lưu ý di chuyển:</strong> Bạn đi vào bằng cổng Trần Đại Nghĩa hoặc Phố Vọng. Đối diện cổng có chỗ gửi xe máy rất tiện lợi.</p>
                <p>Khi đến trường hoặc nếu bị lạc đường, bạn hãy alo ngay cho Hồng qua số điện thoại: <strong>0985.679.417</strong> nhé!</p>
                <hr style="border: none; border-top: 1px dashed #1e1e1e; margin: 20px 0;">
                <p style="text-align: center; font-style: italic; color: #555;">Hẹn gặp lại bạn vào Chủ Nhật tuần sau! 🎓</p>
              </div>
            `
          })
        });
        console.log("Resend API response status:", emailResponse.status);
      } catch (err) {
        console.error("Failed to send email via Resend:", err.message);
      }
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { 
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      }
    });

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { 
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
}

// Handle preflight requests
export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}
