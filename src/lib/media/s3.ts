import { S3Client } from "@aws-sdk/client-s3";
import { getS3Env } from "./env";

let client: S3Client | undefined;

export function getS3() {
  const env = getS3Env();

  client ??= new S3Client({
    endpoint: env.S3_ENDPOINT,
    region: env.S3_REGION,
    forcePathStyle: true,
    credentials: {
      accessKeyId: env.S3_ACCESS_KEY_ID,
      secretAccessKey: env.S3_SECRET_ACCESS_KEY,
    },
    // S3-совместимые хранилища часто не принимают новые контрольные суммы SDK
    requestChecksumCalculation: "WHEN_REQUIRED",
    responseChecksumValidation: "WHEN_REQUIRED",
  });

  return { client, bucket: env.S3_BUCKET, endpoint: env.S3_ENDPOINT };
}
