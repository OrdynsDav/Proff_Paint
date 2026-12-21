import { retryConversion } from "@/app/admin/_actions/convert";
import Button from "@/components/shared/Button/Button";
import Text from "@/components/shared/Text/Text";
import type { ConvertStatus, PendingVideo } from "@/lib/media/types";
import AutoRefresh from "./AutoRefresh";
import styles from "./PendingVideos.module.scss";

const LABELS: Record<ConvertStatus, string> = {
  queued: "В очереди",
  processing: "Конвертируется…",
  error: "Ошибка конвертации",
  stopped: "Конвертация не запущена",
};

export default function PendingVideos({ items }: { items: PendingVideo[] }) {
  if (items.length === 0) return null;

  const active = items.some(
    ({ status }) => status === "queued" || status === "processing",
  );

  return (
    <section className={styles.section}>
      {active && <AutoRefresh />}
      <Text as="h2" size="lg" weight="bold" leading="tight">
        Обработка видео
      </Text>

      <ul className={styles.list}>
        {items.map(({ key, status }) => (
          <li key={key} className={styles.item}>
            <Text as="span" size="sm" typograf={false} className={styles.name}>
              {key.replace("incoming/", "")}
            </Text>
            <Text as="span" size="sm" variant="muted">
              {LABELS[status]}
            </Text>
            {(status === "error" || status === "stopped") && (
              <form action={retryConversion.bind(null, key)}>
                <Button type="submit" variant="outline" size="sm">
                  Конвертировать
                </Button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
