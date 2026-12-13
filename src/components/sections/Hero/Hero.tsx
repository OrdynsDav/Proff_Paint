import Text from "@/components/shared/Text/Text";
import styles from "./Hero.module.scss";
import Container from "@/components/shared/Container/Container";
import { siteConfig } from "@/config/site";
import Image from "next/image";
import { ROUTES } from "@/config/routes";
import Button from "@/components/shared/Button/Button";

export default function Hero() {
  const { bg, bgHeight, bgWidth, title, subtitle, links } = siteConfig.hero;

  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.hero__wrapper}>
          <div className={styles.hero__background}>
            <Image
              className={styles.hero__img}
              src={bg}
              alt="Фоновое изображение главной секции Proff Paint"
              width={bgWidth}
              height={bgHeight}
              fetchPriority="high"
            />
          </div>
          <div className={styles.hero__content}>
            <div className={styles.hero__inner}>
              <Text
                className={styles.hero__title}
                as="h1"
                leading="tight"
                size="3xl"
                variant="paper"
                weight="bold"
              >
                {title}
              </Text>
              <Text className={styles.hero__subtitle} variant="paper">
                {subtitle}
              </Text>
            </div>
            <div className={styles.hero__actions}>
              {links.map(({variant, title, href}) => {
                return (
                  <Button key={href} href={href} rounded="sm" variant={variant}>
                    <Text>{title}</Text>
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
