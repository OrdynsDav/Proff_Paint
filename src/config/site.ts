import { ROUTES } from "./routes";
import {
  aboutItems,
  amenityItems,
  FAQ,
  galleryCategories,
  galleryHeroLinks,
  galleryItems,
  heroLinks,
  navigationItems,
  priceFactors,
  priceHeroLinks,
  projectItems,
} from "@/data/site";

export const siteConfig = {
  name: "Proff Paint",
  nav: navigationItems,
  hero: {
    bg: "/hero.png",
    bgWidth: 547,
    get bgHeight() {
      return this.bgWidth / 1.5;
    },
    title: "Proff Paint",
    subtitle: "Профессиональная покраска любой сложности",
    links: heroLinks,
  },
  priceHero: {
    label: "Прайс лист",
    title: "Цены на покраску и огнезащиту",
    description:
      "Ориентировочная стоимость работ. Точную цену назовём после всех замеров",
    links: priceHeroLinks,
    image: {
      src: "https://images.wallpaperscraft.ru/image/single/ulitsa_luzha_otrazhenie_139688_1280x720.jpg",
      width: 1280,
      height: 720,
    },
  },
  galleryHero: {
    label: "Галерея",
    title: "Наши работы в деталях",
    description:
      "Паркинги, фасады и конструкции после покраски. Смотрите, как выглядит результат.",
    links: galleryHeroLinks,
    items: aboutItems,
  },
  about: {
    label: "О нас",
    title: "Профессиональный подход к покраске",
    description:
      "Мы сочетаем современные технологии, опыт и внимание к деталям, чтобы создавать безупречный результат.",
    link: {
      label: "Узнать больше",
      href: ROUTES.gallery,
    },
    items: aboutItems,
  },
  amenities: {
    label: "Услуги",
    title: "Что мы делаем",
    items: amenityItems,
  },
  howWeWork: {
    label: "Как мы работаем",
    title: "Простой процесс от заявки до результата",
  },
  partners: {
    label: "Наши партнеры",
  },
  projects: {
    label: "Наши проекты",
    title: "Реальные примеры наших работ",
    items: projectItems,
  },
  priceList: {
    label: "Прайс-лист",
    title: "Наши цены",
    secondaryTitle:
      "Цены указаны за 1 м². Итоговая стоимость рассчитывается после замеров.",
  },
  priceFactors: {
    label: "Факторы стоимости",
    title: "От чего зависит цена",
    items: priceFactors,
  },
  faq: {
    label: "Вопросы и ответы",
    title: "Частые вопросы о стоимости",
    lead: "Не нашли ответ? Напишите нам, и мы всё объясним.",
    items: FAQ,
  },
  gallery: {
    label: "Галерея",
    title: "Результат, который видно",
    categories: galleryCategories,
    items: galleryItems,
  },
  footer: {
    bg: "/footer.jpg",
    bgWidth: 1920,
    get bgHeight() {
      return this.bgWidth / 1.777777777;
    },
    title: "Расчитаем стоимость вашего проекта",
    subtitle: "Оставьте заявку, и мы свяжемся с вами в ближайшее время",
  },
};
