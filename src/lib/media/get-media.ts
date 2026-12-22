import { cacheLife, cacheTag } from "next/cache";
import { MEDIA_CACHE_TAG } from "./constants";
import { listMedia } from "./list-media";
import type { MediaKind, MediaSection } from "./types";

// для страниц сайта: кэш сбрасывается после загрузки из админки
export async function getMedia(kind: MediaKind) {
  "use cache";
  cacheTag(MEDIA_CACHE_TAG);
  cacheLife("hours");

  return listMedia(kind);
}

export async function getMediaForSection(
  section: MediaSection,
  kind: MediaKind,
) {
  "use cache";
  cacheTag(MEDIA_CACHE_TAG);
  cacheLife("hours");

  const items = await getMedia(kind);
  return items
    .filter((item) => item.sections.includes(section))
    .sort((a, b) => a.uploadedAt.localeCompare(b.uploadedAt));
}
