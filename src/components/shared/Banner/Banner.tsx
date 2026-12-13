import styles from "./Banner.module.scss";
import Text from "../Text/Text";
import SkeletonImage from "../SkeletonImage/SkeletonImage";

export type BannerProps = {
  image: string;
  title: string;
  description: string;
};

export default function Banner({ image, title, description }: BannerProps) {
  return (
    <article className={styles.banner}>
      <SkeletonImage
        wrapperClassName={styles.banner__imageWrap}
        className={styles.banner__image}
        src={image}
        alt={`Обложка ${title}`}
        width={200}
        height={150}
      />
      <div className={styles.banner__content}>
        <Text as="h3" weight="semibold" size="lg" fluid="cqi">
          {title}
        </Text>
        <Text fluid="cqi" size="sm">
          {description}
        </Text>
      </div>
    </article>
  );
}
