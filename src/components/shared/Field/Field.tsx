import { useId } from "react";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/helpers/cn";
import Text from "../Text/Text";
import styles from "./Field.module.scss";
import controls from "./FormControl.module.scss";

type FieldProps = Omit<ComponentPropsWithoutRef<"input">, "id"> & {
  label: string;
  hint?: string;
  error?: string;
  wrapperClassName?: string;
};

export default function Field({
  label,
  hint,
  error,
  className,
  wrapperClassName,
  ...rest
}: FieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = error ? errorId : hint ? hintId : undefined;

  return (
    <div className={cn(styles.field, wrapperClassName)}>
      <Text
        as="label"
        htmlFor={id}
        size="sm"
        weight="medium"
        className={styles.label}
      >
        {label}
      </Text>
      <input
        id={id}
        className={cn(controls.control, className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        {...rest}
      />
      {error ? (
        <Text id={errorId} size="xs" className={styles.error} role="alert">
          {error}
        </Text>
      ) : hint ? (
        <Text id={hintId} size="xs" variant="muted">
          {hint}
        </Text>
      ) : null}
    </div>
  );
}
