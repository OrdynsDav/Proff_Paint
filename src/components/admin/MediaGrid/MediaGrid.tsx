import Text from "@/components/shared/Text/Text";
import type { MediaItem } from "@/lib/media/types";
import styles from "./MediaGrid.module.scss";
import MediaCard from "../MediaCard/MediaCard";

type Props = { title?: string; items: MediaItem[] };

export default function MediaGrid({ title, items }: Props) {
  return (
    <section className={styles.section}>
      <Text as="h2" size="lg" weight="bold" leading="tight">
        {title}
      </Text>

      {items.length === 0 ? (
        <Text variant="muted">Пока ничего не загружено</Text>
      ) : (
        <ul className={styles.grid}>
          {items.map((item) => (
            <li key={`${item.key}:${item.sections.join(",")}`}>
              <MediaCard item={item} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
