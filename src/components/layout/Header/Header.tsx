"use client";

import Container from "@/components/shared/Container/Container";
import Text from "@/components/shared/Text/Text";
import styles from "./Header.module.scss";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ROUTES } from "@/config/routes";
import Image from "next/image";
import MobileMenu from "../MobileMenu/MobileMenu";
import { usePathname } from "next/navigation";
import { cn } from "@/helpers/cn";
import Navigation from "@/components/blocks/Navigation/Navigation";

export default function Header({ isAdmin = false }: { isAdmin?: boolean }) {
  const pathname = usePathname();
  const isDark = pathname !== ROUTES.home;
  const navItems = isAdmin
    ? [...siteConfig.nav, { label: "Админка", href: ROUTES.admin }]
    : siteConfig.nav;

  return (
    <header
      className={cn(styles.header, isDark && styles.headerDark)}
      style={{ viewTransitionName: "site-header" }}
    >
      <Container>
        <div className={styles.header__wrapper}>
          <Link
            className={styles.header__logo}
            href={ROUTES.home}
            transitionTypes={["nav-back"]}
          >
            <Image src="/logo-removebg.png" alt="" width={120} height={90} />
          </Link>
          <Navigation isAdmin={isAdmin} />
          <MobileMenu isAdmin={isAdmin} />
        </div>
      </Container>
    </header>
  );
}
