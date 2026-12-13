import PartnersSlider from "@/components/blocks/PartnersSlider/PartnersSlider";
import Section from "@/components/shared/Section/Section";
import { siteConfig } from "@/config/site";
import { partners } from "@/data/site";

export default function Partners() {
  const { label } = siteConfig.partners;

  return (
    <Section label={label}>
      <PartnersSlider partners={partners} />
    </Section>
  );
}
