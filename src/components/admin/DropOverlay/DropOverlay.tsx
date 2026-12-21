import Text from "@/components/shared/Text/Text";
import styles from "./DropOverlay.module.scss";

export default function DropOverlay({ busy }: { busy: boolean }) {
  return (
    <div className={styles.overlay}>
      <Text as="span" size="lg" weight="bold" variant="paper">
        {busy ? "Дождитесь окончания загрузки" : "Отпустите, чтобы загрузить"}
      </Text>
    </div>
  );
}
