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
  },
  partners: {
    label: "Наши партнеры"
  }
};

export type Partner = {
  id: string;
  name: string;
  logo: string;
};

export const partners: Partner[] = [
  { id: "alessi", name: "Alessi", logo: "/brands/brand-alessi.png" },
  { id: "eva-solo", name: "Eva Solo", logo: "/brands/brand-Eva-Solo.png" },
  { id: "flos", name: "Flos", logo: "/brands/brand-flos.png" },
  { id: "hay", name: "HAY", logo: "/brands/brand-hay.png" },
  { id: "joseph-joseph", name: "Joseph Joseph", logo: "/brands/brand-Joseph-Joseph.png" },
  { id: "klober", name: "Klöber", logo: "/brands/brand-klober.png" },
  { id: "louis-poulsen", name: "Louis Poulsen", logo: "/brands/brand-Louis-Poulsen.png" },
  { id: "magisso", name: "Magisso", logo: "/brands/brand-Magisso.png" },
  { id: "witra", name: "Witra", logo: "/brands/brand-witra.png" },
]