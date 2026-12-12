import Button from "@/components/shared/Button/Button";
import Section from "@/components/shared/Section/Section";
import { siteConfig } from "@/config/site";

export default function Amenities() {
    const {label, title} = siteConfig.amenities
  return (
    <Section
      label={label}
      title={title}
      action={
        <Button>
          Рассчитать стоимость
        </Button>
      }
    ></Section>
  );
}
