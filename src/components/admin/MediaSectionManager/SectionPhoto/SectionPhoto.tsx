"use client";

import Button from "@/components/shared/Button/Button";
import type { GalleryMediaMetadata, MediaItem } from "@/lib/media/types";
import GalleryMetadataFields from "../GalleryMetadataFields/GalleryMetadataFields";
import MediaThumbnail from "../MediaThumbnail/MediaThumbnail";
import CoverPicker from "../CoverPicker/CoverPicker";
import styles from "./SectionPhoto.module.scss";

type Props = {
  item: MediaItem;
  gallery: boolean;
  metadata?: GalleryMediaMetadata;
  pending: boolean;
  onRemove: () => void;
  onMetadataChange: (field: keyof GalleryMediaMetadata, value: string) => void;
  images: MediaItem[]
};

export default function SectionPhoto({
  item,
  gallery,
  metadata,
  pending,
  onRemove,
  images,
  onMetadataChange,
}: Props) {
  const project = metadata ?? { title: "", description: "", category: "" };
  const filename = item.key.split("/").at(-1) ?? "Медиа";

  return (
    <article className={styles.card}>
      <MediaThumbnail
        item={item}
        alt={
          project.title ||
          (item.kind === "video" ? "Видео проекта" : "Фото проекта")
        }
      />
      <div className={styles.details}>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={pending}
          aria-label={`Убрать ${filename} из секции`}
          onClick={onRemove}
        >
          Убрать из секции
        </Button>

        {gallery && item.kind === "video" && (
          <CoverPicker
            images={images}
            value={project.poster}
            disabled={pending}
            onChange={(key) => onMetadataChange("poster", key)}
          />
        )}
        {gallery && (
          <GalleryMetadataFields
            metadata={project}
            disabled={pending}
            onChange={onMetadataChange}
          />
        )}
      </div>
    </article>
  );
}
