import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import styles from "./MediaThumbnail.module.scss";

type Props = {
  src: string;
  alt: string;
};

export default function MediaThumbnail({ src, alt }: Props) {
  return (
    <div className={styles.frame}>
      <SkeletonImage
        wrapperClassName={styles.imageFrame}
        className={styles.image}
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 64em) 20vw, 50vw"
        tone="dark"
      />
    </div>
  );
}
