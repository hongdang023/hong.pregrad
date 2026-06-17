// GET /api/guests - Retrieve the public guest list (emails & notes excluded for privacy)
export async function onRequestGet(context) {
  try {
    const kv = context.env.PREGRAD_KV;
    if (!kv) {
      console.warn("Cloudflare KV PREGRAD_KV not bound, returning empty list.");
      return new Response(JSON.stringify([]), {
        headers: { 
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*"
        }
      });
    }

    // Fetch list of keys starting with rsvp:
    const listResult = await kv.list({ prefix: "rsvp:" });
    const guests = [];

    // Fetch and parse the value of each key
    for (const keyObj of listResult.keys) {
      const val = await kv.get(keyObj.name);
      if (val) {
        try {
          const record = JSON.parse(val);
          // Return ONLY safe, public fields: name, group, slot
          guests.push({
            name: record.name,
            group: record.group,
            slot: record.slot
          });
        } catch (e) {
          console.error(`Error parsing RSVP value for key ${keyObj.name}:`, e.message);
        }
      }
    }

    // Sort guests so that the newest RSVPs show up at the top
    guests.reverse();

    return new Response(JSON.stringify(guests), {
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
