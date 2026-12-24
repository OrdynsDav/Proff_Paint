"use client";

import { useState } from "react";
import Button from "@/components/shared/Button/Button";
import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import Text from "@/components/shared/Text/Text";
import type { MediaItem } from "@/lib/media/types";
import styles from "./CoverPicker.module.scss";

type Props = {
  images: MediaItem[];
  value?: string; // ключ выбранного фото
  disabled: boolean;
  onChange: (key: string) => void;
};

export default function CoverPicker({
  images,
  value,
  disabled,
  onChange,
}: Props) {
  const [open, setOpen] = useState(false);
  const cover = images.find((image) => image.key === value);

  return (
    <div className={styles.root}>
      <Text size="sm" weight="medium">
        Обложка видео
      </Text>

      {cover ? (
        <div className={styles.preview}>
          <SkeletonImage
            wrapperClassName={styles.frame}
            className={styles.image}
            src={cover.url}
            alt="Выбранная обложка"
            fill
            sizes="(min-width: 64em) 20vw, 50vw"
          />
        </div>
      ) : (
        <Text size="xs" variant="muted">
          Не выбрана, на сайте будет кадр из видео.
        </Text>
      )}

      {images.length === 0 ? (
        <Text size="xs" variant="muted">
          Чтобы выбрать обложку, загрузите фото в библиотеку.
        </Text>
      ) : (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={disabled}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? "Закрыть список" : "Выбрать обложку"}
        </Button>
      )}

      {cover && (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={disabled}
          onClick={() => onChange("")}
        >
          Убрать обложку
        </Button>
      )}

      {open && (
        <ul className={styles.grid}>
          {images.map((image, index) => (
            <li key={image.key}>
              <button
                type="button"
                className={styles.option}
                disabled={disabled}
                aria-label={`Сделать обложкой фото ${index + 1}`}
                aria-pressed={image.key === value}
                onClick={() => {
                  onChange(image.key);
                  setOpen(false);
                }}
              >
                <SkeletonImage
                  wrapperClassName={styles.frame}
                  className={styles.image}
                  src={image.url}
                  alt=""
                  fill
                  sizes="10vw"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}