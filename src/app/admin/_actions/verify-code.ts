"use server";

import { redirect } from "next/navigation";
import {
  checkChallenge,
  clearChallenge,
  type ChallengeResult,
} from "@/lib/admin/challenge";
import { getClientIp } from "@/lib/admin/request";
import { CodeSchema } from "@/lib/admin/schemas";
import { setSession } from "@/lib/admin/session";
import type { AdminActionState } from "@/lib/admin/types";
import { ADMIN_MESSAGES } from "@/lib/admin/auth/messages";
import { checkLimits } from "@/lib/admin/auth/guards";
import { fail, parseForm } from "@/lib/admin/auth/action-result";
import { RATE_LIMIT_WINDOW_MS } from "@/lib/admin/auth/constants";

const FAILURES: Record<Exclude<ChallengeResult, "ok">, AdminActionState> = {
  invalid: { fieldErrors: { code: ADMIN_MESSAGES.wrongCode } },
  locked: { error: ADMIN_MESSAGES.codeLocked, restart: true },
  expired: { error: ADMIN_MESSAGES.codeExpired, restart: true },
};

export async function verifyCodeAction(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const ip = await getClientIp();

  const limited = checkLimits({
    key: `code:${ip}`,
    limit: 10,
    windowMs: RATE_LIMIT_WINDOW_MS,
  });
  if (limited) return limited;

  const form = parseForm(CodeSchema, formData);
  if (!form.success) return form.state;

  let result: ChallengeResult;
  try {
    result = await checkChallenge(form.data.code);
  } catch (error) {
    console.error("[admin] ошибка проверки кода", error);
    return fail(ADMIN_MESSAGES.serverError);
  }

  if (result !== "ok") {
    const failure = FAILURES[result];
    if (failure.restart) await clearChallenge();
    return failure;
  }

  await clearChallenge();
  await setSession();
  // redirect бросает исключение, поэтому он вне try/catch
  redirect("/admin");
}
