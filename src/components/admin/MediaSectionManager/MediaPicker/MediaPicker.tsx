"use client";

import Button from "@/components/shared/Button/Button";
import Text from "@/components/shared/Text/Text";
import type { MediaItem } from "@/lib/media/types";
import MediaThumbnail from "../MediaThumbnail/MediaThumbnail";
import styles from "./MediaPicker.module.scss";

type Props = {
  images: MediaItem[];
  disabled: boolean;
  onAdd: (key: string) => void;
};

export default function MediaPicker({ images, disabled, onAdd }: Props) {
  return (
    <section className={styles.picker} aria-label="Загруженные фото">
      <Text as="h3" size="base" weight="semibold">
        Выберите загруженное фото
      </Text>

      {images.length === 0 ? (
        <Text size="sm" variant="muted">
          Все загруженные фото уже находятся в этой секции.
        </Text>
      ) : (
        <ul className={styles.grid}>
          {images.map((image) => {
            return (
              <li key={image.key}>
                <Button
                  className={styles.option}
                  type="button"
                  variant="outline"
                  disabled={disabled}
                  onClick={() => onAdd(image.key)}
                >
                  <MediaThumbnail alt="" src={image.url} />
                </Button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
