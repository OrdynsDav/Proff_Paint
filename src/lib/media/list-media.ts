import { paginateListObjectsV2 } from "@aws-sdk/client-s3";
import { PREFIX } from "./constants";
import { getS3 } from "./s3";
import type { MediaItem, MediaKind } from "./types";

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

  return objects.map((object) => ({
    ...object,
    kind,
    url: `${base}/${object.key}`,
  }));
}
