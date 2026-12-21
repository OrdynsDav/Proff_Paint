import Text from "@/components/shared/Text/Text";
import type { Upload } from "../MediaUploader/lib/useMediaUpload";
import styles from "./UploadList.module.scss";

export default function UploadList({ uploads }: { uploads: Upload[] }) {
  if (uploads.length === 0) return null;

  return (
    <ul className={styles.list} aria-live="polite">
      {uploads.map(({ id, name, progress, error }) => (
        <li key={id} className={styles.item}>
          <Text as="span" size="sm" typograf={false} className={styles.name}>
            {name}
          </Text>
          {error ? (
            <Text as="span" size="sm" className={styles.error}>
              {error}
            </Text>
          ) : (
            <progress className={styles.progress} max={100} value={progress} />
          )}
        </li>
      ))}
    </ul>
  );
}
