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
    subtitle: "Профессиональная покраска любой сложности"
  },
};
