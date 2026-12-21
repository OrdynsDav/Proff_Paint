import Banner from "@/components/shared/Banner/Banner";
import Button from "@/components/shared/Button/Button";
import Section from "@/components/shared/Section/Section";
import { siteConfig } from "@/config/site";
import styles from "./Amenities.module.scss";
import { ROUTES } from "@/config/routes";

export default function Amenities() {
  const { label, title, items } = siteConfig.amenities;
  return (
    <Section
      className={styles.amenities}
      label={label}
      title={title}
      action={<Button href={ROUTES.price}>Рассчитать стоимость</Button>}
    >
      <ul className={styles.amenities__list}>
        {items.map((props) => {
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
