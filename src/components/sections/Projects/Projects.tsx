import ProjectsSlider from "@/components/blocks/ProjectsSlider/ProjectsSlider";
import ArrowRight from "@/components/icons/ArrowRight";
import Button from "@/components/shared/Button/Button";
import Section from "@/components/shared/Section/Section";
import Text from "@/components/shared/Text/Text";
import { ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";

export default function Projects() {
  const { label, title, items } = siteConfig.projects;

  return (
    <Section
      label={label}
      title={title}
      action={
        <div>
          <Button href={ROUTES.gallery}>
            <Text weight="semibold">Посмотреть все</Text>
            <ArrowRight />
          </Button>
        </div>
      }
    >
      <ProjectsSlider items={items} />
    </Section>
  );
}
