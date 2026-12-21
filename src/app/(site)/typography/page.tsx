import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import Text from "@/components/shared/Text/Text";
import styles from "./page.module.scss";

const sizes = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl"] as const;
const weights = ["normal", "medium", "semibold", "bold"] as const;
const leadings = ["tight", "normal", "relaxed"] as const;
const fluids = ["vw", "cqi", false] as const;

const variants = [
  { name: "default", bg: styles.light },
  { name: "muted", bg: styles.light },
  { name: "accent", bg: styles.light },
  { name: "inverted", bg: styles.dark },
  { name: "onPrimary", bg: styles.primary },
] as const;

const sample = "Proff Paint — профессиональная покраска";
const long =
  "Мы сочетаем современные технологии, опыт и внимание к деталям, чтобы создавать безупречный результат. Реализовав более 100 проектов в Москве и Московской области, мы гарантируем высокое качество.";

export default function TypographyPage() {
  // страница только для разработки
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
    >
      <main className={styles.page}>
        <Text as="h1" size="3xl" weight="bold" leading="tight">
          Typography
        </Text>

        {/* 1. Размер × fluid */}
        {fluids.map((fluid) => (
          <section
            key={String(fluid)}
            className={`${styles.section} ${styles.cq}`}
          >
            <Text as="h2" size="xl" weight="semibold">
              Размеры, fluid = {String(fluid)}
            </Text>
            {sizes.map((size) => (
              <div key={size} className={styles.row}>
                <Text size="xs" fluid={false} variant="muted">
                  {size}
                </Text>
                <Text size={size} fluid={fluid}>
                  {sample}
                </Text>
              </div>
            ))}
          </section>
        ))}

        {/* 2. Размер × жирность */}
        <section className={styles.section}>
          <Text as="h2" size="xl" weight="semibold">
            Размер × жирность
          </Text>
          <div className={styles.matrix}>
            <span />
            {weights.map((w) => (
              <Text key={w} size="xs" fluid={false} variant="muted">
                {w}
              </Text>
            ))}
            {sizes.map((size) => (
              <div key={size} className={styles.matrixRow}>
                <Text size="xs" fluid={false} variant="muted">
                  {size}
                </Text>
                {weights.map((w) => (
                  <Text key={w} size={size} weight={w}>
                    Покраска
                  </Text>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* 3. Варианты */}
        <section className={styles.section}>
          <Text as="h2" size="xl" weight="semibold">
            Варианты
          </Text>
          <div className={styles.variants}>
            {variants.map(({ name, bg }) => (
              <div key={name} className={`${styles.variantCard} ${bg}`}>
                <Text size="xs" fluid={false} variant={name}>
                  {name}
                </Text>
                <Text size="lg" weight="semibold" variant={name}>
                  {sample}
                </Text>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Межстрочный интервал */}
        <section className={styles.section}>
          <Text as="h2" size="xl" weight="semibold">
            Межстрочный интервал
          </Text>
          <div className={styles.leadings}>
            {leadings.map((leading) => (
              <div key={leading}>
                <Text size="xs" fluid={false} variant="muted">
                  {leading}
                </Text>
                <Text size="base" leading={leading}>
                  {long}
                </Text>
              </div>
            ))}
          </div>
        </section>
      </main>
    </ViewTransition>
  );
}
