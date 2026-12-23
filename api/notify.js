export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return res.status(200).json({ ok: false });
  const d = (req.body && req.body.data) || {};
  if (req.body.type !== "NEW EVOBIKE ORDER") return res.status(200).json({ ok: true });
  const text = "NEW EVOBIKE ORDER\n\nBike: " + d.bike + "\nPrice: " + d.price +
    "\nName: " + d.name + "\nPhone: " + d.phone + "\nEmail: " + d.email +
    "\nCountry: " + d.country + "\nCity: " + d.city + "\nAddress: " + d.address;
  await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text: text })
  });
  return res.status(200).json({ ok: true });
}
