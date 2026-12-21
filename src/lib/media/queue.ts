import { PREFIX } from "./constants";
import { convertVideo } from "./convert-video";
import { listObjects } from "./list-media";
import type { PendingVideo } from "./types";

type State = {
  jobs: Map<string, "queued" | "processing" | "error">;
  tail: Promise<void>;
};

// очередь в памяти процесса: у вас один процесс pm2
const store = globalThis as typeof globalThis & { mediaQueue?: State };
const state = (store.mediaQueue ??= {
  jobs: new Map(),
  tail: Promise.resolve(),
});

export function enqueueConversion(key: string) {
  const status = state.jobs.get(key);
  if (status === "queued" || status === "processing") return;

  state.jobs.set(key, "queued");

  // по одному видео за раз
  state.tail = state.tail.then(async () => {
    state.jobs.set(key, "processing");

    try {
      await convertVideo(key);
      state.jobs.delete(key);
    } catch (error) {
      console.error(error);
      state.jobs.set(key, "error");
    }
  });
}

// исходник лежит в incoming/, пока не сконвертирован, и не теряется после рестарта
export async function listPending(): Promise<PendingVideo[]> {
  const objects = await listObjects(PREFIX.incoming);

  return objects.map(({ key }) => ({
    key,
    status: state.jobs.get(key) ?? "stopped",
  }));
}
