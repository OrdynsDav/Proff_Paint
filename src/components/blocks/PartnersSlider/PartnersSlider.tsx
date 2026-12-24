import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import type { Partner } from "@/data/site";
import styles from "./PartnersSlider.module.scss";

type PartnersSliderProps = {
  partners: Partner[];
};

// Минимум логотипов в одной группе, чтобы лента всегда перекрывала контейнер
const MIN_ITEMS_PER_GROUP = 8;

function PartnerLogo({ name, logo }: Partner) {
  return (
    <SkeletonImage
      wrapperClassName={styles.logo}
      className={styles.logo__image}
      src={logo}
      alt={name}
      width={160}
      height={80}
      sizes="160px"
      loading="eager"
      draggable={false}
    />
  );
}

export default function PartnersSlider({ partners }: PartnersSliderProps) {
  const count = partners.length;
  if (count === 0) return null;

  const repeat = Math.ceil(MIN_ITEMS_PER_GROUP / count);
  const groupItems = Array.from({ length: repeat }, (_, r) =>
    partners.map((partner) => ({ partner, key: `${partner.id}-${r}` })),
  ).flat();

  return (
    <div
      className={styles.marquee}
      data-count={count}
      role="region"
      aria-label="Логотипы партнёров"
    >
      <div className={styles.track}>
        {[0, 1].map((group) => (
          <div
            className={styles.group}
            key={group}
            aria-hidden={group === 1 ? true : undefined}
          >
            {groupItems.map(({ partner, key }) => (
              <div className={styles.item} key={key}>
                <PartnerLogo {...partner} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}