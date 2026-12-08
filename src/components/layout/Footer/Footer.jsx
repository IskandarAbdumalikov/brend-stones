
import "./Footer.scss";
import { Phone, ArrowUpRight } from "lucide-react";
import {
  SiTelegram,
  SiInstagram,
  SiTiktok,
  SiYoutube,
} from "react-icons/si";

const translations = {
  uz: {
    description:
      "Tabiiy toshlar va zamonaviy dizayn orqali makoningizga o'zgacha ko'rinish beramiz.",
    navigation: "Tezkor havolalar",
    contact: "Biz bilan bog'laning",
    navLinks: [
      { title: "Bosh sahifa", href: "#home" },
      { title: "Xizmatlar", href: "#services" },
      { title: "Loyihalar", href: "#projects" },
      { title: "Biz haqimizda", href: "#about" },
      { title: "Aloqa", href: "#contact" },
    ],
    copyright: "Barcha huquqlar himoyalangan.",
  },

  ru: {
    description:
      "Придаём вашему пространству особый вид с помощью натурального камня и современного дизайна.",
    navigation: "Быстрые ссылки",
    contact: "Свяжитесь с нами",
    navLinks: [
      { title: "Главная", href: "#home" },
      { title: "Услуги", href: "#services" },
      { title: "Проекты", href: "#projects" },
      { title: "О нас", href: "#about" },
      { title: "Контакты", href: "#contact" },
    ],
    copyright: "Все права защищены.",
  },

  en: {
    description:
      "We transform your space with natural stone and modern design.",
    navigation: "Quick Links",
    contact: "Get in touch",
    navLinks: [
      { title: "Home", href: "#home" },
      { title: "Services", href: "#services" },
      { title: "Projects", href: "#projects" },
      { title: "About Us", href: "#about" },
      { title: "Contact", href: "#contact" },
    ],
    copyright: "All rights reserved.",
  },
};

const socials = [
  {
    icon: SiTelegram,
    url: "https://t.me/Granit_Servic",
    name: "Telegram",
  },
  {
    icon: SiInstagram,
    url: "https://www.instagram.com/brend_stones/",
    name: "Instagram",
  },
  {
    icon: SiTiktok,
    url: "https://www.tiktok.com/@granit_servis",
    name: "TikTok",
  },
  {
    icon: SiYoutube,
    url: "https://www.youtube.com/@Granit_Servis",
    name: "YouTube",
  },
];

const Footer = ({ language = "uz" }) => {
  const t = translations[language] || translations.uz;

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              BREND <span>STONES</span>
            </a>

            <p>{t.description}</p>
          </div>

          <div className="footer-navigation">
            <h3>{t.navigation}</h3>

            <ul>
              {t.navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>
                    {link.title}
                    <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h3>{t.contact}</h3>

            <a
              href="tel:+998943169899"
              className="footer-phone"
            >
              <Phone size={17} />
              +998 94 316 98 99
            </a>

            <div className="footer-socials">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                  >
                    <Icon size={19} />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 BREND STONES. {t.copyright}
          </p>

          <p>Quality • Design • Perfection</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
