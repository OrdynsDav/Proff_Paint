import { ROUTES } from "./routes";

export const siteConfig = {
  name: "Proff Paint",
  nav: [
    { label: "Главная", href: ROUTES.home },
    { label: "Галерея", href: ROUTES.gallery },
    { label: "Прайс лист", href: ROUTES.price },
    { label: "Проекты", href: ROUTES.projects },
  ],
  hero: {
    bg: "/hero.webp",
    bgWidth: 547,
    get bgHeight() {
      return this.bgWidth / 1.5;
    },
    subtitle: "Профессиональная покраска любой сложности",
  },
  about: {
    label: "О нас",
    title: "Профессиональный подход к покраске",
    description:
      "Мы сочетаем современные технологии, опыт и внимание к деталям, чтобы создавать безупречный результат.",
    link: {
      label: "Узнать больше",
      href: ROUTES.gallery
    }
  },
  amenities: {
    label: "Услуги",
    title: "Что мы делаем",
  },
  howWeWork: {
    label: "Как мы работаем",
    title: "Простой процесс от заявки до результата",
  }
};
