"use client";

import Button from "@/components/shared/Button/Button";
import type { MediaItem } from "@/lib/media/types";
import { useState } from "react";
import MediaGrid from "../MediaGrid/MediaGrid";
import styles from "./AdminTabs.module.scss";

type Props = {
  images?: MediaItem[];
  videos?: MediaItem[];
};

export default function AdminTabs({ images, videos }: Props) {
  const [tab, setTab] = useState<"images" | "videos">("images");

  return (
    <div>
      <div className={styles.root}>
        <Button
          size="sm"
          rounded="md"
          variant={tab === "images" ? "primary" : "outline"}
          onClick={() => setTab("images")}
        >
          Фото
        </Button>
        <Button
          size="sm"
          rounded="md"
          variant={tab === "videos" ? "primary" : "outline"}
          onClick={() => setTab("videos")}
        >
          Видео
        </Button>
      </div>
      {images && tab === "images" && <MediaGrid items={images} />}
      {videos && tab === "videos" && <MediaGrid items={videos} />}
    </div>
  );
}
