import type { BannerProps } from "@/components/shared/Banner/Banner";
import Banner from "@/components/shared/Banner/Banner";
import Button from "@/components/shared/Button/Button";
import Section from "@/components/shared/Section/Section";
import { siteConfig } from "@/config/site";
import styles from "./Amenities.module.scss"

const amenities: BannerProps[] = [
  {
    image: "https://images.wallpaperscraft.ru/image/single/mashina_sportkar_neon_157154_1280x720.jpg",
    title: "Покраска паркингов",
    description: "Обновляем паркинги быстро и качественно",
  },
  {
    image: "https://images.wallpaperscraft.ru/image/single/origami_samolet_art_128345_1280x720.jpg",
    title: "Огнезащиита конструкций",
    description: "Повышаем пожарную безопасность",
  },
  {
    image: "https://images.wallpaperscraft.ru/image/single/gologramma_shema_scifi_139294_1280x720.jpg",
    title: "Покраска жилых зданий",
    description: "Делаем дома красивее и долговечнее",
  },
  {
    image: "https://images.wallpaperscraft.ru/image/single/fotoapparat_fotograf_ruki_124259_1280x720.jpg",
    title: "Покраска коммерческих объектов",
    description: "Обновляем бизнес-пространства",
  },
  {
    image: "https://images.wallpaperscraft.ru/image/single/svet_neon_nadpis_134108_1280x720.jpg",
    title: "Внутренние и наружные работы",
    description: "Выполняем работы любой сложности",
  },
];

export default function Amenities() {
  const { label, title } = siteConfig.amenities;
  return (
    <Section
      className={styles.amenities}
      label={label}
      title={title}
      action={<Button>Рассчитать стоимость</Button>}
    >
      <ul className={styles.amenities__list}>
        {amenities.map((props) => {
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
