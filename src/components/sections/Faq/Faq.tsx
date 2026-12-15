import Section from "@/components/shared/Section/Section";
import Text from "@/components/shared/Text/Text";
import { siteConfig } from "@/config/site";
import styles from "./Faq.module.scss";
import SectionHeading from "@/components/shared/SectionHeading/SectionHeading";

export default function Faq() {
  const { label, title, lead, items } = siteConfig.faq;

  return (
    <Section className={styles.root}>
        <div className={styles.grid}>
          <div className={styles.heading}>
            <SectionHeading label={label} title={title} />
            <Text
              size="base"
              fluid="cqi"
              variant="muted"
              className={styles.lead}
            >
              {lead}
            </Text>
          </div>
          <div className={styles.list}>
            {items.map((item, index) => (
              <details
                key={item.question}
                className={styles.item}
                name="faq"
                open={index === 0}
              >
                <summary className={styles.question}>
                  <Text
                    as="span"
                    size="base"
                    fluid="cqi"
                    weight="semibold"
                    leading="tight"
                  >
                    {item.question}
                  </Text>
                </summary>
                <Text
                  size="sm"
                  fluid="cqi"
                  variant="muted"
                  className={styles.answer}
                >
                  {item.answer}
                </Text>
              </details>
            ))}
          </div>
        </div>
    </Section>
  );
}
