import "server-only";
import { fail } from "./action-result";
import { ADMIN_MESSAGES } from "./messages";
import type { AdminActionState } from "../types";
import { getAdminEnv, type AdminEnv } from "../env";
import { hit } from "../rate-limit";

type Limit = { key: string; limit: number; windowMs: number; message?: string };

/**
 * Проверяет лимиты по порядку и останавливается на первом сработавшем,
 * поэтому заблокированный IP не расходует общий счётчик.
 */
export function checkLimits(...limits: Limit[]): AdminActionState | null {
  for (const { key, limit, windowMs, message } of limits) {
    const result = hit(key, limit, windowMs);
    if (!result.allowed) {
      return fail(message ?? ADMIN_MESSAGES.tooMany(result.retryAfterMin));
    }
  }
  return null;
}

/** null, если env некорректен (причина уже в логе) */
export function loadEnv(): AdminEnv | null {
  try {
    return getAdminEnv();
  } catch (error) {
    console.error("[admin]", error instanceof Error ? error.message : error);
    return null;
  }
}
