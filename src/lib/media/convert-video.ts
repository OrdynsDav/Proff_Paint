import { spawn } from "node:child_process";
import { createReadStream } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import path from "node:path";
import { DeleteObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { Upload } from "@aws-sdk/lib-storage";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { PREFIX } from "./constants";
import { getS3 } from "./s3";

// не /tmp: он может оказаться в оперативной памяти
const TMP_ROOT = process.env.MEDIA_TMP_DIR ?? "/var/tmp";

function runFfmpeg(input: string, output: string) {
  const args = [
    "-n",
    "10",
    "ffmpeg", // пониженный приоритет, чтобы сайт не тормозил
    "-hide_banner",
    "-loglevel",
    "error",
    "-y",
    // только сеть: файл-плейлист не сможет прочитать диск сервера
    "-protocol_whitelist",
    "http,https,tls,tcp",
    "-i",
    input,
    "-map",
    "0:v:0",
    "-map",
    "0:a:0?",
    "-vf",
    "scale='trunc(min(1920,iw)/2)*2':-2",
    "-c:v",
    "libvpx-vp9",
    "-crf",
    "33",
    "-b:v",
    "0",
    "-deadline",
    "good",
    "-cpu-used",
    "4",
    "-row-mt",
    "1",
    "-pix_fmt",
    "yuv420p",
    "-c:a",
    "libopus",
    "-b:a",
    "128k",
    output,
  ];

  return new Promise<void>((resolve, reject) => {
    const child = spawn("nice", args, { stdio: ["ignore", "ignore", "pipe"] });
    let log = "";

    child.stderr.on("data", (chunk) => {
      log = (log + chunk).slice(-4000);
    });
    child.on("error", reject);
    child.on("close", (code) =>
      code === 0 ? resolve() : reject(new Error(`ffmpeg: ${code}\n${log}`)),
    );
  });
}

export async function convertVideo(key: string) {
  const { client, bucket } = getS3();
  const name = path.parse(key).name;
  const dir = await mkdtemp(path.join(TMP_ROOT, "media-"));
  const output = path.join(dir, `${name}.webm`);

  try {
    // ffmpeg читает исходник прямо из хранилища, на диск ложится только результат
    const input = await getSignedUrl(
      client,
      new GetObjectCommand({ Bucket: bucket, Key: key }),
      { expiresIn: 24 * 3600 },
    );
    await runFfmpeg(input, output);

    await new Upload({
      client,
      params: {
        Bucket: bucket,
        Key: `${PREFIX.video}${name}.webm`,
        Body: createReadStream(output),
        ContentType: "video/webm",
        CacheControl: "public, max-age=31536000, immutable",
      },
    }).done();

    await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}
