"use client";

import { useState, useTransition } from "react";
import { saveSectionMedia } from "@/app/admin/_actions/save-section-media";
import Button from "@/components/shared/Button/Button";
import Text from "@/components/shared/Text/Text";
import {
  MEDIA_SECTION_IDS,
  MEDIA_SECTION_IMAGE_LIMITS,
  MEDIA_SECTION_LABELS,
  SINGLE_MEDIA_SECTIONS,
  type MediaSection,
} from "@/lib/media/constants";
import type { GalleryMediaMetadata, MediaItem } from "@/lib/media/types";
import MediaSectionPanel from "./MediaSectionPanel/MediaSectionPanel";
import styles from "./MediaSectionManager.module.scss";

type Props = {
  images: MediaItem[];
  videos: MediaItem[];
};

function getSectionLimit(section: MediaSection): number | undefined {
  return SINGLE_MEDIA_SECTIONS.includes(section)
    ? 1
    : MEDIA_SECTION_IMAGE_LIMITS[section];
}

function initialSelections(items: MediaItem[]) {
  const selections = new Map<MediaSection, string[]>();
  for (const section of MEDIA_SECTION_IDS) {
    selections.set(
      section,
      items
        .filter(
          (item) =>
            (section === "gallery" || item.kind === "image") &&
            item.sections.includes(section),
        )
        .map((item) => item.key),
    );
  }
  return selections;
}

function initialGalleryMetadata(items: MediaItem[]) {
  const keys = new Set(items.map((item) => item.key));
  const metadata: Record<string, GalleryMediaMetadata> = {};

  for (const item of items) {
    metadata[item.key] = {
      title: item.gallery?.title ?? "",
      description: item.gallery?.description ?? "",
      category: item.gallery?.category ?? "",
      poster:
        item.gallery?.poster && keys.has(item.gallery.poster)
          ? item.gallery.poster
          : undefined,
    };
  }
  return metadata;
}

export default function MediaSectionManager({ images, videos }: Props) {
  const media = [...images, ...videos];
  const [section, setSection] = useState<MediaSection>("home-hero");
  const [selectedBySection, setSelectedBySection] = useState(() =>
    initialSelections(media),
  );
  const [galleryMetadata, setGalleryMetadata] = useState(() =>
    initialGalleryMetadata(media),
  );
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const selectedKeys = selectedBySection.get(section) ?? [];
  const selectedKeySet = new Set(selectedKeys);
  const selectedMedia = media.filter((item) => selectedKeySet.has(item.key));
  const availableMedia = media.filter(
    (item) =>
      (section === "gallery" || item.kind === "image") &&
      !selectedKeySet.has(item.key),
  );
  const sectionLimit = getSectionLimit(section);

  function addMedia(key: string) {
    const item = media.find((mediaItem) => mediaItem.key === key);
    if (!item || (section !== "gallery" && item.kind !== "image")) return;

    setSelectedBySection((current) => {
      const currentKeys = current.get(section) ?? [];
      if (
        currentKeys.includes(key) ||
        (sectionLimit !== undefined && currentKeys.length >= sectionLimit)
      ) {
        return current;
      }

      const next = new Map(current);
      next.set(section, [...currentKeys, key]);
      return next;
    });
    setError("");
    setSaved(false);
  }

  function removeMedia(key: string) {
    setSelectedBySection((current) => {
      const next = new Map(current);
      next.set(
        section,
        (next.get(section) ?? []).filter((selectedKey) => selectedKey !== key),
      );
      return next;
    });
    setError("");
    setSaved(false);
  }

  function updateMetadata(
    key: string,
    field: keyof GalleryMediaMetadata,
    value: string,
  ) {
    setGalleryMetadata((current) => ({
      ...current,
      [key]: {
        title: current[key]?.title ?? "",
        description: current[key]?.description ?? "",
        category: current[key]?.category ?? "",
        poster: current[key]?.poster,
        [field]: value,
      },
    }));
    setError("");
    setSaved(false);
  }

  function save() {
    startTransition(async () => {
      setError("");
      setSaved(false);

      try {
        const items = selectedMedia.map((item) =>
          section === "gallery"
            ? {
                key: item.key,
                ...galleryMetadata[item.key],
                // пустая строка значит «без обложки»
                poster: galleryMetadata[item.key]?.poster || undefined,
              }
            : { key: item.key },
        );
        const result = await saveSectionMedia({ section, items });
        if (result.ok) setSaved(true);
        else setError(result.error);
      } catch {
        setError("Не удалось сохранить медиа для секции");
      }
    });
  }

  return (
    <section className={styles.root}>
      <Text as="h2" size="lg" weight="bold" leading="tight">
        Медиа по секциям
      </Text>

      <div className={styles.sections} aria-label="Секции сайта" role="group">
        {MEDIA_SECTION_IDS.map((sectionId) => (
          <Button
            key={sectionId}
            type="button"
            size="sm"
            rounded="md"
            variant={sectionId === section ? "primary" : "outline"}
            aria-pressed={sectionId === section}
            disabled={pending}
            onClick={() => {
              setSection(sectionId);
              setError("");
              setSaved(false);
            }}
          >
            {MEDIA_SECTION_LABELS[sectionId]}
          </Button>
        ))}
      </div>

      <Text size="sm" variant="muted">
        Сначала загрузите медиа в библиотеку, затем добавьте нужное в секцию.
      </Text>

      <MediaSectionPanel
        key={section}
        section={section}
        items={selectedMedia}
        images={images}
        availableItems={availableMedia}
        sectionLimit={sectionLimit}
        galleryMetadata={galleryMetadata}
        pending={pending}
        error={error}
        saved={saved}
        onAddMedia={addMedia}
        onRemoveMedia={removeMedia}
        onMetadataChange={updateMetadata}
        onSave={save}
      />
    </section>
  );
}
