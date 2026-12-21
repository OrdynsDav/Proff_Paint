"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import Button, { type ButtonVariant } from "../Button/Button";

type SubmitButtonProps = {
  children: ReactNode;
  pendingText?: ReactNode;
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
};

export default function SubmitButton({
  children,
  pendingText,
  ...rest
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} aria-busy={pending} {...rest}>
      {pending && pendingText ? pendingText : children}
    </Button>
  );
}
