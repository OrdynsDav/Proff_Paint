"use client";

import { useState } from "react";
import { uploadFile } from "./upload-file";

export type Upload = {
  id: string;
  name: string;
  progress: number;
  error?: string;
};

export function useMediaUpload() {
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [busy, setBusy] = useState(false);

  const patch = (id: string, data: Partial<Upload>) =>
    setUploads((list) =>
      list.map((item) => (item.id === id ? { ...item, ...data } : item)),
    );

  async function upload(files: File[]) {
    const queue = files.map((file) => ({ file, id: crypto.randomUUID() }));
    setUploads(
      queue.map(({ file, id }) => ({ id, name: file.name, progress: 0 })),
    );
    setBusy(true);

    // по одному, чтобы не забить канал
    for (const { file, id } of queue) {
      try {
        await uploadFile(file, (progress) => patch(id, { progress }));
      } catch (error) {
        patch(id, {
          error: error instanceof Error ? error.message : "Ошибка загрузки",
        });
      }
    }

    setBusy(false);
  }

  return { uploads, busy, upload };
}
