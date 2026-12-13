import PartnersSlider from "@/components/blocks/PartnersSlider/PartnersSlider";
import Section from "@/components/shared/Section/Section";
import { partners, siteConfig } from "@/config/site";

export default function Partners() {
  const { label } = siteConfig.partners;

  return (
    <Section label={label}>
      <PartnersSlider partners={partners} />
    </Section>
  );
}
