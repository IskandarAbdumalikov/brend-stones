
import "./About.scss";
import aboutImage from "../../../assets/images/projects/project-4.png";

const content = {
  uz: {
    label: "BIZ HAQIMIZDA",
    title: "Tabiiy toshlar san'atga aylangan makon",
    description:
      "BREND STONES — tabiiy toshlar bilan ishlash, zamonaviy arxitektura va nafis dizaynni uyg'unlashtiruvchi kompaniya. Biz har bir loyihada sifat, aniqlik va estetikaga alohida e'tibor qaratamiz.",
    button: "Biz bilan bog'laning",
    imageAlt: "BREND STONES tabiiy tosh loyihasi",
    features: [
      ["01", "Yuqori sifat", "Har bir detalga alohida e'tibor."],
      ["02", "Individual yondashuv", "Har bir loyiha uchun maxsus yechim."],
      ["03", "Zamonaviy dizayn", "Nafislik va funksionallik uyg'unligi."],
    ],
  },

  ru: {
    label: "О НАС",
    title: "Пространство, где натуральный камень становится искусством",
    description:
      "BREND STONES — компания, объединяющая работу с натуральным камнем, современную архитектуру и изысканный дизайн. В каждом проекте мы уделяем особое внимание качеству и эстетике.",
    button: "Связаться с нами",
    imageAlt: "Проект BREND STONES из натурального камня",
    features: [
      ["01", "Высокое качество", "Внимание к каждой детали."],
      ["02", "Индивидуальный подход", "Решения для каждого проекта."],
      ["03", "Современный дизайн", "Гармония эстетики и функциональности."],
    ],
  },

  en: {
    label: "ABOUT US",
    title: "Where natural stone becomes art",
    description:
      "BREND STONES is a company combining natural stone craftsmanship, modern architecture and elegant design. We focus on quality, precision and aesthetics in every project.",
    button: "Contact us",
    imageAlt: "BREND STONES natural stone project",
    features: [
      ["01", "Premium quality", "Attention to every detail."],
      ["02", "Individual approach", "Tailored solutions for every project."],
      ["03", "Modern design", "A balance of beauty and functionality."],
    ],
  },
};

function About({ language = "uz" }) {
  const data = content[language] || content.uz;

  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-image">
          <img src={aboutImage} alt={data.imageAlt} />

          <div className="about-image-label">
            BREND STONES
          </div>
        </div>

        <div className="about-content">
          <span className="about-label">
            <span></span>
            {data.label}
          </span>

          <h2>{data.title}</h2>

          <p className="about-description">
            {data.description}
          </p>

          <div className="about-features">
            {data.features.map((item) => (
              <div className="about-feature" key={item[0]}>
                <span className="feature-number">{item[0]}</span>

                <div>
                  <h3>{item[1]}</h3>
                  <p>{item[2]}</p>
                </div>
              </div>
            ))}
          </div>

          <a href="#contact" className="about-button">
            {data.button}
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
