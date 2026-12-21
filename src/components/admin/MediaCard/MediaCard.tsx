import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import type { MediaItem } from "@/lib/media/types";
import styles from "./MediaCard.module.scss";

export default function MediaCard({ item }: { item: MediaItem }) {
  if (item.kind === "video") {
    return (
      <video
        className={styles.media}
        src={item.url}
        controls
        preload="metadata"
        playsInline
      />
    );
  }

  return (
    <SkeletonImage
      wrapperClassName={styles.frame}
      className={styles.image}
      src={item.url}
      alt=""
      fill
      sizes="(min-width: 64em) 25vw, 50vw"
    />
  );
}
