import Section from "@/components/shared/Section/Section";
import { siteConfig } from "@/config/site";
import styles from "./HowWeWork.module.scss";
import SectionHeading from "@/components/shared/SectionHeading/SectionHeading";
import HWSteps from "@/components/blocks/HWSteps/HWSteps";

export default function HowWeWork() {
  const { label, title } = siteConfig.howWeWork;

  return (
    <Section className={styles.hwwork}>
      <div className={styles.hwwork__wrapper}>
        <SectionHeading
          className={styles.hwwork__heading}
          titleSize="xl"
          label={label}
          title={title}
        />
        <HWSteps />
      </div>
    </Section>
  );
}
