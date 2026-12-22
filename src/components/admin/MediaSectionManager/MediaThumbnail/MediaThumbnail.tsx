import type { MediaItem } from "@/lib/media/types";
import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import styles from "./MediaThumbnail.module.scss";

type Props = {
  item: MediaItem;
  alt: string;
};

export default function MediaThumbnail({ item, alt }: Props) {
  return (
    <div className={styles.frame}>
      {item.kind === "image" ? (
        <SkeletonImage
          wrapperClassName={styles.imageFrame}
          className={styles.image}
          src={item.url}
          alt={alt}
          fill
          sizes="(min-width: 64em) 20vw, 50vw"
          tone="dark"
        />
      ) : (
        <video
          className={styles.video}
          src={item.url}
          controls
          muted
          playsInline
          preload="metadata"
          aria-label={alt}
        />
      )}
    </div>
  );
}
