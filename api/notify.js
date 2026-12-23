export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const { type, data, page, time } = req.body || {};
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({ ok: false, error: 'Missing Telegram env variables' });
  }

  let text = '🔔 EVOBIKE NOTIFICATION\n\n';
  text += 'Type: ' + (type || 'UNKNOWN') + '\n';
  if (page) text += 'Page: ' + page + '\n';
  text += 'Time: ' + (time || new Date().toLocaleString()) + '\n';

  if (data && Object.keys(data).length) {
    text += '\n--- Details ---\n';
    for (const [key, value] of Object.entries(data)) {
      if (value !== '' && value !== null && value !== undefined) {
        text += key + ': ' + value + '\n';
      }
    }
  }

  try {
    const tg = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: text })
    });

    const result = await tg.json();
    if (!result.ok) {
      return res.status(500).json({ ok: false, error: result.description });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ ok: false, error: 'Telegram request failed' });
  }
}
