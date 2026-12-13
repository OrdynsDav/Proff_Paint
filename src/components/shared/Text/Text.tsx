import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import styles from "./Text.module.scss";
import { cn } from "@/helpers/cn";

export type TextSize = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
type Weight = "normal" | "medium" | "semibold" | "bold";
type Variant = "default" | "muted" | "accent" | "inverted" | "onPrimary" | "paper";
type Leading = "tight" | "normal" | "relaxed";
type Fluid = "vw" | "cqi" | false;

type OwnProps<T extends ElementType> = {
  as?: T;
  size?: TextSize;
  fluid?: Fluid;
  weight?: Weight;
  variant?: Variant;
  leading?: Leading;
  className?: string;
  children?: ReactNode;
};

export type TextProps<T extends ElementType> = OwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof OwnProps<T>>;

export default function Text<T extends ElementType = "p">({
  as,
  size = "base",
  fluid = "vw",
  weight = "normal",
  variant = "default",
  leading = "normal",
  className,
  ...rest
}: TextProps<T>) {
  const Component: ElementType = as ?? "p";

  return (
    <Component
      className={cn(styles.text, className)}
      data-size={size}
      data-fluid={fluid || "none"}
      data-weight={weight}
      data-variant={variant}
      data-leading={leading}
      {...rest}
    />
  );
}