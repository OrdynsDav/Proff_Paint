import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/helpers/cn";
import styles from "./Section.module.scss";
import Container from "../Container/Container";
import SectionHeading from "../SectionHeading/SectionHeading";

type SectionProps = Omit<ComponentPropsWithoutRef<"section">, "title"> & {
  variant?: "light" | "dark";
  spacing?: "md" | "lg";
  label?: ReactNode;
  title?: ReactNode;
  action?: ReactNode;
  containerClassName?: string;
};

export default function Section({
  variant = "light",
  spacing = "lg",
  label,
  title,
  action,
  className,
  containerClassName,
  children,
  ...rest
}: SectionProps) {
  const hasHeader = Boolean(label || title || action);

  return (
    <section
      className={cn(styles.section, className)}
      data-variant={variant}
      data-spacing={spacing}
      {...rest}
    >
      <Container className={cn(styles.container, containerClassName)}>
        {hasHeader && (
          <div className={styles.header}>
            <SectionHeading label={label} title={title} variant={variant} />
            {action && <div className={styles.action}>{action}</div>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
