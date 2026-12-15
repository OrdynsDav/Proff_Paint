import type { GalleryItem } from "@/components/blocks/GalleryBrowser/types";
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

export const galleryHeroLinks: HeroLink[] = [
  { title: "Связаться с нами", href: "#footer" },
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
  title: string;
  /** Единица измерения, по умолчанию «м²» */
  unit?: string;
  /** Цена «от», в рублях */
  price: number;
};

export type PriceCategory = {
  id: string;
  /** Текст на кнопке-вкладке */
  label: string;
  rows: PriceRow[];
};

// Цены условные, замените на реальные
export const priceCategories: PriceCategory[] = [
  {
    id: "parking",
    label: "Покраска паркингов",
    rows: [
      { title: "Покраска разметки парковочных мест", price: 180 },
      { title: "Покраска бетонного пола безвоздушным методом", price: 320 },
      { title: "Покраска стен и колонн", price: 250 },
      { title: "Нанесение защитного покрытия", price: 410 },
      { title: "Подготовка поверхности", price: 150 },
      { title: "Покраска въездных групп и ограждений", price: 380 },
    ],
  },
  {
    id: "fireproof",
    label: "Огнезащита конструкций",
    rows: [
      { title: "Огнезащита металлоконструкций краской", price: 290 },
      { title: "Огнезащита бетонных конструкций", price: 340 },
      { title: "Обработка кровельных элементов", price: 310 },
      { title: "Нанесение огнезащитных составов", price: 360 },
      { title: "Подготовка и грунтование", price: 140 },
    ],
  },
  {
    id: "residential",
    label: "Покраска жилых зданий",
    rows: [
      { title: "Покраска фасадов", price: 270 },
      { title: "Покраска подъездов", price: 230 },
      { title: "Покраска балконов и лоджий", price: 300 },
      { title: "Покраска цоколей", price: 260 },
      { title: "Подготовка поверхности", price: 130 },
    ],
  },
  {
    id: "commercial",
    label: "Покраска коммерческих объектов",
    rows: [
      { title: "Покраска торговых залов", price: 240 },
      { title: "Покраска складских помещений", price: 210 },
      { title: "Покраска офисных пространств", price: 220 },
      { title: "Покраска фасадов бизнес-центров", price: 330 },
      { title: "Подготовка поверхности", price: 140 },
    ],
  },
  {
    id: "works",
    label: "Внутренние и наружные работы",
    rows: [
      { title: "Внутренняя покраска стен и потолков", price: 200 },
      { title: "Наружная покраска металлических конструкций", price: 310 },
      { title: "Покраска ограждений и заборов", price: 190 },
      { title: "Работы на высоте с оборудованием", price: 450 },
    ],
  },
];

export const priceFactors = [
  {
    title: "Площадь объекта",
    text: "Чем больше объём работ, тем ниже цена за квадратный метр.",
  },
  {
    title: "Состояние поверхности",
    text: "Трещины, старая краска и коррозия требуют подготовки.",
  },
  {
    title: "Тип покрытия",
    text: "Материал подбирается под нагрузку и условия эксплуатации.",
  },
  {
    title: "Технология нанесения",
    text: "Безвоздушное нанесение ускоряет работу и даёт ровный слой.",
  },
  {
    title: "Высота и доступ",
    text: "Фасады и высотные конструкции требуют оборудования.",
  },
  {
    title: "Сроки выполнения",
    text: "Срочные проекты рассчитываются индивидуально.",
  },
];

export const FAQ = [
  {
    question: "Цена в прайсе окончательная?",
    answer:
      "Нет, цены ориентировочные. Окончательную стоимость мы называем после бесплатного замера и осмотра объекта.",
  },
  {
    question: "Даёте ли вы гарантию на работы?",
    answer:
      "Да, на все работы действует гарантия. Срок зависит от типа покрытия и указывается в договоре.",
  },
  {
    question: "Работаете ли вы по всей Московской области?",
    answer: "Да, мы работаем в Москве и во всей Московской области.",
  },
  {
    question: "Как быстро приезжает замерщик?",
    answer: "Обычно в течение одного-двух дней после заявки.",
  },
  {
    question: "Как проходит оплата?",
    answer:
      "Порядок оплаты закрепляется в договоре: аванс и оплата по этапам работ.",
  },
  {
    question: "Можно ли заказать работы в срочном порядке?",
    answer: "Можно. Срочные проекты рассчитываем индивидуально.",
  },
];

export const galleryCategories = [
  { id: "all", label: "Все" },
  { id: "parking", label: "Паркинги" },
  { id: "fireproof", label: "Огнезащита" },
  { id: "residential", label: "Жилые здания" },
  { id: "commercial", label: "Коммерческие объекты" },
  { id: "works", label: "Внутренние и наружные" },
];

export const galleryItems: GalleryItem[] = [
  {
    type: "video",
    src: "https://images.wallpaperscraft.ru/image/single/chelovek_konstruktsiia_arhitektura_141497_1920x1080.jpg", // постер, он же превью в сетке
    videoSrc: "/gallery/video/video-1.mp4",
    videoWebm: "/gallery/video/video-1.webm",
    alt: "Видео работы",
    title: "Покраска ограждений",
    description: "Ход работ",
    category: "parking",
  },
  {
    category: "parking",
    src: "https://images.wallpaperscraft.ru/image/single/ulitsa_luzha_otrazhenie_139688_1280x720.jpg",
    alt: "Улица с автомобилями и отражением зданий в луже",
    title: "Паркинг на 500 мест",
    description: "Покраска пола и разметки",
  },
  {
    category: "parking",
    src: "https://images.wallpaperscraft.ru/image/single/doroga_razmetka_most_123398_1280x720.jpg",
    alt: "Дорога с разметкой и мост на фоне зданий",
    title: "Подземный паркинг",
    description: "Защитное покрытие",
  },
  {
    category: "parking",
    src: "https://images.wallpaperscraft.ru/image/single/ulitsa_gorod_zdaniia_198312_1280x720.jpg",
    alt: "Вечерняя улица с автомобилями и огнями",
    title: "Паркинг при ТЦ",
    description: "Покраска въездной группы",
  },

  // Коммерческие объекты
  {
    category: "commercial",
    src: "https://images.wallpaperscraft.ru/image/single/tokio_nochnoj_gorod_neboskreby_121628_1280x720.jpg",
    alt: "Небоскрёбы ночного города",
    title: "Бизнес-центр «Премиум»",
    description: "Покраска холлов",
  },
  {
    category: "commercial",
    src: "https://images.wallpaperscraft.ru/image/single/gorod_noch_panorama_117682_1280x720.jpg",
    alt: "Ночная панорама города",
    title: "Торговый центр «Галерея»",
    description: "Покраска залов и фасада",
  },

  // Огнезащита
  {
    category: "fireproof",
    src: "https://images.wallpaperscraft.ru/image/single/zheleznaia_doroga_poezd_stantsiia_134586_1280x720.jpg",
    alt: "Железнодорожная станция на закате",
    title: "Складской комплекс",
    description: "Огнезащита металлоконструкций",
  },
  {
    category: "fireproof",
    src: "https://images.wallpaperscraft.ru/image/single/ruiny_chelovek_odinochestvo_124279_1280x720.jpg",
    alt: "Бетонное здание-монумент и человек у входа",
    title: "Производственный цех",
    description: "Огнезащита конструкций",
  },

  // Жилые здания
  {
    category: "residential",
    src: "https://images.wallpaperscraft.ru/image/single/gorod_vid_sverhu_doroga_156925_1280x720.jpg",
    alt: "Городские кварталы и дорога, вид сверху",
    title: "ЖК в Подмосковье",
    description: "Покраска фасада",
  },
  {
    category: "residential",
    src: "https://images.wallpaperscraft.ru/image/single/gorod_skaly_gory_134667_1280x720.jpg",
    alt: "Разноцветные дома на скале у моря",
    title: "Жилой дом, 9 этажей",
    description: "Покраска подъездов",
  },
  {
    category: "residential",
    src: "https://images.wallpaperscraft.ru/image/single/gorod_panorama_smog_139285_1280x720.jpg",
    alt: "Панорама жилых районов мегаполиса",
    title: "Жилой квартал",
    description: "Покраска фасадов",
  },

  // Внутренние и наружные работы
  {
    category: "works",
    src: "https://images.wallpaperscraft.ru/image/single/most_osen_gorod_121892_1280x720.jpg",
    alt: "Мост через реку осенью",
    title: "Ограждения комплекса",
    description: "Наружная покраска",
  },
  {
    category: "works",
    src: "https://images.wallpaperscraft.ru/image/single/nochnoj_gorod_vid_sverhu_ogni_goroda_134887_1280x720.jpg",
    alt: "Огни ночного города, вид сверху",
    title: "Офис в центре города",
    description: "Внутренняя покраска",
  },
];
