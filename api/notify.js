export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const o = (body && body.data) || {};
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID || "6477524671";
    if (!token) {
      return res.status(500).json({ ok: false, error: "TELEGRAM_BOT_TOKEN missing in Vercel" });
    }
    const text =
"NEW EVOBIKE ORDER\n\n" +
"Bike: " + (o.bike || "-") + "\n" +
"Price: " + (o.price || "$100") + "\n" +
"Name: " + (o.name || "-") + "\n" +
"Phone: " + (o.phone || "-") + "\n" +
"Email: " + (o.email || "-") + "\n" +
"Country: " + (o.country || "-") + "\n" +
"City: " + (o.city || "-") + "\n" +
"Address: " + (o.address || "-") + "\n\n" +
"Customer was sent to WhatsApp to pay.";
    const tg = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: text })
    });
    const result = await tg.json();
    if (!result.ok) {
      return res.status(500).json({ ok: false, error: result.description || "Telegram failed" });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String(e) });
  }
}
