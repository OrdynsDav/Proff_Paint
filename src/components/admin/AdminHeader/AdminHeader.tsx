import { logoutAction } from "@/app/admin/_actions/logout";
import Button from "@/components/shared/Button/Button";
import Container from "@/components/shared/Container/Container";
import Text from "@/components/shared/Text/Text";
import styles from "./AdminHeader.module.scss";
import ArrowLeft from "@/components/icons/ArrowLeft";
import { ROUTES } from "@/config/routes";

export default function AdminHeader() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Button href={ROUTES.home} variant="light" size="sm">
          <ArrowLeft /> На главную
        </Button>
        <Text as="span" weight="semibold" variant="inverted">
          Proff-Paint - Админ-панель
        </Text>
        <form action={logoutAction}>
          <Button type="submit" variant="light" size="sm">
            Выйти
          </Button>
        </form>
      </Container>
    </header>
  );
}
