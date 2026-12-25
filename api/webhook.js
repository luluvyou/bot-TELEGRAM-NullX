module.exports = async (req, res) => {
  try {
    // 1. Pastikan token ada
    if (!process.env.BOT_TOKEN) {
      throw new Error("BOT_TOKEN belum diatur di Environment Variables Vercel");
    }

    // 2. Hanya proses request POST dari Telegram
    if (req.method !== 'POST') {
      return res.status(200).send('Bot aktif');
    }

    const { message } = req.body || {};
    if (message && message.text) {
      const token = process.env.BOT_TOKEN;
      const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: message.chat.id,
          text: `Bot nyala! Kamu bilang: ${message.text}`
        })
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(`Telegram API error: ${response.status} - ${errorBody}`);
      }
    }

    res.status(200).send('OK');
  } catch (error) {
    // 3. Catat error di log Vercel agar bisa dilihat
    console.error("Webhook Error:", error.message);
    // 4. Kembalikan status 200 ke Telegram agar tidak mengirim ulang terus-menerus
    res.status(200).send('Error logged');
  }
};