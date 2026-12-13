import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import styles from "./PartnersMarquee.module.scss";
import type { Partner } from "@/config/site";

type PartnersMarqueeProps = {
  partners: Partner[];
};

export default function PartnersMarquee({ partners }: PartnersMarqueeProps) {
  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className={styles.list}
            aria-hidden={copy === 1 || undefined}
          >
            {partners.map(({ id, name, logo }) => (
              <li key={id} className={styles.item}>
                <SkeletonImage
                  wrapperClassName={styles.logo}
                  className={styles.logo__image}
                  src={logo}
                  alt={name}
                  width={160}
                  height={80}
                  loading="eager"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}