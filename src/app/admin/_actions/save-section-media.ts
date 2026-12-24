"use server";

import { refresh, updateTag } from "next/cache";
import * as v from "valibot";
import { requireAdmin } from "@/lib/admin/session";
import {
  MEDIA_CACHE_TAG,
  MEDIA_SECTION_IMAGE_LIMITS,
  PREFIX,
  SINGLE_MEDIA_SECTIONS,
} from "@/lib/media/constants";
import { listMedia } from "@/lib/media/list-media";
import { updateMediaSections } from "@/lib/media/placement";
import { sectionMediaSchema } from "@/lib/media/schemas";
import type { GalleryMediaMetadata, MediaItem } from "@/lib/media/types";

type SaveSectionMediaResult = { ok: true } | { ok: false; error: string };
type SectionMedia = v.InferOutput<typeof sectionMediaSchema>["items"][number];

function isGalleryMetadata(
  item: SectionMedia,
): item is SectionMedia & GalleryMediaMetadata {
  return Boolean(item.title && item.description && item.category);
}

function sameSections(left: string[], right: string[]) {
  return (
    left.length === right.length &&
    left.every((section) => right.includes(section))
  );
}

function sameGallery(
  current: MediaItem["gallery"],
  next?: GalleryMediaMetadata,
) {
  return (
    current?.title === next?.title &&
    current?.description === next?.description &&
    current?.category === next?.category &&
    current?.poster === next?.poster
  );
}

export async function saveSectionMedia(
  input: unknown,
): Promise<SaveSectionMediaResult> {
  await requireAdmin();

  const parsed = v.safeParse(sectionMediaSchema, input);
  if (!parsed.success) {
    return { ok: false, error: "Проверьте выбранные медиа и данные галереи" };
  }

  const { section, items: selected } = parsed.output;
  const gallery = section === "gallery";
  if (gallery && selected.some((item) => !isGalleryMetadata(item))) {
    return {
      ok: false,
      error: "Для каждого проекта укажите заголовок, описание и категорию",
    };
  }

  if (
    selected.some(
      (item) =>
        !item.key.startsWith(PREFIX.image) &&
        !(gallery && item.key.startsWith(PREFIX.video)),
    )
  ) {
    return { ok: false, error: "Недопустимый тип медиа" };
  }

  const imageLimit = gallery
    ? undefined
    : SINGLE_MEDIA_SECTIONS.includes(section)
      ? 1
      : MEDIA_SECTION_IMAGE_LIMITS[section];
  if (imageLimit !== undefined && selected.length > imageLimit) {
    return {
      ok: false,
      error: "Выбрано больше медиа, чем доступно мест в секции",
    };
  }

  let changed = false;
  try {
    const [images, videos] = await Promise.all([
      listMedia("image"),
      gallery ? listMedia("video") : Promise.resolve([]),
    ]);
    const mediaItems = [...images, ...videos];
    const existingByKey = new Map(mediaItems.map((item) => [item.key, item]));
    if (
      selected.some(
        (item) =>
          !existingByKey.has(item.key) ||
          (item.poster && !existingByKey.has(item.poster)),
      )
    ) {
      return { ok: false, error: "Один из выбранных файлов не найден" };
    }

    const selectedByKey = new Map(selected.map((item) => [item.key, item]));
    for (const media of mediaItems) {
      const selectedItem = selectedByKey.get(media.key);
      const hasSection = media.sections.includes(section);
      const nextSections = selectedItem
        ? hasSection
          ? media.sections
          : [...media.sections, section]
        : media.sections.filter((value) => value !== section);

      let metadata: GalleryMediaMetadata | undefined;
      if (gallery && selectedItem && isGalleryMetadata(selectedItem)) {
        metadata = {
          title: selectedItem.title,
          description: selectedItem.description,
          category: selectedItem.category,
          poster: selectedItem.poster,
        };
      }

      if (
        sameSections(media.sections, nextSections) &&
        (!gallery || sameGallery(media.gallery, metadata))
      ) {
        continue;
      }

      await updateMediaSections(media.key, nextSections, metadata);
      changed = true;
    }

    if (changed) {
      updateTag(MEDIA_CACHE_TAG);
      refresh();
    }
    return { ok: true };
  } catch {
    if (changed) {
      updateTag(MEDIA_CACHE_TAG);
      refresh();
    }
    return { ok: false, error: "Не удалось сохранить медиа для секции" };
  }
}
