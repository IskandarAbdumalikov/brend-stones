
import { ArrowUpRight, ChevronDown } from "lucide-react";
import "./Hero.scss";
import heroImage from "../../../assets/images/hero-stone.jpg";

const Hero = ({ language }) => {
  const translations = {
    uz: {
      eyebrow: "PREMIUM STONE SOLUTIONS",
      title1: "Tabiiy toshlar",
      title2: "bilan",
      highlight: "mukammal",
      title3: "dizayn yarating.",
      description:
        "Granit, travertin va boshqa tabiiy toshlar bilan binolarga o‘zgacha ko‘rinish beramiz. 13 yillik tajriba va sifat kafolati.",
      order: "Buyurtma berish",
      projects: "Loyihalarimiz",
      experience: "Yillik tajriba",
      quality: "Sifatga e'tibor",
      team: "Professional jamoa",
      expertise: "OUR EXPERTISE",
      stone: "Natural Stone",
      scroll: "SCROLL TO EXPLORE",
      imageAlt: "BREND STONES tabiiy tosh arxitektura loyihasi",
    },
    ru: {
      eyebrow: "ПРЕМИАЛЬНЫЕ РЕШЕНИЯ ИЗ КАМНЯ",
      title1: "Натуральный камень",
      title2: "для",
      highlight: "идеального",
      title3: "дизайна.",
      description:
        "Придаём зданиям уникальный вид с помощью гранита, травертина и других натуральных камней. 13 лет опыта и гарантия качества.",
      order: "Оформить заказ",
      projects: "Наши проекты",
      experience: "Лет опыта",
      quality: "Внимание к качеству",
      team: "Профессиональная команда",
      expertise: "НАША ЭКСПЕРТИЗА",
      stone: "Натуральный камень",
      scroll: "ПРОКРУТИТЕ ВНИЗ",
      imageAlt: "Архитектурный проект BREND STONES из натурального камня",
    },
    en: {
      eyebrow: "PREMIUM STONE SOLUTIONS",
      title1: "Natural stone",
      title2: "for",
      highlight: "perfect",
      title3: "design.",
      description:
        "We give buildings a distinctive look using granite, travertine, and other natural stones. 13 years of experience and guaranteed quality.",
      order: "Place an order",
      projects: "Our projects",
      experience: "Years of experience",
      quality: "Commitment to quality",
      team: "Professional team",
      expertise: "OUR EXPERTISE",
      stone: "Natural Stone",
      scroll: "SCROLL TO EXPLORE",
      imageAlt: "BREND STONES natural stone architecture project",
    },
  };

  const t = translations[language] || translations.uz;

  return (
    <section className="hero" id="home">
      <div className="container hero__container">
        <div className="hero__content">
          <span className="hero__eyebrow">{t.eyebrow}</span>

          <h1>
            {t.title1}
            <br />
            {t.title2} <span>{t.highlight}</span>
            <br />
            {t.title3}
          </h1>

          <p className="hero__description">{t.description}</p>

          <div className="hero__buttons">
            <a href="#contact" className="hero__btn">
              {t.order}
              <ArrowUpRight size={19} />
            </a>

            <a href="#projects" className="hero__btn-outline">
              {t.projects}
            </a>
          </div>

          <div className="hero__stats">
            <div>
              <strong>13+</strong>
              <span>{t.experience}</span>
            </div>

            <div className="hero__stats-divider"></div>

            <div>
              <strong>100%</strong>
              <span>{t.quality}</span>
            </div>

            <div className="hero__stats-divider"></div>

            <div>
              <strong>PRO</strong>
              <span>{t.team}</span>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__image-wrapper">
            <img src={heroImage} alt={t.imageAlt} />

            <div className="hero__image-overlay"></div>

            <div className="hero__image-label">
              <span>{t.expertise}</span>
              <strong>{t.stone}</strong>
            </div>
          </div>

          <div className="hero__decoration"></div>
        </div>
      </div>

      <a href="#services" className="hero__scroll">
        <ChevronDown size={18} />
        <span>{t.scroll}</span>
      </a>
    </section>
  );
};

export default Hero;
