import type { ButtonVariant } from "@/components/shared/Button/Button";
import { ROUTES } from "@/config/routes";

export type HeroLink = {
  variant?: ButtonVariant;
  title: string;
  href?: string;
};

export const heroLinks: HeroLink[] = [
  { title: "Рассчитать стоимость", href: ROUTES.price },
  { variant: "light", title: "Связаться с нами", href: "#footer" },
];

export const priceHeroLinks: HeroLink[] = [
  { title: "Рассчитать стоимость", href: "#footer" },
  { variant: "outline", title: "Скачать прайс" },
];

export const navigationItems = [
  { label: "Главная", href: ROUTES.home },
  { label: "Галерея", href: ROUTES.gallery },
  { label: "Прайс лист", href: ROUTES.price },
  { label: "Проекты", href: ROUTES.projects },
];

export const aboutItems = [
  {
    id: "office",
    src: "/about/about-1.png",
    alt: "Офис в центре города",
  },
  {
    id: "business-center",
    src: "/about/about-2.png",
    alt: "Бизнес-центр «Премиум»",
  },
  {
    id: "parking",
    src: "/about/about-3.png",
    alt: "Паркинг на 500 мест",
  },
];

export const amenityItems = [
  {
    image: "/amenity/amenity-1.png",
    title: "Покраска паркингов",
    description: "Обновляем паркинги быстро и качественно",
  },
  {
    image: "/amenity/amenity-2.png",
    title: "Огнезащита конструкций",
    description: "Повышаем пожарную безопасность",
  },
  {
    image: "/amenity/amenity-3.png",
    title: "Покраска жилых зданий",
    description: "Делаем дома красивее и долговечнее",
  },
  {
    image: "/amenity/amenity-4.png",
    title: "Покраска коммерческих объектов",
    description: "Обновляем бизнес-пространства",
  },
  {
    image: "/amenity/amenity-5.png",
    title: "Внутренние и наружные работы",
    description: "Выполняем работы любой сложности",
  },
];

export const projectItems = [
  {
    id: "office",
    src: "/projects/project-1.png",
    alt: "Просторный офис с рабочими столами и панорамными окнами",
    title: "Паркинг Moscow Towers",
  },
  {
    id: "business-center",
    src: "/projects/project-2.png",
    alt: "Холл бизнес-центра с деревянной отделкой и зоной отдыха",
    title: "Паркинг ЖК high life",
  },
  {
    id: "parking",
    src: "/projects/project-3.png",
    alt: "Подземный паркинг с окрашенными колоннами и разметкой",
    title: "Огнезащита Слава 4",
  },
  {
    id: "mall",
    src: "/projects/project-4.png",
    alt: "Галерея торгового центра с витринами магазинов",
    title: "Паркинг ЖК остров",
  },
  {
    id: "warehouse",
    src: "/projects/project-5.png",
    alt: "Складской комплекс со стеллажами и погрузчиком",
    title: "Паркинг ЖК famous",
  },
];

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
  {
    id: "joseph-joseph",
    name: "Joseph Joseph",
    logo: "/brands/brand-Joseph-Joseph.png",
  },
  { id: "klober", name: "Klöber", logo: "/brands/brand-klober.png" },
  {
    id: "louis-poulsen",
    name: "Louis Poulsen",
    logo: "/brands/brand-Louis-Poulsen.png",
  },
  { id: "magisso", name: "Magisso", logo: "/brands/brand-Magisso.png" },
  { id: "witra", name: "Witra", logo: "/brands/brand-witra.png" },
];
