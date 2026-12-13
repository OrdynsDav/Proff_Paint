import type { ButtonVariant } from "@/components/shared/Button/Button";
import { ROUTES } from "./routes";

type HeroLinks = {
  variant?: ButtonVariant;
  title: string;
  href: string;
};

const heroLinks: HeroLinks[] = [
  { title: "Рассчитать стоимость", href: ROUTES.price },
  { variant: "light", title: "Связаться с нами", href: "#footer" },
];

export const siteConfig = {
  name: "Proff Paint",
  nav: [
    { label: "Главная", href: ROUTES.home },
    { label: "Галерея", href: ROUTES.gallery },
    { label: "Прайс лист", href: ROUTES.price },
    { label: "Проекты", href: ROUTES.projects },
  ],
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
  about: {
    label: "О нас",
    title: "Профессиональный подход к покраске",
    description:
      "Мы сочетаем современные технологии, опыт и внимание к деталям, чтобы создавать безупречный результат.",
    link: {
      label: "Узнать больше",
      href: ROUTES.gallery,
    },
    items: [
      {
        id: "office",
        src: "https://images.wallpaperscraft.ru/image/single/ulitsa_luzha_otrazhenie_139688_1280x720.jpg",
        alt: "Офис в центре города",
      },
      {
        id: "business-center",
        src: "https://images.wallpaperscraft.ru/image/single/mototsiklist_mototsikl_vertolety_122019_1280x720.jpg",
        alt: "Бизнес-центр «Премиум»",
      },
      {
        id: "parking",
        src: "https://images.wallpaperscraft.ru/image/single/avtomobil_neon_chelovek_137624_1280x720.jpg",
        alt: "Паркинг на 500 мест",
      },
    ],
  },
  amenities: {
    label: "Услуги",
    title: "Что мы делаем",
    items: [
      {
        image:
          "https://images.wallpaperscraft.ru/image/single/mashina_sportkar_neon_157154_1280x720.jpg",
        title: "Покраска паркингов",
        description: "Обновляем паркинги быстро и качественно",
      },
      {
        image:
          "https://images.wallpaperscraft.ru/image/single/origami_samolet_art_128345_1280x720.jpg",
        title: "Огнезащита конструкций",
        description: "Повышаем пожарную безопасность",
      },
      {
        image:
          "https://images.wallpaperscraft.ru/image/single/gologramma_shema_scifi_139294_1280x720.jpg",
        title: "Покраска жилых зданий",
        description: "Делаем дома красивее и долговечнее",
      },
      {
        image:
          "https://images.wallpaperscraft.ru/image/single/fotoapparat_fotograf_ruki_124259_1280x720.jpg",
        title: "Покраска коммерческих объектов",
        description: "Обновляем бизнес-пространства",
      },
      {
        image:
          "https://images.wallpaperscraft.ru/image/single/svet_neon_nadpis_134108_1280x720.jpg",
        title: "Внутренние и наружные работы",
        description: "Выполняем работы любой сложности",
      },
    ],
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
    items: [
      {
        id: "office",
        src: "https://images.wallpaperscraft.ru/image/single/para_zvezdnoe_nebo_art_123338_1280x720.jpg",
        alt: "Просторный офис с рабочими столами и панорамными окнами",
        title: "Офис в центре города",
      },
      {
        id: "business-center",
        src: "https://images.wallpaperscraft.ru/image/single/mashina_sportkar_krasnyj_148269_1280x720.jpg",
        alt: "Холл бизнес-центра с деревянной отделкой и зоной отдыха",
        title: "Бизнес-центр «Премиум»",
      },
      {
        id: "parking",
        src: "https://images.wallpaperscraft.ru/image/single/poezd_zheleznaia_doroga_most_122067_1280x720.jpg",
        alt: "Подземный паркинг с окрашенными колоннами и разметкой",
        title: "Паркинг на 500 мест",
      },
      {
        id: "mall",
        src: "https://images.wallpaperscraft.ru/image/single/paraplan_parashiut_more_126057_1280x720.jpg",
        alt: "Галерея торгового центра с витринами магазинов",
        title: "Торговый центр «Галерея»",
      },
      {
        id: "warehouse",
        src: "https://images.wallpaperscraft.ru/image/single/doroga_razmetka_pasmurno_124093_1280x720.jpg",
        alt: "Складской комплекс со стеллажами и погрузчиком",
        title: "Складской комплекс в Подмосковье",
      },
    ],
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
