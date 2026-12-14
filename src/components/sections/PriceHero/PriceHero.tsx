import { siteConfig } from "@/config/site";
import styles from "./PriceHero.module.scss";
import Text from "@/components/shared/Text/Text";
import Container from "@/components/shared/Container/Container";
import SectionHeading from "@/components/shared/SectionHeading/SectionHeading";
import Button from "@/components/shared/Button/Button";
import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";

export default function PriceHero() {
  const { label, title, description, links, image } = siteConfig.priceHero;

  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.hero__wrapper}>
          <div className={styles.hero__content}>
            <SectionHeading label={label} title={title} />
            <Text>{description}</Text>
            <div className={styles.hero__actions}>
              {links.map(({ variant, title, href }) => {
                return (
                  <Button
                    key={href + title}
                    href={href}
                    rounded="sm"
                    variant={variant}
                  >
                    {title}
                  </Button>
                );
              })}
            </div>
          </div>
          <div className={styles.hero__picture}>
            <SkeletonImage
              src={image.src}
              alt="Картинка главной секции на странице прайс листа"
              width={image.width}
              height={image.height}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
