import Button from "@/components/shared/Button/Button";
import Text from "@/components/shared/Text/Text";
import styles from "./AdminError.module.scss";

type AdminErrorProps = {
  digest?: string;
  onRetry: () => void;
};

export default function AdminError({ digest, onRetry }: AdminErrorProps) {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <Text as="h1" size="lg" weight="semibold" leading="tight">
          Что-то пошло не так
        </Text>
        <Text size="sm" variant="muted">
          Попробуйте ещё раз. Если ошибка повторяется, загляните в логи сервера
          {digest ? ` (код ${digest})` : ""}.
        </Text>
        <Button onClick={onRetry} fullWidth>
          Повторить
        </Button>
      </div>
    </div>
  );
}
