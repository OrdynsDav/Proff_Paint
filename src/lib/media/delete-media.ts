import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { getS3 } from "./s3";

export async function deleteMediaObject(key: string) {
  const { client, bucket } = getS3();

  await client.send(
    new DeleteObjectCommand({
      Bucket: bucket,
      Key: key,
    }),
  );
}
