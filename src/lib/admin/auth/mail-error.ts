import "server-only";
import { ADMIN_MESSAGES } from "./messages";

const DEV_HINTS: Record<string, string> = {
  EAUTH:
    "SMTP не принял логин или пароль. Проверьте SMTP_USER и SMTP_PASSWORD (для Яндекса нужен пароль приложения).",
  ESOCKET:
    "Не удалось подключиться к SMTP. Проверьте SMTP_HOST, SMTP_PORT и SMTP_SECURE.",
  ETIMEDOUT:
    "Не удалось подключиться к SMTP. Проверьте SMTP_HOST, SMTP_PORT и SMTP_SECURE.",
  ECONNECTION:
    "Не удалось подключиться к SMTP. Проверьте SMTP_HOST, SMTP_PORT и SMTP_SECURE.",
};

const getCode = (error: unknown): string =>
  typeof error === "object" && error !== null && "code" in error
    ? String((error as { code?: unknown }).code)
    : "";

/** Подробности только в dev. В проде причина остаётся в логе (pm2 logs) */
export function mailErrorMessage(error: unknown): string {
  if (process.env.NODE_ENV === "production") return ADMIN_MESSAGES.mailFailed;
  return DEV_HINTS[getCode(error)] ?? ADMIN_MESSAGES.mailFailed;
}

export function describeMailError(error: unknown) {
  const e = (
    typeof error === "object" && error !== null ? error : {}
  ) as Record<string, unknown>;

  return {
    code: e.code,
    command: e.command,
    responseCode: e.responseCode,
    message: error instanceof Error ? error.message : String(error),
  };
}
