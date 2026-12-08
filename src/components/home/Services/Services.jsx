
import { ArrowUpRight, ArrowRight } from "lucide-react";

import travertine from "../../../assets/images/travertine.avif";
import granite from "../../../assets/images/granite.jpg";
import tile from "../../../assets/images/tile.jpg";
import tyaga from "../../../assets/images/tyaga.png";

import "./Services.scss";

const translations = {
  uz: {
    eyebrow: "WHAT WE DO",
    title: "Bizning",
    highlight: "xizmatlarimiz",
    description:
      "Har bir loyihaga professional yondashuv, sifatli materiallar va mukammal natija.",
    allServices: "Barcha xizmatlar",
    details: "Batafsil",
    services: [
      {
        title: "Travertin",
        description:
          "Tabiiy travertin bilan binolaringizga nafis va zamonaviy ko‘rinish beramiz.",
      },
      {
        title: "Granit",
        description:
          "Mustahkam va sifatli granit qoplamalari bilan uzoq muddatli yechimlar.",
      },
      {
        title: "Kafel",
        description:
          "Interyer va eksteryer uchun professional kafel yotqizish xizmatlari.",
      },
      {
        title: "Tyaga",
        description:
          "Arxitektura elementlari va dekorativ pardozlash ishlari.",
      },
    ],
    bottom: "QUALITY • EXPERIENCE • PROFESSIONALISM",
  },

  ru: {
    eyebrow: "ЧТО МЫ ДЕЛАЕМ",
    title: "Наши",
    highlight: "услуги",
    description:
      "Профессиональный подход к каждому проекту, качественные материалы и безупречный результат.",
    allServices: "Все услуги",
    details: "Подробнее",
    services: [
      {
        title: "Травертин",
        description:
          "Придаём вашим зданиям элегантный и современный вид с помощью натурального травертина.",
      },
      {
        title: "Гранит",
        description:
          "Долговечные решения с использованием прочных и качественных гранитных покрытий.",
      },
      {
        title: "Плитка",
        description:
          "Профессиональная укладка плитки для интерьеров и экстерьеров.",
      },
      {
        title: "Тяга",
        description:
          "Архитектурные элементы и декоративные отделочные работы.",
      },
    ],
    bottom: "КАЧЕСТВО • ОПЫТ • ПРОФЕССИОНАЛИЗМ",
  },

  en: {
    eyebrow: "WHAT WE DO",
    title: "Our",
    highlight: "services",
    description:
      "A professional approach to every project, quality materials, and outstanding results.",
    allServices: "All services",
    details: "Learn more",
    services: [
      {
        title: "Travertine",
        description:
          "We give your buildings an elegant and modern appearance using natural travertine.",
      },
      {
        title: "Granite",
        description:
          "Long-lasting solutions with durable and high-quality granite surfaces.",
      },
      {
        title: "Tile Installation",
        description:
          "Professional tile installation services for interiors and exteriors.",
      },
      {
        title: "Decorative Moulding",
        description:
          "Architectural elements and decorative finishing works.",
      },
    ],
    bottom: "QUALITY • EXPERIENCE • PROFESSIONALISM",
  },
};

const images = [travertine, granite, tile, tyaga];

const Services = ({ language }) => {
  const t = translations[language] || translations.uz;

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services__heading">
          <div>
            <span className="services__eyebrow">
              {t.eyebrow}
            </span>

            <h2>
              {t.title} <span>{t.highlight}</span>
            </h2>

            <p>{t.description}</p>
          </div>

          <a href="#contact" className="services__all">
            {t.allServices}
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="services__grid">
          {t.services.map((service, index) => (
            <article
              className="service-card"
              key={index}
            >
              <div className="service-card__image">
                <img
                  src={images[index]}
                  alt={service.title}
                />

                <span className="service-card__number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <a
                  href="#contact"
                  className="service-card__arrow"
                  aria-label={`${service.title} haqida ma'lumot`}
                >
                  <ArrowUpRight size={22} />
                </a>
              </div>

              <div className="service-card__content">
                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact">
                  {t.details}
                  <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="services__bottom">
          <span>BREND STONES</span>
          <span>{t.bottom}</span>
        </div>
      </div>
    </section>
  );
};

export default Services;
