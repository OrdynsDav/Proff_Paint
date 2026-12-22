import ProjectsSlider from "@/components/blocks/ProjectsSlider/ProjectsSlider";
import ArrowRight from "@/components/icons/ArrowRight";
import Button from "@/components/shared/Button/Button";
import Section from "@/components/shared/Section/Section";
import Text from "@/components/shared/Text/Text";
import { ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";
import styles from "./Projects.module.scss";
import { getMediaForSection } from "@/lib/media/get-media";

export default async function Projects() {
  const { label, title, items } = siteConfig.projects;
  const media = await getMediaForSection("projects", "image");
  const slides = items.map((item, index) => ({
    ...item,
    src: media[index]?.url ?? item.src,
  }));

  return (
    <Section
      label={label}
      title={title}
      action={
        <Button className={styles.btn} href={ROUTES.gallery}>
          <Text weight="semibold">Посмотреть все</Text>
          <ArrowRight />
        </Button>
      }
    >
      <ProjectsSlider items={slides} />
    </Section>
  );
}
