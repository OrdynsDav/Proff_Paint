import PartnersMarquee from '@/components/blocks/PartnersMarquee/PartnersMarquee';
import Section from '@/components/shared/Section/Section'
import { partners, siteConfig } from '@/config/site';

export default function Partners() {
  const {label} = siteConfig.partners

  return (
    <Section label={label}>
      <PartnersMarquee partners={partners}/>
    </Section>
  )
}
