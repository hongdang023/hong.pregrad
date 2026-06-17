// POST /api/admin/data - Fetch full RSVP data and statistics (requires password auth)
export async function onRequestPost(context) {
  try {
    const data = await context.request.json();
    const { password } = data;

    // Check password against environment variable
    const adminPassword = context.env.ADMIN_PASSWORD || "pregrad2026";
    
    if (password !== adminPassword) {
      return new Response(JSON.stringify({ error: "Sai mật khẩu truy cập" }), {
        status: 401,
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*"
        }
      });
    }

    const kv = context.env.PREGRAD_KV;
    if (!kv) {
      // Mock stats and list if KV is not bound
      return new Response(JSON.stringify({
        success: true,
        stats: { total: 0, groups: {}, slots: {} },
        guests: []
      }), {
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*"
        }
      });
    }

    // List all rsvp keys
    const listResult = await kv.list({ prefix: "rsvp:" });
    const guests = [];
    const stats = {
      total: 0,
      groups: { "Cấp 3": 0, "Đại học": 0, "Gia đình": 0, "Khác": 0 },
      slots: { "Cả buổi": 0, "Sáng": 0, "Khung giờ 1": 0, "Khung giờ 2": 0, "Khung giờ 3": 0 }
    };

    for (const keyObj of listResult.keys) {
      const val = await kv.get(keyObj.name);
      if (val) {
        try {
          const record = JSON.parse(val);
          guests.push(record);
          
          stats.total++;
          
          // Stats aggregation
          if (stats.groups[record.group] !== undefined) {
            stats.groups[record.group]++;
          } else {
            stats.groups[record.group] = 1;
          }

          if (stats.slots[record.slot] !== undefined) {
            stats.slots[record.slot]++;
          } else {
            stats.slots[record.slot] = 1;
          }
        } catch (e) {
          // Ignore parse errors
        }
      }
    }

    // Sort guests newest first
    guests.reverse();

    return new Response(JSON.stringify({
      success: true,
      stats,
      guests
    }), {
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

// Handle preflight options requests
export async function onRequestOptions() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}
