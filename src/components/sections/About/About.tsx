import Button from "@/components/shared/Button/Button";
import Section from "@/components/shared/Section/Section";
import SectionHeading from "@/components/shared/SectionHeading/SectionHeading";
import Text from "@/components/shared/Text/Text";
import styles from "./About.module.scss";
import AboutGallery from "@/components/blocks/AboutGallery/AboutGallery";
import { siteConfig } from "@/config/site";

export type ProjectImage = {
  id: string;
  src: string;
  alt: string;
};

export const projects: ProjectImage[] = [
  {
    id: "office",
    src: "https://images.wallpaperscraft.ru/image/single/ulitsa_luzha_otrazhenie_139688_1280x720.jpg",
    alt: "Офис в центре города",
  },
  {
    id: "business-center",
    src: "https://images.wallpaperscraft.ru/image/single/mototsiklist_mototsikl_vertolety_122019_1280x720.jpg",
    alt: "Бизнес-центр «Премиум»",
  },
  {
    id: "parking",
    src: "https://images.wallpaperscraft.ru/image/single/avtomobil_neon_chelovek_137624_1280x720.jpg",
    alt: "Паркинг на 500 мест",
  },
];

export default function About() {
  const {label, title, description, link} = siteConfig.about
  return (
    <Section className={styles.about} containerClassName={styles.about__container}>
      <div className={styles.about__wrapper}>
        <AboutGallery images={projects} />
        <div className={styles.about__content}>
          <SectionHeading
            label={label}
            title={title}
          />
          <Text variant="muted" fluid={"cqi"}>{description}</Text>
          <Button className={styles.about__btn} href={link.href}>
            {link.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}
