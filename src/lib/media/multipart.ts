import { randomUUID } from "node:crypto";
import {
  AbortMultipartUploadCommand,
  CompleteMultipartUploadCommand,
  CreateMultipartUploadCommand,
  ListPartsCommand,
  UploadPartCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { IMAGE_TYPES, PREFIX, VIDEO_EXTENSIONS } from "./constants";
import { getS3 } from "./s3";

const MB = 1024 * 1024;

type FileInfo = { name: string; type: string; size: number };
type UploadRef = { key: string; uploadId: string };

function describe({ name, type }: FileInfo) {
  const id = `${Date.now()}-${randomUUID()}`;

  if (type in IMAGE_TYPES) {
    const ext = IMAGE_TYPES[type as keyof typeof IMAGE_TYPES];
    return { key: `${PREFIX.image}${id}.${ext}`, contentType: type };
  }

  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  if (!type.startsWith("video/") && !VIDEO_EXTENSIONS.includes(ext))
    return null;

  const safeExt = VIDEO_EXTENSIONS.includes(ext) ? ext : "bin";
  return {
    key: `${PREFIX.incoming}${id}.${safeExt}`,
    contentType: "application/octet-stream",
  };
}

export async function startMultipart(file: FileInfo) {
  const target = describe(file);
  if (!target) return null;

  const { client, bucket } = getS3();
  const { UploadId } = await client.send(
    new CreateMultipartUploadCommand({
      Bucket: bucket,
      Key: target.key,
      ContentType: target.contentType,
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );

  return {
    key: target.key,
    uploadId: UploadId!,
    // в S3 не больше 10 000 частей, поэтому для огромных файлов часть растёт
    partSize: Math.max(16 * MB, Math.ceil(file.size / 10_000)),
  };
}

export function signPart({ key, uploadId }: UploadRef, partNumber: number) {
  const { client, bucket } = getS3();

  return getSignedUrl(
    client,
    new UploadPartCommand({
      Bucket: bucket,
      Key: key,
      UploadId: uploadId,
      PartNumber: partNumber,
    }),
    { expiresIn: 3600 },
  );
}

export async function completeMultipart({ key, uploadId }: UploadRef) {
  const { client, bucket } = getS3();
  const target = { Bucket: bucket, Key: key, UploadId: uploadId };
  const parts = [];
  let marker: string | undefined;

  // список частей берём у хранилища: браузеру не нужен доступ к ETag.
  // Не paginateListParts: он не смотрит на IsTruncated и может зациклиться
  do {
    const page = await client.send(
      new ListPartsCommand({ ...target, PartNumberMarker: marker }),
    );
    for (const { ETag, PartNumber } of page.Parts ?? []) {
      parts.push({ ETag, PartNumber });
    }
    marker = page.IsTruncated ? page.NextPartNumberMarker : undefined;
  } while (marker);

  await client.send(
    new CompleteMultipartUploadCommand({
      ...target,
      MultipartUpload: { Parts: parts },
    }),
  );
}

export async function abortMultipart({ key, uploadId }: UploadRef) {
  const { client, bucket } = getS3();

  await client.send(
    new AbortMultipartUploadCommand({
      Bucket: bucket,
      Key: key,
      UploadId: uploadId,
    }),
  );
}
