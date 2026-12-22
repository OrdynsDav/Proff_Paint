"use client";

import Button from "@/components/shared/Button/Button";
import Text from "@/components/shared/Text/Text";
import type { GalleryMediaMetadata, MediaItem } from "@/lib/media/types";
import GalleryMetadataFields from "../GalleryMetadataFields/GalleryMetadataFields";
import MediaThumbnail from "../MediaThumbnail/MediaThumbnail";
import styles from "./SectionPhoto.module.scss";

type Props = {
  image: MediaItem;
  gallery: boolean;
  metadata?: GalleryMediaMetadata;
  pending: boolean;
  onRemove: () => void;
  onMetadataChange: (field: keyof GalleryMediaMetadata, value: string) => void;
};

export default function SectionPhoto({
  image,
  gallery,
  metadata,
  pending,
  onRemove,
  onMetadataChange,
}: Props) {
  const project = metadata ?? { title: "", description: "", category: "" };
  const filename = image.key.split("/").at(-1) ?? "Фото";

  return (
    <article className={styles.card}>
      <MediaThumbnail
        src={image.url}
        alt={project.title || "Фотография в секции"}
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
