import Banner from "@/components/shared/Banner/Banner";
import Button from "@/components/shared/Button/Button";
import Section from "@/components/shared/Section/Section";
import { siteConfig } from "@/config/site";
import styles from "./Amenities.module.scss";
import { ROUTES } from "@/config/routes";
import { getMediaForSection } from "@/lib/media/get-media";

export default async function Amenities() {
  const { label, title, items } = siteConfig.amenities;
  const media = await getMediaForSection("amenities", "image");
  const cards = items.map((item, index) => ({
    ...item,
    image: media[index]?.url ?? item.image,
  }));

  return (
    <Section
      className={styles.amenities}
      label={label}
      title={title}
      action={<Button href={ROUTES.price}>Рассчитать стоимость</Button>}
    >
      <ul className={styles.amenities__list}>
        {cards.map((props) => {
          return (
            <li className={styles.amenities__item} key={props.title}>
              <Banner {...props} />
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
