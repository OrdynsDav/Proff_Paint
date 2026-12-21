"use client";

import { useActionState } from "react";
import { requestCodeAction } from "@/app/admin/_actions/request-code";
import Field from "@/components/shared/Field/Field";
import SubmitButton from "@/components/shared/SubmitButton/SubmitButton";
import type { AdminActionState } from "@/lib/admin/types";
import LoginStep from "../LoginStep/LoginStep";

type PasswordStepProps = {
  notice?: string;
  onCodeSent: (maskedEmail: string) => void;
};

const initialState: AdminActionState = {};

export default function PasswordStep({
  notice,
  onCodeSent,
}: PasswordStepProps) {
  const [state, formAction] = useActionState(
    async (prev: AdminActionState, formData: FormData) => {
      const result = await requestCodeAction(prev, formData);
      if (result.ok && result.maskedEmail) onCodeSent(result.maskedEmail);
      return result;
    },
    initialState,
  );

  return (
    <LoginStep
      title="Вход в админ-панель"
      description="Введите пароль. Мы отправим код подтверждения на почту."
      action={formAction}
      error={state.error ?? notice}
    >
      <Field
        label="Пароль"
        name="password"
        type="password"
        autoComplete="current-password"
        error={state.fieldErrors?.password}
        required
      />
      <SubmitButton fullWidth pendingText="Отправляем код…">
        Получить код
      </SubmitButton>
    </LoginStep>
  );
}
