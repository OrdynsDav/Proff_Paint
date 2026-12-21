"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import Text from "@/components/shared/Text/Text";
import styles from "./MobileMenu.module.scss";
import BurgerMenu from "@/components/icons/BurgerMenu";
import CloseIcon from "@/components/icons/CloseIcon";
import { ROUTES } from "@/config/routes";

export default function MobileMenu({ isAdmin = false }: { isAdmin?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navItems = isAdmin
    ? [...siteConfig.nav, { label: "Админка", href: ROUTES.admin }]
    : siteConfig.nav;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
      <button
        ref={menuButtonRef}
        className={styles.menuButton}
        type="button"
        aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <BurgerMenu />
      </button>
      <nav
        id="mobile-navigation"
        className={`${styles.menu} ${isOpen ? styles.menuOpen : ""}`}
        aria-label="Основная навигация"
        aria-hidden={!isOpen}
      >
        <div className={styles.menu__header}>
          <span className={styles.menu__title}>Меню</span>
          <button
            className={styles.menu__close}
            type="button"
            aria-label="Закрыть меню"
            onClick={closeMenu}
          >
            <CloseIcon />
          </button>
        </div>
        <ul className={styles.menu__list}>
          {navItems.map(({ label, href }) => (
            <li key={label}>
              <Link
                className={styles.menu__link}
                href={href}
                onClick={() => setIsOpen(false)}
                tabIndex={isOpen ? 0 : -1}
                transitionTypes={[
                  href === ROUTES.home ? "nav-back" : "nav-forward",
                ]}
              >
                <Text size="xl" variant="paper" weight="medium">
                  {label}
                </Text>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
