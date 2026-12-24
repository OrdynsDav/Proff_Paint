import type { MediaSection } from "./constants";

export type { MediaSection } from "./constants";

export type MediaKind = "image" | "video";

export type GalleryMediaMetadata = {
  title: string;
  description: string;
  category: string;
  poster?: string; // ключ фото-обложки, только для видео
};

export type MediaItem = {
  key: string;
  url: string;
  kind: MediaKind;
  size: number;
  uploadedAt: string;
  sections: MediaSection[];
  gallery?: Partial<GalleryMediaMetadata>;
};

export type ConvertStatus = "queued" | "processing" | "error" | "stopped";

export type PendingVideo = { key: string; status: ConvertStatus };

export type StartResult =
  | { ok: true; key: string; uploadId: string; partSize: number }
  | { ok: false; error: string };
