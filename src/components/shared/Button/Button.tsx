import Link from "next/link";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";
import { cn } from "@/helpers/cn";
import styles from "./Button.module.scss";

type Variant = "primary" | "outline" | "light";
type Size = "sm" | "md" | "lg";
type Rounded = "none" | "sm" | "md" | "lg" | "full";

type OwnProps = {
  variant?: Variant;
  size?: Size;
  rounded?: Rounded;
  fullWidth?: boolean;
  className?: string;
};

type LinkProps = ComponentProps<typeof Link>;

type ButtonAsButton = OwnProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof OwnProps> & {
    href?: undefined;
  };

type ButtonAsLink = OwnProps &
  Omit<LinkProps, keyof OwnProps> & {
    href: LinkProps["href"];
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

function isLink(props: ButtonProps): props is ButtonAsLink {
  return props.href !== undefined;
}

export default function Button(props: ButtonProps) {
  if (isLink(props)) {
    const {
      variant = "primary",
      size = "md",
      rounded = "md",
      fullWidth,
      className,
      ...rest
    } = props;

    return (
      <Link
        className={cn(styles.button, className)}
        data-variant={variant}
        data-size={size}
        data-rounded={rounded}
        data-full={fullWidth || undefined}
        {...rest}
      />
    );
  }

  const {
    variant = "primary",
    size = "md",
    rounded = "md",
    fullWidth,
    className,
    type = "button",
    ...rest
  } = props;

  return (
    <button
      type={type}
      className={cn(styles.button, className)}
      data-variant={variant}
      data-size={size}
      data-rounded={rounded}
      data-full={fullWidth || undefined}
      {...rest}
    />
  );
}