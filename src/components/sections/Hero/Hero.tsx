import Text from "@/components/shared/Text/Text";
import styles from "./Hero.module.scss";
import Container from "@/components/shared/Container/Container";
import { siteConfig } from "@/config/site";
import Image from "next/image";
import { ROUTES } from "@/config/routes";
import Button from "@/components/shared/Button/Button";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.hero__wrapper}>
          <div className={styles.hero__background}>
            <Image
              className={styles.hero__img}
              src={siteConfig.hero.bg}
              alt="Фоновое изображение главной секции Proff Paint"
              width={siteConfig.hero.bgWidth}
              height={siteConfig.hero.bgHeight}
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
                {siteConfig.name}
              </Text>
              <Text className={styles.hero__subtitle} variant="paper">{siteConfig.hero.subtitle}</Text>
            </div>
            <div className={styles.hero__actions}>
              <Button href={ROUTES.price} rounded="sm">
                <Text>Рассчитать стоимость</Text>
              </Button>
              <Button href={ROUTES.price} variant="light" rounded="sm">
                <Text>Связаться с нами</Text>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
