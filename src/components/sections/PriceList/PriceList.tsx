import Section from "@/components/shared/Section/Section";
import SectionHeading from "@/components/shared/SectionHeading/SectionHeading";
import styles from "./PriceList.module.scss";
import { siteConfig } from "@/config/site";
import Text from "@/components/shared/Text/Text";
import PriceTable from "@/components/blocks/PriceTable/PriceTable";

export default function PriceList() {
  const { label, title, secondaryTitle } = siteConfig.priceList;

  return (
    <Section>
      <div className={styles.price__top}>
        <SectionHeading label={label} title={title} />
        <Text className={styles.price__title}>{secondaryTitle}</Text>
      </div>
      <PriceTable />
    </Section>
  );
}
