
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import "./Header.scss";
import logo from "../../../assets/images/header_logo.svg";

const Header = ({ language, onLanguageChange }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const translations = {
    uz: {
      home: "Bosh sahifa",
      about: "Biz haqimizda",
      services: "Xizmatlar",
      projects: "Loyihalar",
      contact: "Aloqa",
      contactButton: "Biz bilan bog‘laning",
    },
    ru: {
      home: "Главная",
      about: "О нас",
      services: "Услуги",
      projects: "Проекты",
      contact: "Контакты",
      contactButton: "Связаться с нами",
    },
    en: {
      home: "Home",
      about: "About Us",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
      contactButton: "Contact Us",
    },
  };

  const t = translations[language];

  const navLinks = [
    { title: t.home, href: "#home" },
    { title: t.about, href: "#about" },
    { title: t.services, href: "#services" },
    { title: t.projects, href: "#projects" },
    { title: t.contact, href: "#contact" },
  ];

  return (
    <header className="header">
      <div className="container header__container">

        <a href="#home" className="header__logo">
          <img src={logo} alt="BREND STONES Logo" />
        </a>

        <nav className={`header__nav ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.title}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <select
            aria-label="Select language"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
          >
            <option value="uz">UZ</option>
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </select>

          <a href="tel:+998943169899" className="header__contact">
            <Phone size={17} />
            <span>{t.contactButton}</span>
          </a>
        </div>

        <button
          className="header__menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
};

export default Header;
