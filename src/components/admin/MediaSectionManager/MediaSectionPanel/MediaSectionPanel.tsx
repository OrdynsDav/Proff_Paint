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
  items: MediaItem[];
  availableItems: MediaItem[];
  images: MediaItem[];
  sectionLimit?: number;
  galleryMetadata: Record<string, GalleryMediaMetadata>;
  pending: boolean;
  error: string;
  saved: boolean;
  onAddMedia: (key: string) => void;
  onRemoveMedia: (key: string) => void;
  onMetadataChange: (
    key: string,
    field: keyof GalleryMediaMetadata,
    value: string,
  ) => void;
  onSave: () => void;
};

export default function MediaSectionPanel({
  section,
  items,
  images,
  availableItems,
  sectionLimit,
  galleryMetadata,
  pending,
  error,
  saved,
  onAddMedia,
  onRemoveMedia,
  onMetadataChange,
  onSave,
}: Props) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const gallery = section === "gallery";
  const canAdd = sectionLimit === undefined || items.length < sectionLimit;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave();
  }

  return (
    <form className={styles.panel} onSubmit={submit}>
      <div className={styles.header}>
        <Text size="sm" weight="semibold">
          {gallery
            ? `Проектов в галерее: ${items.length} (без ограничений)`
            : sectionLimit === undefined
              ? `В секции: ${items.length} (без ограничений)`
              : `В секции: ${items.length} из ${sectionLimit}`}
        </Text>
        {canAdd && availableItems.length > 0 && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={pending}
            aria-expanded={pickerOpen}
            onClick={() => setPickerOpen((open) => !open)}
          >
            {pickerOpen
              ? "Закрыть список"
              : gallery
                ? "Добавить фото или видео"
                : "Добавить фото"}
          </Button>
        )}
      </div>

      {items.length > 0 ? (
        <ul className={styles.photos}>
          {items.map((item) => (
            <li key={item.key}>
              <SectionPhoto
                item={item}
                gallery={gallery}
                metadata={galleryMetadata[item.key]}
                pending={pending}
                onRemove={() => onRemoveMedia(item.key)}
                onMetadataChange={(field, value) =>
                  onMetadataChange(item.key, field, value)
                }
                images={images}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <Text weight="medium">
            В эту секцию пока не добавлены медиафайлы.
          </Text>
          {availableItems.length > 0 ? (
            <Text size="sm" variant="muted">
              Нажмите «Добавить», чтобы выбрать из уже загруженной медиатеки.
            </Text>
          ) : (
            <Text size="sm" variant="muted">
              Сначала загрузите медиа в библиотеку выше.
            </Text>
          )}
        </div>
      )}

      {items.length > 0 && canAdd && availableItems.length === 0 && (
        <Text size="sm" variant="muted">
          Других загруженных медиафайлов для добавления нет.
        </Text>
      )}

      {pickerOpen && canAdd && (
        <MediaPicker
          items={availableItems}
          gallery={gallery}
          disabled={pending}
          onAdd={(key) => {
            onAddMedia(key);
            if (
              sectionLimit !== undefined &&
              items.length + 1 >= sectionLimit
            ) {
              setPickerOpen(false);
            }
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
