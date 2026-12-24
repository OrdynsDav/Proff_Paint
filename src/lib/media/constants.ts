export const MEDIA_CACHE_TAG = "media";

export const MEDIA_SECTION_IDS = [
  "home-hero",
  "about",
  "amenities",
  "partners",
  "projects",
  "gallery-hero",
  "gallery",
  "price-hero",
  "footer",
] as const;

export type MediaSection = (typeof MEDIA_SECTION_IDS)[number];

export const MEDIA_SECTION_LABELS: Record<MediaSection, string> = {
  "home-hero": "Главная — фон первого экрана",
  about: "Главная — О нас / слайдер фото",
  amenities: "Главная — Услуги / карточки",
  partners: "Главная — Партнёры / логотипы",
  projects: "Главная — Проекты / слайдер",
  "gallery-hero": "Галерея — вступительный слайдер",
  gallery: "Галерея — список работ",
  "price-hero": "Прайс — фон первого экрана",
  footer: "Фон футера",
};

export const SINGLE_MEDIA_SECTIONS: MediaSection[] = [
  "home-hero",
  "price-hero",
  "footer",
];

export const MEDIA_SECTION_IMAGE_LIMITS: Partial<Record<MediaSection, number>> =
  {
    about: 3,
    amenities: 5,
    projects: 5,
    "gallery-hero": 3,
  };

export const IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
} as const;

export const PREFIX = {
  image: "photos/",
  video: "videos/",
  incoming: "incoming/", // исходники видео до конвертации
} as const;

// расширения на случай, когда браузер не определил тип файла
export const VIDEO_EXTENSIONS = [
  "mp4",
  "mov",
  "mkv",
  "avi",
  "webm",
  "m4v",
  "wmv",
  "flv",
  "mpg",
  "mpeg",
  "3gp",
  "mts",
  "m2ts",
  "ogv",
];

export const ACCEPT = [
  ...Object.keys(IMAGE_TYPES),
  "video/*",
  ...VIDEO_EXTENSIONS.map((ext) => `.${ext}`),
].join(",");
