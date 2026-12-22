import { siteConfig } from "@/config/site";
import Text from "@/components/shared/Text/Text";
import Container from "@/components/shared/Container/Container";
import SectionHeading from "@/components/shared/SectionHeading/SectionHeading";
import Button from "@/components/shared/Button/Button";
import styles from "./GalleryHero.module.scss";
import AboutGallery from "@/components/blocks/AboutGallery/AboutGallery";
import { getMediaForSection } from "@/lib/media/get-media";

export default async function GalleryHero() {
  const { label, title, description, links, items } = siteConfig.galleryHero;
  const media = await getMediaForSection("gallery-hero", "image");
  const images = items.map((item, index) => ({
    ...item,
    src: media[index]?.url ?? item.src,
  }));

  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.hero__wrapper}>
          <div className={styles.hero__content}>
            <SectionHeading label={label} title={title} />
            <Text>{description}</Text>
            <div className={styles.hero__actions}>
              {links.map(({ variant, title, href }) => {
                return (
                  <Button
                    key={href + title}
                    href={href}
                    rounded="sm"
                    variant={variant}
                  >
                    {title}
                  </Button>
                );
              })}
            </div>
          </div>
          <AboutGallery images={images} />
        </div>
      </Container>
    </section>
  );
}
