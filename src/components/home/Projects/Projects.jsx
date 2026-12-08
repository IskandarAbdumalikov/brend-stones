
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import project1 from "../../../assets/images/projects/project-1.jpg";
import project2 from "../../../assets/images/projects/project-2.jpg";
import project3 from "../../../assets/images/projects/project-3.jpg";
import project4 from "../../../assets/images/projects/project-4.png";
import project5 from "../../../assets/images/projects/project-5.jpg";
import project6 from "../../../assets/images/projects/project-6.png";

import "./Projects.scss";

const projects = [
  {
    id: 1,
    category: "Travertin",
    image: project1,
    titles: {
      uz: "Zamonaviy villa fasadi",
      ru: "Фасад современной виллы",
      en: "Modern villa facade",
    },
    descriptions: {
      uz: "Tabiiy travertin yordamida yaratilgan zamonaviy villa fasadi.",
      ru: "Современный фасад виллы, выполненный из натурального травертина.",
      en: "A modern villa facade created using natural travertine.",
    },
  },
  {
    id: 2,
    category: "Granit",
    image: project2,
    titles: {
      uz: "Premium granit fasad",
      ru: "Премиальный гранитный фасад",
      en: "Premium granite facade",
    },
    descriptions: {
      uz: "Mustahkamlik va nafis ko‘rinishni birlashtirgan granit fasad.",
      ru: "Гранитный фасад, сочетающий прочность и элегантный внешний вид.",
      en: "A granite facade combining durability and elegant design.",
    },
  },
  {
    id: 3,
    category: "Kafel",
    image: project3,
    titles: {
      uz: "Luxury interyer",
      ru: "Роскошный интерьер",
      en: "Luxury interior",
    },
    descriptions: {
      uz: "Zamonaviy uslubda ishlangan nafis interyer loyihasi.",
      ru: "Элегантный интерьерный проект в современном стиле.",
      en: "An elegant interior project designed in a modern style.",
    },
  },
  {
    id: 4,
    category: "Tyaga",
    image: project4,
    titles: {
      uz: "Klassik arxitektura",
      ru: "Классическая архитектура",
      en: "Classic architecture",
    },
    descriptions: {
      uz: "Dekorativ tyaga elementlari bilan bezatilgan klassik arxitektura.",
      ru: "Классическая архитектура с декоративными тягами.",
      en: "Classic architecture enhanced with decorative mouldings.",
    },
  },
  {
    id: 5,
    category: "Travertin",
    image: project5,
    titles: {
      uz: "Zamonaviy eksteryer",
      ru: "Современный экстерьер",
      en: "Modern exterior",
    },
    descriptions: {
      uz: "Tabiiy toshlar bilan bezatilgan zamonaviy tashqi ko‘rinish.",
      ru: "Современный экстерьер, оформленный натуральным камнем.",
      en: "A modern exterior finished with natural stone.",
    },
  },
  {
    id: 6,
    category: "Granit",
    image: project6,
    titles: {
      uz: "Granit dekoratsiyasi",
      ru: "Гранитный декор",
      en: "Granite decoration",
    },
    descriptions: {
      uz: "Granit materialidan tayyorlangan dekorativ yechim.",
      ru: "Декоративное решение из гранита.",
      en: "A decorative solution made with granite.",
    },
  },
];

const translations = {
  uz: {
    eyebrow: "BIZNING PORTFOLIO",
    title: "Bizning",
    highlight: "loyihalarimiz",
    description:
      "Har bir loyiha — sifat, aniqlik va professional yondashuv natijasi.",
    ourWork: "BIZNING ISHLAR",
    projectCount: "ta loyiha",
    all: "Barchasi",
    categories: {
      Travertin: "Travertin",
      Granit: "Granit",
      Kafel: "Kafel",
      Tyaga: "Tyaga",
    },
    location: "Toshkent",
    about: "Loyiha haqida",
    signature: "QUALITY IS OUR SIGNATURE",
    start: "Loyihangizni boshlang",
    close: "Yopish",
    previous: "Oldingi loyiha",
    next: "Keyingi loyiha",
    imageNumber: "Loyiha",
  },

  ru: {
    eyebrow: "НАШЕ ПОРТФОЛИО",
    title: "Наши",
    highlight: "проекты",
    description:
      "Каждый проект — результат качества, точности и профессионального подхода.",
    ourWork: "НАШИ РАБОТЫ",
    projectCount: "проектов",
    all: "Все",
    categories: {
      Travertin: "Травертин",
      Granit: "Гранит",
      Kafel: "Плитка",
      Tyaga: "Тяга",
    },
    location: "Ташкент",
    about: "О проекте",
    signature: "КАЧЕСТВО — НАША ВИЗИТНАЯ КАРТОЧКА",
    start: "Начните свой проект",
    close: "Закрыть",
    previous: "Предыдущий проект",
    next: "Следующий проект",
    imageNumber: "Проект",
  },

  en: {
    eyebrow: "OUR PORTFOLIO",
    title: "Our",
    highlight: "projects",
    description:
      "Every project is the result of quality, precision, and professional expertise.",
    ourWork: "OUR WORK",
    projectCount: "projects",
    all: "All",
    categories: {
      Travertin: "Travertine",
      Granit: "Granite",
      Kafel: "Tile",
      Tyaga: "Decorative moulding",
    },
    location: "Tashkent",
    about: "About this project",
    signature: "QUALITY IS OUR SIGNATURE",
    start: "Start your project",
    close: "Close",
    previous: "Previous project",
    next: "Next project",
    imageNumber: "Project",
  },
};

const Projects = ({ language = "uz" }) => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const t = translations[language] || translations.uz;

  const categories = [
    { id: "all", title: t.all },
    { id: "Travertin", title: t.categories.Travertin },
    { id: "Granit", title: t.categories.Granit },
    { id: "Kafel", title: t.categories.Kafel },
    { id: "Tyaga", title: t.categories.Tyaga },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  const selectedIndex = filteredProjects.findIndex(
    (project) => project.id === selectedProject?.id
  );

  const closeModal = () => setSelectedProject(null);

  const showPrevious = () => {
    const previousIndex =
      (selectedIndex - 1 + filteredProjects.length) %
      filteredProjects.length;

    setSelectedProject(filteredProjects[previousIndex]);
  };

  const showNext = () => {
    const nextIndex =
      (selectedIndex + 1) % filteredProjects.length;

    setSelectedProject(filteredProjects[nextIndex]);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrevious();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject, selectedIndex, filteredProjects]);

  return (
    <>
      <section className="projects" id="projects">
        <div className="container">
          <div className="projects__heading">
            <div>
              <span className="projects__eyebrow">
                {t.eyebrow}
              </span>

              <h2>
                {t.title} <span>{t.highlight}</span>
              </h2>

              <p>{t.description}</p>
            </div>

            <div className="projects__count">
              <strong>{t.ourWork}</strong>
              <span>
                {filteredProjects.length} {t.projectCount}
              </span>
            </div>
          </div>

          <div className="projects__filters">
            {categories.map((category) => (
              <button
                key={category.id}
                className={
                  activeCategory === category.id ? "active" : ""
                }
                onClick={() => {
                  setActiveCategory(category.id);
                  setSelectedProject(null);
                }}
              >
                {category.title}
              </button>
            ))}
          </div>

          <div className="projects__grid">
            {filteredProjects.map((project) => (
              <article
                className="project-card"
                key={project.id}
              >
                <button
                  type="button"
                  className="project-card__image"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`${t.about}: ${project.titles[language] || project.titles.uz}`}
                >
                  <img
                    src={project.image}
                    alt={project.titles[language] || project.titles.uz}
                  />

                  <span className="project-card__category">
                    {t.categories[project.category]}
                  </span>

                  <span className="project-card__view">
                    <ArrowUpRight size={22} />
                  </span>
                </button>

                <div className="project-card__content">
                  <div>
                    <h3>
                      {project.titles[language] || project.titles.uz}
                    </h3>
                    <span>{t.location}</span>
                  </div>

                  <span className="project-card__number">
                    0{project.id}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="projects__footer">
            <span>{t.signature}</span>

            <a href="#contact">
              {t.start}
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {selectedProject && (
        <div
          className="project-modal"
          onClick={closeModal}
          role="presentation"
        >
          <div
            className="project-modal__content"
            role="dialog"
            aria-modal="true"
            aria-label={t.about}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="project-modal__close"
              onClick={closeModal}
              aria-label={t.close}
            >
              <X size={23} />
            </button>

            <div className="project-modal__image">
              <img
                src={selectedProject.image}
                alt={selectedProject.titles[language] || selectedProject.titles.uz}
              />

              <button
                className="project-modal__arrow project-modal__arrow--left"
                onClick={showPrevious}
                aria-label={t.previous}
              >
                <ChevronLeft size={24} />
              </button>

              <button
                className="project-modal__arrow project-modal__arrow--right"
                onClick={showNext}
                aria-label={t.next}
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div className="project-modal__details">
              <div>
                <span className="project-modal__category">
                  {t.categories[selectedProject.category]}
                </span>

                <h2>
                  {selectedProject.titles[language] ||
                    selectedProject.titles.uz}
                </h2>

                <p>
                  {selectedProject.descriptions[language] ||
                    selectedProject.descriptions.uz}
                </p>

                <span className="project-modal__location">
                  {t.location}
                </span>
              </div>

              <span className="project-modal__number">
                {t.imageNumber} 0{selectedProject.id}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;
