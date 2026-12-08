
require("dotenv").config();

async function sendTestMessage() {
  const token = process.env.BOT_TOKEN;
  const chatId = process.env.CHAT_ID;

  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: "🎉 BREND STONES!\n\nTelegram bot muvaffaqiyatli ulandi.\n\nEndi saytdan kelgan buyurtmalar shu yerga yuboriladi."
      })
    }
  );

  const data = await response.json();

  if (data.ok) {
    console.log("Xabar Telegramga muvaffaqiyatli yuborildi!");
  } else {
    console.log("Xatolik:", data.description);
  }
}

sendTestMessage();
