"use client";

import { useState, useTransition } from "react";
import { deleteMedia } from "@/app/admin/_actions/delete-media";
import Button from "@/components/shared/Button/Button";
import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import type { MediaItem } from "@/lib/media/types";
import { cn } from "@/helpers/cn";
import styles from "./MediaCard.module.scss";

export default function MediaCard({ item }: { item: MediaItem }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const isVideo = item.kind === "video";

  const handleDelete = () => {
    startTransition(async () => {
      setError("");
      const result = await deleteMedia(item.key);
      if (!result.ok) setError(result.error);
    });
  };

  return (
    <div
      className={cn(
        styles.frame,
        isVideo && styles.videoFrame,
        pending && styles.pending,
      )}
    >
      {isVideo ? (
        <video
          className={styles.media}
          src={item.url}
          controls
          preload="metadata"
          playsInline
        />
      ) : (
        <SkeletonImage
          wrapperClassName={styles.imageFrame}
          className={styles.image}
          src={item.url}
          alt="Фотография из медиатеки"
          fill
          sizes="(min-width: 64em) 25vw, 50vw"
        />
      )}
      <Button
        className={styles.delete}
        size="sm"
        type="button"
        disabled={pending}
        aria-label={isVideo ? "Удалить видео" : "Удалить фотографию"}
        onClick={handleDelete}
      >
        {pending ? "Удаляем…" : "Удалить"}
      </Button>
      {error && (
        <span className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}