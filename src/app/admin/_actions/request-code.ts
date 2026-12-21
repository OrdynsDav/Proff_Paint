"use server";

import { fail, failField, parseForm } from "@/lib/admin/auth/action-result";
import { HOUR_MS, RATE_LIMIT_WINDOW_MS } from "@/lib/admin/auth/constants";
import {
  describeMailError,
  mailErrorMessage,
} from "@/lib/admin/auth/mail-error";
import { ADMIN_MESSAGES } from "@/lib/admin/auth/messages";
import { createChallenge, storeChallenge } from "@/lib/admin/challenge";
import { safeEqual } from "@/lib/admin/crypto";
import { checkLimits, loadEnv } from "@/lib/admin/auth/guards";
import { sendLoginCode } from "@/lib/admin/mailer";
import { maskEmail } from "@/lib/admin/mask-email";
import { getClientIp } from "@/lib/admin/request";
import { PasswordSchema } from "@/lib/admin/schemas";
import type { AdminActionState } from "@/lib/admin/types";

export async function requestCodeAction(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const ip = await getClientIp();

  const limited = checkLimits(
    { key: `pwd:${ip}`, limit: 5, windowMs: RATE_LIMIT_WINDOW_MS },
    // общий лимит на случай подмены IP
    { key: "pwd:global", limit: 30, windowMs: RATE_LIMIT_WINDOW_MS },
  );
  if (limited) return limited;

  const form = parseForm(PasswordSchema, formData);
  if (!form.success) return form.state;

  const env = loadEnv();
  if (!env) return fail(ADMIN_MESSAGES.serverError);

  if (!safeEqual(form.data.password, env.ADMIN_PASSWORD)) {
    return failField("password", ADMIN_MESSAGES.wrongPassword);
  }

  // защита почты от заспамливания
  const mailLimited = checkLimits({
    key: "mail:global",
    limit: 10,
    windowMs: HOUR_MS,
    message: ADMIN_MESSAGES.mailLimit,
  });
  if (mailLimited) return mailLimited;

  const challenge = createChallenge();

  try {
    await sendLoginCode(challenge.code);
  } catch (error) {
    console.error(
      "[admin] не удалось отправить письмо",
      describeMailError(error),
    );
    return fail(mailErrorMessage(error));
  }

  await storeChallenge(challenge);
  return { ok: true, maskedEmail: maskEmail(env.ADMIN_EMAIL) };
}
