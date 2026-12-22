import "server-only";

import {
  GetObjectTaggingCommand,
  PutObjectTaggingCommand,
} from "@aws-sdk/client-s3";
import { MEDIA_SECTION_IDS, type MediaSection } from "./constants";
import { getS3 } from "./s3";

const SECTIONS_TAG = "site-sections";

function isMediaSection(value: string): value is MediaSection {
  return MEDIA_SECTION_IDS.some((section) => section === value);
}

export async function getMediaSections(key: string): Promise<MediaSection[]> {
  const { client, bucket } = getS3();
  const { TagSet } = await client.send(
    new GetObjectTaggingCommand({ Bucket: bucket, Key: key }),
  );
  const value = TagSet?.find((tag) => tag.Key === SECTIONS_TAG)?.Value;

  return value ? value.split(",").filter(isMediaSection) : [];
}

export async function updateMediaSections(
  key: string,
  sections: MediaSection[],
) {
  const { client, bucket } = getS3();
  const { TagSet = [] } = await client.send(
    new GetObjectTaggingCommand({ Bucket: bucket, Key: key }),
  );
  const tags = TagSet.filter((tag) => tag.Key !== SECTIONS_TAG);

  if (sections.length > 0) {
    tags.push({ Key: SECTIONS_TAG, Value: sections.join(",") });
  }

  await client.send(
    new PutObjectTaggingCommand({
      Bucket: bucket,
      Key: key,
      Tagging: { TagSet: tags },
    }),
  );
}
