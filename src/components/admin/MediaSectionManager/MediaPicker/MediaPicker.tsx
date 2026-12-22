"use client";

import Button from "@/components/shared/Button/Button";
import Text from "@/components/shared/Text/Text";
import type { MediaItem } from "@/lib/media/types";
import MediaThumbnail from "../MediaThumbnail/MediaThumbnail";
import styles from "./MediaPicker.module.scss";

type Props = {
  items: MediaItem[];
  gallery: boolean;
  disabled: boolean;
  onAdd: (key: string) => void;
};

export default function MediaPicker({
  items,
  gallery,
  disabled,
  onAdd,
}: Props) {
  return (
    <section className={styles.picker} aria-label="Загруженные медиафайлы">
      <Text as="h3" size="base" weight="semibold">
        {gallery ? "Выберите загруженное фото или видео" : "Выберите фото"}
      </Text>

      {items.length === 0 ? (
        <Text size="sm" variant="muted">
          Все подходящие медиафайлы уже находятся в этой секции.
        </Text>
      ) : (
        <ul className={styles.grid}>
          {items.map((item) => {
            const filename = item.key.split("/").at(-1) ?? "Медиа";
            return (
              <li key={item.key}>
                <div className={styles.option}>
                  <MediaThumbnail item={item} alt={filename} />
                  <Text size="xs" className={styles.filename}>
                    {filename}
                  </Text>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={disabled}
                    onClick={() => onAdd(item.key)}
                  >
                    {item.kind === "video" ? "Добавить видео" : "Добавить фото"}
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
