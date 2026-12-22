import Button from "@/components/shared/Button/Button";
import Section from "@/components/shared/Section/Section";
import SectionHeading from "@/components/shared/SectionHeading/SectionHeading";
import Text from "@/components/shared/Text/Text";
import styles from "./About.module.scss";
import AboutGallery from "@/components/blocks/AboutGallery/AboutGallery";
import { siteConfig } from "@/config/site";
import { getMediaForSection } from "@/lib/media/get-media";

export default async function About() {
  const { label, title, description, link, items } = siteConfig.about;
  const media = await getMediaForSection("about", "image");
  const images = items.map((item, index) => ({
    ...item,
    src: media[index]?.url ?? item.src,
  }));

  return (
    <Section
      className={styles.about}
      containerClassName={styles.about__container}
    >
      <div className={styles.about__wrapper}>
        <AboutGallery images={images} />
        <div className={styles.about__content}>
          <SectionHeading label={label} title={title} titleSize="xl" />
          <Text variant="muted" fluid={"cqi"}>
            {description}
          </Text>
          <Button className={styles.about__btn} href={link.href}>
            {link.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}
