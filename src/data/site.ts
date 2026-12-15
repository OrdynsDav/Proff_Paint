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


export type PriceRow = {
  /** Вид работ */
  title: string
  /** Единица измерения, по умолчанию «м²» */
  unit?: string
  /** Цена «от», в рублях */
  price: number
}

export type PriceCategory = {
  id: string
  /** Текст на кнопке-вкладке */
  label: string
  rows: PriceRow[]
}

// Цены условные, замените на реальные
export const priceCategories: PriceCategory[] = [
  {
    id: 'parking',
    label: 'Покраска паркингов',
    rows: [
      { title: 'Покраска разметки парковочных мест', price: 180 },
      { title: 'Покраска бетонного пола безвоздушным методом', price: 320 },
      { title: 'Покраска стен и колонн', price: 250 },
      { title: 'Нанесение защитного покрытия', price: 410 },
      { title: 'Подготовка поверхности', price: 150 },
      { title: 'Покраска въездных групп и ограждений', price: 380 },
    ],
  },
  {
    id: 'fireproof',
    label: 'Огнезащита конструкций',
    rows: [
      { title: 'Огнезащита металлоконструкций краской', price: 290 },
      { title: 'Огнезащита бетонных конструкций', price: 340 },
      { title: 'Обработка кровельных элементов', price: 310 },
      { title: 'Нанесение огнезащитных составов', price: 360 },
      { title: 'Подготовка и грунтование', price: 140 },
    ],
  },
  {
    id: 'residential',
    label: 'Покраска жилых зданий',
    rows: [
      { title: 'Покраска фасадов', price: 270 },
      { title: 'Покраска подъездов', price: 230 },
      { title: 'Покраска балконов и лоджий', price: 300 },
      { title: 'Покраска цоколей', price: 260 },
      { title: 'Подготовка поверхности', price: 130 },
    ],
  },
  {
    id: 'commercial',
    label: 'Покраска коммерческих объектов',
    rows: [
      { title: 'Покраска торговых залов', price: 240 },
      { title: 'Покраска складских помещений', price: 210 },
      { title: 'Покраска офисных пространств', price: 220 },
      { title: 'Покраска фасадов бизнес-центров', price: 330 },
      { title: 'Подготовка поверхности', price: 140 },
    ],
  },
  {
    id: 'works',
    label: 'Внутренние и наружные работы',
    rows: [
      { title: 'Внутренняя покраска стен и потолков', price: 200 },
      { title: 'Наружная покраска металлических конструкций', price: 310 },
      { title: 'Покраска ограждений и заборов', price: 190 },
      { title: 'Работы на высоте с оборудованием', price: 450 },
    ],
  },
]