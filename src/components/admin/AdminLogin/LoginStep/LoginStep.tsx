import type { ReactNode } from "react";
import Text from "@/components/shared/Text/Text";
import styles from "./LoginStep.module.scss";

type LoginStepProps = {
  title: string;
  description: ReactNode;
  action: (formData: FormData) => void;
  error?: string;
  children: ReactNode;
};

export default function LoginStep({
  title,
  description,
  action,
  error,
  children,
}: LoginStepProps) {
  return (
    <form action={action} className={styles.form}>
      <header className={styles.header}>
        <Text as="h1" size="lg" weight="semibold" leading="tight">
          {title}
        </Text>
        <Text size="sm" variant="muted">
          {description}
        </Text>
      </header>

      {error && (
        <Text size="sm" className={styles.error} role="alert">
          {error}
        </Text>
      )}

      <div className={styles.body}>{children}</div>
    </form>
  );
}
