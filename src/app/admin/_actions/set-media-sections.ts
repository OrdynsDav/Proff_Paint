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
import { mediaPlacementSchema } from "@/lib/media/schemas";
import { updateMediaSections } from "@/lib/media/placement";

type SetMediaSectionsResult = { ok: true } | { ok: false; error: string };

export async function setMediaSections(
  input: unknown,
): Promise<SetMediaSectionsResult> {
  await requireAdmin();

  const parsed = v.safeParse(mediaPlacementSchema, input);
  if (!parsed.success) {
    return { ok: false, error: "Недопустимые параметры размещения" };
  }

  const { key, sections } = parsed.output;
  const kind = key.startsWith(PREFIX.video) ? "video" : "image";

  if (kind === "video" && sections.some((section) => section !== "gallery")) {
    return {
      ok: false,
      error: "Видео можно размещать только в разделе «Галерея»",
    };
  }

  let changed = false;

  try {
    const items = await listMedia(kind);
    if (!items.some((item) => item.key === key)) {
      return { ok: false, error: "Медиафайл не найден" };
    }

    for (const section of sections) {
      if (kind === "image" && SINGLE_MEDIA_SECTIONS.includes(section)) {
        continue;
      }

      const limit = kind === "video" ? 1 : MEDIA_SECTION_IMAGE_LIMITS[section];
      if (!limit) continue;

      const assignedCount = items.filter(
        (item) => item.key !== key && item.sections.includes(section),
      ).length;
      if (assignedCount >= limit) {
        return {
          ok: false,
          error: "В этой секции уже заняты все места для медиа",
        };
      }
    }

    const singleSections = sections.filter((section) =>
      SINGLE_MEDIA_SECTIONS.includes(section),
    );
    if (singleSections.length > 0) {
      const previousAssignments = await listMedia("image");
      for (const item of previousAssignments) {
        if (item.key === key) continue;

        const remainingSections = item.sections.filter(
          (section) => !singleSections.includes(section),
        );
        if (remainingSections.length !== item.sections.length) {
          await updateMediaSections(item.key, remainingSections);
          changed = true;
        }
      }
    }

    await updateMediaSections(key, sections);
    changed = true;
    updateTag(MEDIA_CACHE_TAG);
    refresh();
    return { ok: true };
  } catch {
    if (changed) {
      updateTag(MEDIA_CACHE_TAG);
      refresh();
    }

    return {
      ok: false,
      error: "Не удалось сохранить размещение медиа",
    };
  }
}
