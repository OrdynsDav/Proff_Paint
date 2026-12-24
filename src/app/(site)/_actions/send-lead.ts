"use server";

import * as v from "valibot";
import { footerFormSchema } from "@/components/blocks/FooterForm/FooterForm.schema";
import { HOUR_MS, RATE_LIMIT_WINDOW_MS } from "@/lib/admin/auth/constants";
import { describeMailError } from "@/lib/admin/auth/mail-error";
import { sendLead } from "@/lib/admin/mailer";
import { hit } from "@/lib/admin/rate-limit";
import { getClientIp } from "@/lib/admin/request";

// Ошибка бросается, а не возвращается: форма ловит её и показывает своё сообщение
export async function sendLeadAction(values: unknown): Promise<void> {
  const result = v.safeParse(footerFormSchema, values);
  if (!result.success) throw new Error("Некорректная заявка");

  const ip = await getClientIp();
  // общий лимит проверяется только если прошёл лимит по IP
  const allowed =
    hit(`lead:${ip}`, 3, RATE_LIMIT_WINDOW_MS).allowed &&
    hit("lead:global", 30, HOUR_MS).allowed;
  if (!allowed) throw new Error("Слишком много заявок");

  try {
    await sendLead(result.output);
  } catch (error) {
    console.error(
      "[lead] не удалось отправить заявку",
      describeMailError(error),
    );
    throw new Error("Не удалось отправить заявку");
  }
}