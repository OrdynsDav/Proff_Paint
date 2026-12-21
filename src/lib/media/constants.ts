export const MEDIA_CACHE_TAG = "media";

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
