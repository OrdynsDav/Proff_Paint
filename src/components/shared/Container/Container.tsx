import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/helpers/cn";
import styles from "./Container.module.scss";

type ContainerProps = ComponentPropsWithoutRef<"div">;

export default function Container({
  className,
  children,
  ...rest
}: ContainerProps) {
  return (
    <div className={cn(styles.container, className)} {...rest}>
      {children}
    </div>
  );
}
