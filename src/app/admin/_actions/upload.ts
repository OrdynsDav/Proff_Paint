"use server";

import { refresh, updateTag } from "next/cache";
import * as v from "valibot";
import { MEDIA_CACHE_TAG, PREFIX } from "@/lib/media/constants";
import {
  abortMultipart,
  completeMultipart,
  signPart,
  startMultipart,
} from "@/lib/media/multipart";
import { enqueueConversion } from "@/lib/media/queue";
import { fileSchema, partSchema, uploadRefSchema } from "@/lib/media/schemas";
import type { StartResult } from "@/lib/media/types";
import { requireAdmin } from "@/lib/admin/session";

export async function startUpload(input: unknown): Promise<StartResult> {
  await requireAdmin();

  const file = v.safeParse(fileSchema, input);
  if (!file.success) return { ok: false, error: file.issues[0].message };

  try {
    const upload = await startMultipart(file.output);
    if (!upload) return { ok: false, error: "Это не фото и не видео" };

    return { ok: true, ...upload };
  } catch (error) {
    console.error(error);
    return { ok: false, error: "Не удалось начать загрузку" };
  }
}

export async function signUploadPart(input: unknown) {
  await requireAdmin();
  const { partNumber, ...ref } = v.parse(partSchema, input);

  return signPart(ref, partNumber);
}

export async function completeUpload(input: unknown) {
  await requireAdmin();
  const ref = v.parse(uploadRefSchema, input);

  await completeMultipart(ref);
  if (ref.key.startsWith(PREFIX.incoming)) enqueueConversion(ref.key);

  updateTag(MEDIA_CACHE_TAG);
  refresh();
}

export async function abortUpload(input: unknown) {
  await requireAdmin();

  await abortMultipart(v.parse(uploadRefSchema, input));
}
