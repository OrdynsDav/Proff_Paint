import Text from "@/components/shared/Text/Text";
import { ROUTES } from "@/config/routes";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import styles from "./Navigation.module.scss";

export default function Navigation({ isAdmin = false }: { isAdmin?: boolean }) {
  const navItems = isAdmin
    ? [...siteConfig.nav, { label: "Админка", href: ROUTES.admin }]
    : siteConfig.nav;
  return (
    <nav className={styles.nav}>
      <ul className={styles.nav__list}>
        {navItems.map(({ label, href }) => {
          return (
            <li key={label}>
              <Link
                className={styles.nav__link}
                href={href}
                transitionTypes={[
                  href === ROUTES.home ? "nav-back" : "nav-forward",
                ]}
              >
                <Text
                  className={styles.nav__text}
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
  );
}
