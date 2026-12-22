import { Children } from "react";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import styles from "./Text.module.scss";
import { cn } from "@/helpers/cn";
import { t } from "@/lib/typograf";

export type TextSize = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
type Weight = "normal" | "medium" | "semibold" | "bold";
type Variant =
  "default" | "muted" | "accent" | "inverted" | "onPrimary" | "paper";
type Leading = "tight" | "normal" | "relaxed";
type Fluid = "vw" | "cqi" | false;

type OwnProps<T extends ElementType> = {
  as?: T;
  size?: TextSize;
  fluid?: Fluid;
  weight?: Weight;
  variant?: Variant;
  leading?: Leading;
  lines?: number;
  typograf?: boolean;
  className?: string;
  children?: ReactNode;
};

export type TextProps<T extends ElementType> = OwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof OwnProps<T>>;

const typographChildren = (children: ReactNode): ReactNode =>
  Children.map(children, (child) =>
    typeof child === "string" ? t(child) : child,
  );

export default function Text<T extends ElementType = "p">({
  as,
  size = "base",
  fluid = "vw",
  weight = "normal",
  variant = "default",
  leading = "normal",
  lines,
  typograf = true,
  className,
  children,
  ...rest
}: TextProps<T>) {
  const Component: ElementType = as ?? "p";
  const lineClamp =
    lines !== undefined && Number.isInteger(lines) && lines > 0
      ? lines
      : undefined;
  const textStyle =
    lineClamp === undefined
      ? rest.style
      : { ...rest.style, WebkitLineClamp: lineClamp };

  return (
    <Component
      className={cn(styles.text, className)}
      data-size={size}
      data-fluid={fluid || "none"}
      data-weight={weight}
      data-variant={variant}
      data-leading={leading}
      {...rest}
      data-lines={lineClamp}
      style={textStyle}
    >
      {typograf ? typographChildren(children) : children}
    </Component>
  );
}
