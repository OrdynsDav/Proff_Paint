"use server";

import { refresh, updateTag } from "next/cache";
import * as v from "valibot";
import { requireAdmin } from "@/lib/admin/session";
import { deleteMediaObject } from "@/lib/media/delete-media";
import { MEDIA_CACHE_TAG } from "@/lib/media/constants";
import { mediaKeySchema } from "@/lib/media/schemas";

type DeleteMediaResult = { ok: true } | { ok: false; error: string };

export async function deleteMedia(key: unknown): Promise<DeleteMediaResult> {
  await requireAdmin();

  const parsed = v.safeParse(mediaKeySchema, key);
  if (!parsed.success) {
    return { ok: false, error: "Недопустимый ключ файла" };
  }

  try {
    await deleteMediaObject(parsed.output);
    updateTag(MEDIA_CACHE_TAG);
    refresh();
    return { ok: true };
  } catch {
    return { ok: false, error: "Не удалось удалить файл" };
  }
}