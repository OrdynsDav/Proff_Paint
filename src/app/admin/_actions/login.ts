"use server";

import { redirect } from "next/navigation";
import * as v from "valibot";
import { checkChallenge, clearChallenge, createChallenge, storeChallenge } from "@/lib/admin/challenge";
import { safeEqual } from "@/lib/admin/crypto";
import { getAdminEnv } from "@/lib/admin/env";
import { sendLoginCode } from "@/lib/admin/mailer";
import { maskEmail } from "@/lib/admin/mask-email";
import { hit } from "@/lib/admin/rate-limit";
import { getClientIp } from "@/lib/admin/request";
import { CodeSchema, PasswordSchema } from "@/lib/admin/schemas";
import { setSession } from "@/lib/admin/session";
import type { AdminActionState } from "@/lib/admin/types";

const WINDOW_MS = 15 * 60_000;
const SERVER_ERROR = "Ошибка сервера. Проверьте настройки и попробуйте позже.";

const tooMany = (minutes: number): AdminActionState => ({
  error: `Слишком много попыток. Повторите через ${minutes} мин.`,
});

export async function requestCodeAction(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const ip = await getClientIp();

  const perIp = hit(`pwd:${ip}`, 5, WINDOW_MS);
  // общий лимит на случай подмены IP
  const global = hit("pwd:global", 30, WINDOW_MS);
  if (!perIp.allowed) return tooMany(perIp.retryAfterMin);
  if (!global.allowed) return tooMany(global.retryAfterMin);

  const parsed = v.safeParse(PasswordSchema, Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.issues[0].message };

  let env;
  try {
    env = getAdminEnv();
  } catch (error) {
    console.error("[admin] некорректные переменные окружения", error);
    return { error: SERVER_ERROR };
  }

  if (!safeEqual(parsed.output.password, env.ADMIN_PASSWORD)) {
    return { error: "Неверный пароль" };
  }

  // защита почты от заспамливания
  if (!hit("mail:global", 10, 60 * 60_000).allowed) {
    return { error: "Лимит отправки писем исчерпан. Попробуйте через час." };
  }

  const challenge = createChallenge();

  try {
    await sendLoginCode(challenge.code);
  } catch (error) {
    console.error("[admin] не удалось отправить письмо", error);
    return { error: mailErrorMessage(error) };
  }

  await storeChallenge(challenge);
  return { ok: true, maskedEmail: maskEmail(env.ADMIN_EMAIL) };
}

function mailErrorMessage(error: unknown): string {
  const code =
    typeof error === "object" && error && "code" in error
      ? String((error as { code?: unknown }).code)
      : "";

  if (code === "EAUTH") {
    return "SMTP не принял логин или пароль. Проверьте SMTP_USER и SMTP_PASSWORD (для Яндекса нужен пароль приложения).";
  }
  if (code === "ESOCKET" || code === "ETIMEDOUT" || code === "ECONNECTION") {
    return "Не удалось подключиться к SMTP. Проверьте SMTP_HOST, SMTP_PORT и SMTP_SECURE.";
  }
  return "Не удалось отправить письмо с кодом. Попробуйте позже.";
}

export async function verifyCodeAction(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const ip = await getClientIp();
  const limit = hit(`code:${ip}`, 10, WINDOW_MS);
  if (!limit.allowed) return tooMany(limit.retryAfterMin);

  const parsed = v.safeParse(CodeSchema, Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.issues[0].message };

  let result;
  try {
    result = await checkChallenge(parsed.output.code);
  } catch (error) {
    console.error("[admin] ошибка проверки кода", error);
    return { error: SERVER_ERROR };
  }

  switch (result) {
    case "invalid":
      return { error: "Неверный код" };
    case "locked":
      await clearChallenge();
      return { error: "Слишком много неверных попыток. Войдите заново.", restart: true };
    case "expired":
      await clearChallenge();
      return { error: "Код истёк. Войдите заново.", restart: true };
  }

  await clearChallenge();
  await setSession();
  redirect("/admin");
}

export async function cancelLoginAction(): Promise<void> {
  await clearChallenge();
}
