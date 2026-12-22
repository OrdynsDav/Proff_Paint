"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Button from "@/components/shared/Button/Button";
import Text from "@/components/shared/Text/Text";
import type { MediaSection } from "@/lib/media/constants";
import type { GalleryMediaMetadata, MediaItem } from "@/lib/media/types";
import MediaPicker from "../MediaPicker/MediaPicker";
import SectionPhoto from "../SectionPhoto/SectionPhoto";
import styles from "./MediaSectionPanel.module.scss";

type Props = {
  section: MediaSection;
  images: MediaItem[];
  availableImages: MediaItem[];
  imageLimit: number;
  galleryMetadata: Record<string, GalleryMediaMetadata>;
  pending: boolean;
  error: string;
  saved: boolean;
  onAddImage: (key: string) => void;
  onRemoveImage: (key: string) => void;
  onMetadataChange: (
    key: string,
    field: keyof GalleryMediaMetadata,
    value: string,
  ) => void;
  onSave: () => void;
};

export default function MediaSectionPanel({
  section,
  images,
  availableImages,
  imageLimit,
  galleryMetadata,
  pending,
  error,
  saved,
  onAddImage,
  onRemoveImage,
  onMetadataChange,
  onSave,
}: Props) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const gallery = section === "gallery";
  const canAdd = images.length < imageLimit;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave();
  }

  return (
    <form className={styles.panel} onSubmit={submit}>
      <div className={styles.header}>
        <Text size="sm" weight="semibold">
          {`В секции: ${images.length} из ${imageLimit}`}
        </Text>
        {canAdd && availableImages.length > 0 && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={pending}
            aria-expanded={pickerOpen}
            onClick={() => setPickerOpen((open) => !open)}
          >
            {pickerOpen ? "Закрыть список фото" : "Добавить фото"}
          </Button>
        )}
      </div>

      {images.length > 0 ? (
        <ul className={styles.photos}>
          {images.map((image) => (
            <li key={image.key}>
              <SectionPhoto
                image={image}
                gallery={gallery}
                metadata={galleryMetadata[image.key]}
                pending={pending}
                onRemove={() => onRemoveImage(image.key)}
                onMetadataChange={(field, value) =>
                  onMetadataChange(image.key, field, value)
                }
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <Text weight="medium">
            В эту секцию пока не добавлены фотографии.
          </Text>
          {availableImages.length > 0 ? (
            <Text size="sm" variant="muted">
              Нажмите «Добавить фото», чтобы выбрать из уже загруженных.
            </Text>
          ) : (
            <Text size="sm" variant="muted">
              Сначала загрузите фото в медиатеку выше.
            </Text>
          )}
        </div>
      )}

      {images.length > 0 && canAdd && availableImages.length === 0 && (
        <Text size="sm" variant="muted">
          Других загруженных фотографий для добавления нет.
        </Text>
      )}

      {pickerOpen && canAdd && (
        <MediaPicker
          images={availableImages}
          disabled={pending}
          onAdd={(key) => {
            onAddImage(key);
            if (images.length + 1 >= imageLimit) setPickerOpen(false);
          }}
        />
      )}

      <div className={styles.actions}>
        <Button type="submit" disabled={pending}>
          {pending ? "Сохраняем…" : "Сохранить изменения"}
        </Button>
        {error && (
          <Text size="sm" className={styles.error} role="alert">
            {error}
          </Text>
        )}
        {saved && (
          <Text size="sm" className={styles.success} role="status">
            Изменения сохранены
          </Text>
        )}
      </div>
    </form>
  );
}
