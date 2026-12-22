"use client";

import { useState, useTransition } from "react";
import { deleteMedia } from "@/app/admin/_actions/delete-media";
import { setMediaSections } from "@/app/admin/_actions/set-media-sections";
import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import {
  MEDIA_SECTION_IDS,
  MEDIA_SECTION_LABELS,
  type MediaSection,
} from "@/lib/media/constants";
import type { MediaItem } from "@/lib/media/types";
import styles from "./MediaCard.module.scss";
import Button from "@/components/shared/Button/Button";
import { cn } from "@/helpers/cn";

export default function MediaCard({ item }: { item: MediaItem }) {
  const [deleting, startDeleteTransition] = useTransition();
  const [saving, startSaveTransition] = useTransition();
  const [deleteError, setDeleteError] = useState("");
  const [placementError, setPlacementError] = useState("");
  const [sections, setSections] = useState(item.sections);
  const availableSections: readonly MediaSection[] =
    item.kind === "video" ? ["gallery"] : MEDIA_SECTION_IDS;
  const pending = deleting || saving;

  return (
    <div className={styles.card}>
      {item.kind === "video" ? (
        <video
          className={styles.media}
          src={item.url}
          controls
          preload="metadata"
          playsInline
        />
      ) : (
        <div className={cn(styles.frame, deleting && styles.pending)}>
          <SkeletonImage
            wrapperClassName={styles.imageFrame}
            className={styles.image}
            src={item.url}
            alt="Фотография из медиатеки"
            fill
            sizes="(min-width: 64em) 25vw, 50vw"
          />
          <Button
            className={styles.delete}
            size="sm"
            type="button"
            disabled={pending}
            aria-label="Удалить фотографию"
            onClick={() => {
              startDeleteTransition(async () => {
                setDeleteError("");
                const result = await deleteMedia(item.key);
                if (!result.ok) setDeleteError(result.error);
              });
            }}
          >
            {deleting ? "Удаляем…" : "Удалить"}
          </Button>
          {deleteError && (
            <span className={styles.error} role="alert">
              {deleteError}
            </span>
          )}
        </div>
      )}

      <details className={styles.placement}>
        <summary>
          Размещение
          {sections.length > 0 && ` (${sections.length})`}
        </summary>
        <fieldset className={styles.placementFields} disabled={pending}>
          <legend>Секции сайта</legend>
          {availableSections.map((section) => (
            <label key={section} className={styles.placementOption}>
              <input
                type="checkbox"
                checked={sections.includes(section)}
                onChange={(event) => {
                  const checked = event.currentTarget.checked;
                  setSections((current) =>
                    checked
                      ? [...current, section]
                      : current.filter((value) => value !== section),
                  );
                }}
              />
              <span>{MEDIA_SECTION_LABELS[section]}</span>
            </label>
          ))}
          <Button
            size="sm"
            type="button"
            disabled={pending}
            onClick={() => {
              startSaveTransition(async () => {
                setPlacementError("");
                const result = await setMediaSections({
                  key: item.key,
                  sections,
                });
                if (!result.ok) setPlacementError(result.error);
              });
            }}
          >
            {pending ? "Сохраняем…" : "Сохранить"}
          </Button>
          {placementError && (
            <span className={styles.placementError} role="alert">
              {placementError}
            </span>
          )}
        </fieldset>
      </details>
    </div>
  );
}
