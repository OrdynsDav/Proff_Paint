"use client";

import { useActionState } from "react";
import { cancelLoginAction } from "@/app/admin/_actions/cancel-login";
import { verifyCodeAction } from "@/app/admin/_actions/verify-code";
import Button from "@/components/shared/Button/Button";
import Field from "@/components/shared/Field/Field";
import SubmitButton from "@/components/shared/SubmitButton/SubmitButton";
import type { AdminActionState } from "@/lib/admin/types";
import LoginStep from "../LoginStep/LoginStep";

type CodeStepProps = {
  maskedEmail: string;
  onRestart: (notice?: string) => void;
};

const initialState: AdminActionState = {};

export default function CodeStep({ maskedEmail, onRestart }: CodeStepProps) {
  const [state, formAction] = useActionState(verifyCodeAction, initialState);

  const handleBack = () => {
    cancelLoginAction().catch(() => {});
    onRestart();
  };

  return (
    <LoginStep
      title="Код из письма"
      description={
        <>
          Мы отправили 6-значный код на <strong>{maskedEmail}</strong>.
        </>
      }
      action={formAction}
      error={state.error}
    >
      {state.restart ? (
        <Button fullWidth onClick={() => onRestart(state.error)}>
          Войти заново
        </Button>
      ) : (
        <>
          <Field
            label="Код подтверждения"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="\d{6}"
            maxLength={6}
            error={state.fieldErrors?.code}
            required
          />
          <SubmitButton fullWidth pendingText="Проверяем…">
            Войти
          </SubmitButton>
          <Button variant="outline" fullWidth onClick={handleBack}>
            Назад
          </Button>
        </>
      )}
    </LoginStep>
  );
}
