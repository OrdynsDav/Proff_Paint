import Container from "@/components/shared/Container/Container";
import Text from "@/components/shared/Text/Text";
import styles from "./Header.module.scss";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/config/routes";
import Image from "next/image";

export default function Header() {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.header__wrapper}>
          <Link className={styles.header__logo} href={ROUTES.home}>
            {/* <Text
              className={styles.header__title}
              variant="paper"
              size="lg"
              leading="tight"
              weight="bold"
            >
              {siteConfig.name}
            </Text> */}
            <Image src="/logo-removebg.png" alt="" width={120} height={90} />
          </Link>
          <nav className={styles.headerNav}>
            <ul className={styles.headerNav__list}>
              {siteConfig.nav.map(({ label, href }) => {
                return (
                  <li key={label}>
                    <Link className={styles.headerNav__link} href={href}>
                      <Text
                        className={styles.headerNav__text}
                        size="sm"
                        variant="paper"
                        weight="medium"
                      >
                        {label}
                      </Text>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
