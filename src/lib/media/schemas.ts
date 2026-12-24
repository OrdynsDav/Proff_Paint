import * as v from "valibot";
import { galleryCategories } from "@/data/site";
import { MEDIA_SECTION_IDS } from "./constants";

export const fileSchema = v.object({
  name: v.string(),
  type: v.string(),
  size: v.pipe(v.number(), v.integer(), v.minValue(1, "Файл пустой")),
});

// принимаем только ключи, которые сами и сгенерировали
const key = v.pipe(
  v.string(),
  v.regex(/^(photos|incoming)\/\d+-[0-9a-f-]{36}\.[a-z0-9]{1,5}$/),
);

export const uploadRefSchema = v.object({
  key,
  uploadId: v.pipe(v.string(), v.nonEmpty()),
});

export const partSchema = v.object({
  ...uploadRefSchema.entries,
  partNumber: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(1),
    v.maxValue(10_000),
  ),
});

export const incomingKeySchema = v.pipe(key, v.startsWith("incoming/"));

export const mediaKeySchema = v.pipe(
  v.string(),
  v.regex(
    /^(photos|videos)\/\d+-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\.[a-z0-9]{1,5}$/,
  ),
);

const galleryCategory = v.pipe(
  v.string(),
  v.maxLength(32),
  v.check((id) =>
    galleryCategories.some((category) => category.id === id && id !== "all"),
  ),
);

const sectionMediaItemSchema = v.object({
  key: mediaKeySchema,
  title: v.optional(
    v.pipe(
      v.string(),
      v.maxLength(200),
      v.check((value) => value.trim() !== ""),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.maxLength(256),
      v.check((value) => value.trim() !== ""),
    ),
  ),
  category: v.optional(galleryCategory),
  poster: v.optional(v.pipe(mediaKeySchema, v.startsWith("photos/"))),
});

export const sectionMediaSchema = v.pipe(
  v.object({
    section: v.picklist(MEDIA_SECTION_IDS),
    items: v.pipe(
      v.array(sectionMediaItemSchema),
      v.check(
        (items) => new Set(items.map((item) => item.key)).size === items.length,
      ),
    ),
  }),
  v.check(({ section, items }) =>
    section === "gallery"
      ? items.every((item) =>
          Boolean(
            item.title &&
            item.description &&
            item.category &&
            (!item.poster || item.key.startsWith("videos/")),
          ),
        )
      : items.every(
          (item) =>
            item.key.startsWith("photos/") &&
            item.title === undefined &&
            item.description === undefined &&
            item.category === undefined &&
            item.poster === undefined,
        ),
  ),
);
