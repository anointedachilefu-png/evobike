export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  try {
    const o = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});

    const bike = o.bike || "-";
    const colour = o.colour || "-";
    const qty = o.qty || "1";
    const total = o.total || "$100";
    const name = o.name || "-";
    const phone = o.phone || "-";
    const email = o.email || "-";
    const country = o.country || "-";
    const city = o.city || "-";
    const address = o.address || "-";
    const note = o.note || "-";

    const text =
`NEW EVOBIKE ORDER

Bike: ${bike}
Colour: ${colour}
Quantity: ${qty}
Total: ${total}

Name: ${name}
WhatsApp: ${phone}
Email: ${email}
Country: ${country}
City: ${city}
Address: ${address}
Note: ${note}

evobike.store`;

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return res.status(500).json({ ok: false, error: "Telegram env missing" });
    }

    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: text
      })
    });

    const data = await tg.json();

    if (!data.ok) {
      return res.status(500).json({ ok: false, error: data.description || "Telegram failed" });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: String(err) });
  }
}
