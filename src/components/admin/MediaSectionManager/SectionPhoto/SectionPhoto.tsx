"use client";

import Button from "@/components/shared/Button/Button";
import type { GalleryMediaMetadata, MediaItem } from "@/lib/media/types";
import GalleryMetadataFields from "../GalleryMetadataFields/GalleryMetadataFields";
import MediaThumbnail from "../MediaThumbnail/MediaThumbnail";
import styles from "./SectionPhoto.module.scss";

type Props = {
  item: MediaItem;
  gallery: boolean;
  metadata?: GalleryMediaMetadata;
  pending: boolean;
  onRemove: () => void;
  onMetadataChange: (field: keyof GalleryMediaMetadata, value: string) => void;
};

export default function SectionPhoto({
  item,
  gallery,
  metadata,
  pending,
  onRemove,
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
