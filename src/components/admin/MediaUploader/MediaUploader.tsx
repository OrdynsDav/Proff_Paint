"use client";

import Text from "@/components/shared/Text/Text";
import { ACCEPT } from "@/lib/media/constants";
import styles from "./MediaUploader.module.scss";
import { useFileDrop } from "./lib/useFileDrop";
import { useMediaUpload } from "./lib/useMediaUpload";
import DropOverlay from "../DropOverlay/DropOverlay";
import UploadList from "../UploadList/UploadList";

export default function MediaUploader() {
  const { uploads, busy, upload } = useMediaUpload();
  const dragging = useFileDrop((files) => {
    if (!busy) void upload(files);
  });

  return (
    <div className={styles.uploader}>
      <label className={styles.drop} data-busy={busy || undefined}>
        <input
          className={styles.input}
          type="file"
          accept={ACCEPT}
          multiple
          disabled={busy}
          onChange={(event) => {
            const files = Array.from(event.target.files ?? []);
            event.target.value = "";
            if (files.length > 0) void upload(files);
          }}
        />
        <Text as="span" weight="semibold">
          {busy ? "Загружаем…" : "Выбрать или перетащить фото и видео"}
        </Text>
        <Text as="span" size="sm" variant="muted">
          Фото: JPG, PNG, WebP, AVIF. Видео любого формата, станет WebM
        </Text>
      </label>

      <UploadList uploads={uploads} />
      {dragging && <DropOverlay busy={busy} />}
    </div>
  );
}
