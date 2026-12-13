import type { ReactNode } from "react";
import { cn } from "@/helpers/cn";
import styles from "./SectionHeading.module.scss";
import Text, { type TextSize } from "../Text/Text";

type SectionHeadingProps = {
  label?: ReactNode;
  title?: ReactNode;
  variant?: "light" | "dark";
  titleSize?: TextSize;
  className?: string;
};

export default function SectionHeading({
  label,
  title,
  variant = "light",
  titleSize = "2xl",
  className,
}: SectionHeadingProps) {
  if (!label && !title) return null;

  return (
    <div className={cn(styles.heading, className)}>
      {label && (
        <Text
          as="span"
          size="sm"
          weight="bold"
          variant="onPrimary"
          className={styles.label}
        >
          {label}
        </Text>
      )}
      {title && (
        <Text
          as="h2"
          size={titleSize}
          weight="bold"
          leading="tight"
          fluid="cqi"
          variant={variant === "dark" ? "inverted" : "default"}
        >
          {title}
        </Text>
      )}
    </div>
  );
}