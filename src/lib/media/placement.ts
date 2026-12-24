import "server-only";

import {
  GetObjectTaggingCommand,
  PutObjectTaggingCommand,
} from "@aws-sdk/client-s3";
import { MEDIA_SECTION_IDS, type MediaSection } from "./constants";
import { getS3 } from "./s3";
import type { GalleryMediaMetadata } from "./types";

const SECTIONS_TAG = "site-sections";

const GALLERY_TAGS = {
  title: "gallery-title",
  description: "gallery-description",
  category: "gallery-category",
  poster: "gallery-poster",
} as const;

const GALLERY_TAG_KEYS = Object.values(GALLERY_TAGS);

function isMediaSection(value: string): value is MediaSection {
  return MEDIA_SECTION_IDS.some((section) => section === value);
}

export async function getMediaPlacement(key: string) {
  const { client, bucket } = getS3();
  const { TagSet } = await client.send(
    new GetObjectTaggingCommand({ Bucket: bucket, Key: key }),
  );
  const tags = TagSet ?? [];
  const sectionValue = tags.find((tag) => tag.Key === SECTIONS_TAG)?.Value;
  const getGalleryValue = (tagKey: string) =>
    tags.find((tag) => tag.Key === tagKey)?.Value;
  const title = getGalleryValue(GALLERY_TAGS.title);
  const description = getGalleryValue(GALLERY_TAGS.description);
  const category = getGalleryValue(GALLERY_TAGS.category);
  const poster = getGalleryValue(GALLERY_TAGS.poster);

  return {
    sections: sectionValue
      ? sectionValue.split(",").filter(isMediaSection)
      : [],
    gallery:
      title !== undefined || description !== undefined || category !== undefined
        ? { title, description, category, poster }
        : undefined,
  };
}

export async function updateMediaSections(
  key: string,
  sections: MediaSection[],
  gallery?: GalleryMediaMetadata,
) {
  const { client, bucket } = getS3();
  const { TagSet = [] } = await client.send(
    new GetObjectTaggingCommand({ Bucket: bucket, Key: key }),
  );
  const preserveGalleryTags = sections.includes("gallery") && !gallery;
  const tags = TagSet.filter(
    (tag) =>
      tag.Key !== SECTIONS_TAG &&
      (preserveGalleryTags || !GALLERY_TAG_KEYS.some((key) => key === tag.Key)),
  );

  if (sections.length > 0) {
    tags.push({ Key: SECTIONS_TAG, Value: sections.join(",") });
  }

  if (gallery) {
    tags.push(
      { Key: GALLERY_TAGS.title, Value: gallery.title },
      { Key: GALLERY_TAGS.description, Value: gallery.description },
      { Key: GALLERY_TAGS.category, Value: gallery.category },
    );

    if (gallery.poster) {
      tags.push({ Key: GALLERY_TAGS.poster, Value: gallery.poster });
    }
  }

  await client.send(
    new PutObjectTaggingCommand({
      Bucket: bucket,
      Key: key,
      Tagging: { TagSet: tags },
    }),
  );
}
