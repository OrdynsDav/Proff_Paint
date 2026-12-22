import { paginateListObjectsV2 } from "@aws-sdk/client-s3";
import { PREFIX } from "./constants";
import { getS3 } from "./s3";
import type { MediaItem, MediaKind } from "./types";
import { getMediaPlacement } from "./placement";

export async function listObjects(prefix: string) {
  const { client, bucket } = getS3();
  const objects = [];

  const pages = paginateListObjectsV2(
    { client },
    { Bucket: bucket, Prefix: prefix },
  );

  for await (const page of pages) {
    for (const { Key, Size, LastModified } of page.Contents ?? []) {
      if (!Key || !Size) continue;
      objects.push({
        key: Key,
        size: Size,
        uploadedAt: LastModified?.toISOString() ?? "",
      });
    }
  }

  return objects.sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
}

// всегда свежий список прямо из бакета
export async function listMedia(kind: MediaKind): Promise<MediaItem[]> {
  const { bucket, endpoint } = getS3();
  const base = `${endpoint.replace(/\/$/, "")}/${bucket}`;
  const objects = await listObjects(PREFIX[kind]);
  const media: MediaItem[] = new Array(objects.length);
  let nextIndex = 0;

  async function loadSections() {
    while (nextIndex < objects.length) {
      const index = nextIndex++;
      const object = objects[index];
      const placement = await getMediaPlacement(object.key);
      media[index] = {
        ...object,
        kind,
        url: `${base}/${object.key}`,
        ...placement,
      };
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(8, objects.length) }, loadSections),
  );
  return media;
}
