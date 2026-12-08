
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("BREND STONES API is running!");
});

// Contact form API
app.post("/api/contact", async (req, res) => {
  try {
    const { name, phone, message } = req.body;

    // Ma'lumotlarni tekshirish
    if (!name?.trim() || !phone?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Barcha maydonlarni to'ldiring!"
      });
    }

    const text = `
🔔 YANGI MIJOZ MUROJAATI

👤 Ism: ${name.trim()}
📞 Telefon: ${phone.trim()}

💬 Xabar:
${message.trim()}

🏢 BREND STONES
🌐 Website orqali yuborildi
`;

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: process.env.CHAT_ID,
          text
        })
      }
    );

    const telegramData = await telegramResponse.json();

    if (!telegramData.ok) {
      console.error("Telegram error:", telegramData.description);

      return res.status(502).json({
        success: false,
        message: "Xabarni Telegramga yuborishda xatolik yuz berdi."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Xabaringiz muvaffaqiyatli yuborildi!"
    });

  } catch (error) {
    console.error("Server error:", error);

    return res.status(500).json({
      success: false,
      message: "Serverda xatolik yuz berdi."
    });
  }
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
