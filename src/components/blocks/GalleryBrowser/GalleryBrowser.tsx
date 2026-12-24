"use client";

import { useState } from "react";
import Button from "@/components/shared/Button/Button";
import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import Text from "@/components/shared/Text/Text";
import { cn } from "@/helpers/cn";
import styles from "./GalleryBrowser.module.scss";
import type { GalleryCategory, GalleryItem } from "./types";
import GalleryLightbox from "../GalleryLightbox/GalleryLightbox";

const FIRST_PAGE = 6;
const STEP = 3;

type GalleryBrowserProps = {
  categories: GalleryCategory[];
  items: GalleryItem[];
  className?: string;
};

export default function GalleryBrowser({
  categories,
  items,
  className,
}: GalleryBrowserProps) {
  const [category, setCategory] = useState(categories[0]?.id ?? "all");
  const [count, setCount] = useState(FIRST_PAGE);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const list =
    category === "all"
      ? items
      : items.filter((item) => item.category === category);
  const visible = list.slice(0, count);

  const selectCategory = (id: string) => {
    setCategory(id);
    setCount(FIRST_PAGE);
  };

  return (
    <div className={cn(styles.root, className)}>
      <div
        className={styles.filters}
        role="group"
        aria-label="Фильтр по категориям"
      >
        {categories.map((item) => (
          <Button
            key={item.id}
            className={styles.filter}
            variant={item.id === category ? "primary" : "outline"}
            size="sm"
            rounded="md"
            aria-pressed={item.id === category}
            onClick={() => selectCategory(item.id)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      {visible.length > 0 ? (
        <ul className={styles.grid}>
          {visible.map((item, index) => (
            <li key={item.type === "video" ? item.videoWebm : item.src}>
              <button
                type="button"
                className={styles.item}
                aria-label={`${item.type === "video" ? "Открыть видео" : "Открыть фото"}: ${item.title}`}
                onClick={() => setOpenIndex(index)}
              >
                <span className={styles.image}>
                  {item.src ? (
                    <SkeletonImage
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  ) : (
                    item.type === "video" && (
                      // #t=0.1 заставляет браузер показать кадр
                      <video
                        src={`${item.videoWebm}#t=0.1`}
                        preload="metadata"
                        muted
                        playsInline
                        tabIndex={-1}
                        aria-hidden="true"
                      />
                    )
                  )}
                  {item.type === "video" && (
                    <span className={styles.play} aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  )}
                </span>
                <div className={styles.caption}>
                  <Text
                    as="h3"
                    size="sm"
                    fluid="cqi"
                    weight="semibold"
                    leading="tight"
                    lines={2}
                  >
                    {item.title}
                  </Text>
                  <Text
                    as="span"
                    size="xs"
                    fluid="cqi"
                    variant="muted"
                    lines={2}
                  >
                    {item.description}
                  </Text>
                </div>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <Text variant="muted" fluid="cqi" className={styles.empty}>
          В этой категории пока нет работ.
        </Text>
      )}

      {visible.length < list.length && (
        <div className={styles.more}>
          <Button
            variant="outline"
            rounded="md"
            onClick={() => setCount((value) => value + STEP)}
          >
            Показать ещё
          </Button>
        </div>
      )}

      <GalleryLightbox
        items={visible}
        index={openIndex}
        onChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </div>
  );
}
