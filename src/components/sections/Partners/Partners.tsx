import PartnersSlider from "@/components/blocks/PartnersSlider/PartnersSlider";
import Section from "@/components/shared/Section/Section";
import { siteConfig } from "@/config/site";
import { partners } from "@/data/site";
import { getMediaForSection } from "@/lib/media/get-media";

export default async function Partners() {
  const { label } = siteConfig.partners;
  const media = await getMediaForSection("partners", "image");
  // свои логотипы полностью заменяют шаблонные
  const logos =
    media.length > 0
      ? media.map(({ key, url }) => ({
          id: key,
          name: "Логотип партнёра",
          logo: url,
        }))
      : partners;

  return (
    <Section label={label}>
      <PartnersSlider partners={logos} />
    </Section>
  );
}