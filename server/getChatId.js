
require("dotenv").config();

async function getChatId() {
  const token = process.env.BOT_TOKEN;

  if (!token) {
    console.log("BOT_TOKEN .env faylida topilmadi!");
    return;
  }

  const response = await fetch(
    `https://api.telegram.org/bot${token}/getUpdates`
  );

  const data = await response.json();

  if (!data.ok || data.result.length === 0) {
    console.log("Botga hali xabar kelmagan. Telegramda /start yuboring.");
    return;
  }

  const message = data.result[data.result.length - 1].message;

  console.log("Chat ID:", message.chat.id);
  console.log("Chat type:", message.chat.type);
}

getChatId();
