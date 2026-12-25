module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(200).send('Bot aktif');
  }

  const { message } = req.body || {};
  if (message && message.text) {
    const token = process.env.BOT_TOKEN;
    await fetch(`https://api.telegram.org/bot${8668296534:AAEPL3OMQ04p-cV6K9rco8rDZ-43FIF3yNE}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: message.chat.id,
        text: `Bot nyala! Kamu bilang: ${message.text}`
      })
    });
  }
  res.status(200).send('OK');
};
