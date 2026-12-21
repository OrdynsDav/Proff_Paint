import Link from "next/link";
import type { ComponentProps, ComponentPropsWithoutRef } from "react";
import { cn } from "@/helpers/cn";
import styles from "./Button.module.scss";

export type ButtonVariant = "primary" | "outline" | "light";
type Size = "sm" | "md" | "lg";
type Rounded = "none" | "sm" | "md" | "lg" | "full";

type OwnProps = {
  variant?: ButtonVariant;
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

// якорь на этой же странице: "#footer"
const isAnchor = (href: unknown): href is string =>
  typeof href === "string" && href.startsWith("#");

export default function Button(props: ButtonProps) {
  if (isLink(props)) {
    const {
      variant = "primary",
      size = "md",
      rounded = "sm",
      fullWidth,
      className,
      href,
      ...rest
    } = props;

    const common = {
      className: cn(styles.button, className),
      "data-variant": variant,
      "data-size": size,
      "data-rounded": rounded,
      "data-full": fullWidth || undefined,
    };

    // Для якоря обычный <a>: браузер сам прокрутит, без роутера Next
    if (isAnchor(href)) {
      // пропсы, которые есть только у next/link, не должны попасть в DOM
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { prefetch, replace, scroll, ...anchorRest } = rest;

      return (
        <a
          href={href}
          {...common}
          {...(anchorRest as ComponentPropsWithoutRef<"a">)}
        />
      );
    }

    return <Link href={href} {...common} {...rest} />;
  }

  const {
    variant = "primary",
    size = "md",
    rounded = "sm",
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
