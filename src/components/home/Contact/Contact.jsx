
import { useState } from "react";

import {
  SiYoutube,
  SiTelegram,
  SiTiktok,
  SiSnapchat,
  SiInstagram,
} from "react-icons/si";

import {
  Phone,
  ArrowUpRight,
} from "lucide-react";

import "./Contact.scss";

const contacts = [
  {
    name: "Telegram",
    username: "@Granit_Servic",
    url: "https://t.me/Granit_Servic",
    icon: SiTelegram,
  },
  {
    name: "TikTok",
    username: "@granit_servis",
    url: "https://www.tiktok.com/@granit_servis",
    icon: SiTiktok,
  },
  {
    name: "YouTube",
    username: "@Granit_Servis",
    url: "https://www.youtube.com/@Granit_Servis",
    icon: SiYoutube,
  },
  {
    name: "Snapchat",
    username: "Granit Servis",
    url: "https://snapchat.com/t/zztqFbz1",
    icon: SiSnapchat,
  },
  {
    name: "Instagram",
    username: "@granit_servis",
    url: "https://www.instagram.com/brend_stones/",
    icon: SiInstagram,
  },
];

const translations = {
  uz: {
    label: "ALOQA",
    title: "Keling, loyihangizni",
    highlight: "birgalikda yaratamiz.",
    description:
      "Biz bilan bog'laning. Sizning g'oyangizni sifatli va nafis loyihaga aylantiramiz.",
    info: "BOG'LANISH",
    formLabel: "BIZGA YOZING",
    name: "Ismingiz",
    phone: "Telefon raqamingiz",
    message: "Loyihangiz haqida yozing...",
    submit: "Xabar yuborish",
    loading: "Yuborilmoqda...",
    success: "Xabaringiz muvaffaqiyatli yuborildi!",
    error: "Xatolik yuz berdi. Qayta urinib ko'ring.",
    sendError: "Xabar yuborilmadi. Qayta urinib ko'ring.",
  },

  ru: {
    label: "КОНТАКТЫ",
    title: "Давайте создадим ваш проект",
    highlight: "вместе.",
    description:
      "Свяжитесь с нами. Мы превратим вашу идею в качественный и элегантный проект.",
    info: "КОНТАКТНАЯ ИНФОРМАЦИЯ",
    formLabel: "НАПИШИТЕ НАМ",
    name: "Ваше имя",
    phone: "Ваш номер телефона",
    message: "Расскажите о вашем проекте...",
    submit: "Отправить сообщение",
    loading: "Отправка...",
    success: "Ваше сообщение успешно отправлено!",
    error: "Произошла ошибка. Попробуйте ещё раз.",
    sendError: "Не удалось отправить сообщение. Попробуйте ещё раз.",
  },

  en: {
    label: "CONTACT",
    title: "Let's create your project",
    highlight: "together.",
    description:
      "Get in touch with us. We will turn your idea into a high-quality and elegant project.",
    info: "GET IN TOUCH",
    formLabel: "WRITE TO US",
    name: "Your name",
    phone: "Your phone number",
    message: "Tell us about your project...",
    submit: "Send message",
    loading: "Sending...",
    success: "Your message has been sent successfully!",
    error: "An error occurred. Please try again.",
    sendError: "Message could not be sent. Please try again.",
  },
};

function Contact({ language = "uz" }) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const t = translations[language] || translations.uz;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const contactData = {
      name: data.get("name"),
      phone: data.get("phone"),
      message: data.get("message"),
    };

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(
        "http://localhost:5001/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(contactData),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(t.sendError);
      }

      setStatus({
        type: "success",
        message: t.success,
      });

      form.reset();

    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "error",
        message: error.message || t.error,
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="contact-label">{t.label}</span>

          <h2>
            {t.title}
            <span> {t.highlight}</span>
          </h2>

          <p>{t.description}</p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <span className="info-label">{t.info}</span>

            <a
              href="tel:+998943169899"
              className="contact-phone"
            >
              <Phone size={22} />
              +998 94 316 98 99
              <ArrowUpRight size={20} />
            </a>

            <div className="contact-socials">
              {contacts.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-item"
                    key={item.name}
                  >
                    <Icon size={22} />

                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.username}</p>
                    </div>

                    <ArrowUpRight size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="contact-form-wrapper">
            <span className="info-label">{t.formLabel}</span>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <input
                type="text"
                name="name"
                placeholder={t.name}
                required
                disabled={loading}
              />

              <input
                type="tel"
                name="phone"
                placeholder={t.phone}
                required
                disabled={loading}
              />

              <textarea
                name="message"
                placeholder={t.message}
                rows="4"
                required
                disabled={loading}
              />

              <button type="submit" disabled={loading}>
                {loading ? t.loading : t.submit}
                {!loading && <ArrowUpRight size={20} />}
              </button>

              {status.message && (
                <p
                  className={`contact-status ${status.type}`}
                  role="status"
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
