import { logoutAction } from "@/app/admin/_actions/logout";
import Button from "@/components/shared/Button/Button";
import Container from "@/components/shared/Container/Container";
import Text from "@/components/shared/Text/Text";
import styles from "./AdminHeader.module.scss";
import Navigation from "@/components/blocks/Navigation/Navigation";

export default function AdminHeader() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Text as="span" weight="semibold" variant="inverted">
          Proff-Paint - Админ-панель
        </Text>
        <Navigation />
        <form action={logoutAction}>
          <Button type="submit" variant="light" size="sm">
            Выйти
          </Button>
        </form>
      </Container>
    </header>
  );
}
