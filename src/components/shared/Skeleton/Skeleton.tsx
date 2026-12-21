import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import { cn } from "@/helpers/cn";
import styles from "./Skeleton.module.scss";

type Variant = "text" | "rect" | "circle";
type Animation = "pulse" | "wave" | "none";
type Tone = "light" | "dark";
type Rounded = "none" | "md" | "lg" | "full";
type Size = number | string;

type SkeletonProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  variant?: Variant;
  animation?: Animation;
  tone?: Tone;
  width?: Size;
  height?: Size;
  aspectRatio?: string;
  rounded?: Rounded;
  lines?: number; // только для variant="text"
};

const toCss = (value?: Size) =>
  typeof value === "number" ? `${value / 16}rem` : value;

export default function Skeleton({
  variant = "rect",
  animation = "wave",
  tone = "light",
  width,
  height,
  aspectRatio,
  rounded,
  lines = 1,
  className,
  style,
  ...rest
}: SkeletonProps) {
  const vars = {
    "--sk-width": toCss(width),
    "--sk-height": toCss(height),
    "--sk-aspect": aspectRatio,
    ...style,
  } as CSSProperties;

  // несколько строк текста, последняя короче
  if (variant === "text" && lines > 1) {
    return (
      <div
        className={cn(styles.lines, className)}
        style={vars}
        aria-hidden="true"
        {...rest}
      >
        {Array.from({ length: lines }, (_, i) => (
          <span
            key={i}
            className={styles.skeleton}
            data-variant="text"
            data-animation={animation}
            data-tone={tone}
            data-rounded={rounded}
            data-last={i === lines - 1 || undefined}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(styles.skeleton, className)}
      data-variant={variant}
      data-animation={animation}
      data-tone={tone}
      data-rounded={rounded}
      style={vars}
      aria-hidden="true"
      {...rest}
    />
  );
}
