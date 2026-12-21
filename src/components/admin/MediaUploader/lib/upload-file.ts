import {
  abortUpload,
  completeUpload,
  signUploadPart,
  startUpload,
} from "@/app/admin/_actions/upload";
import { putPart } from "./put-part";

export async function uploadFile(
  file: File,
  onProgress: (percent: number) => void,
) {
  const started = await startUpload({
    name: file.name,
    type: file.type,
    size: file.size,
  });
  if (!started.ok) throw new Error(started.error);

  const { key, uploadId, partSize } = started;

  try {
    for (
      let offset = 0, part = 1;
      offset < file.size;
      offset += partSize, part += 1
    ) {
      const url = await signUploadPart({ key, uploadId, partNumber: part });

      await putPart(url, file.slice(offset, offset + partSize), (loaded) =>
        onProgress(Math.round(((offset + loaded) / file.size) * 100)),
      );
    }

    await completeUpload({ key, uploadId });
  } catch (error) {
    // незаконченные части занимают место в бакете
    await abortUpload({ key, uploadId }).catch(() => {});
    throw error;
  }
}
