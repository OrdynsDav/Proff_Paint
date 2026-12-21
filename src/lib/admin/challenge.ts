import "server-only";
import { randomInt, randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { cookieOptions } from "./cookie-options";
import { decodeToken, encodeToken, hashCode, safeEqual } from "./crypto";
import { getAdminEnv } from "./env";

export const CHALLENGE_COOKIE = "admin_challenge";
const CHALLENGE_PATH = "/admin";
const MAX_FAILED_ATTEMPTS = 5;

type ChallengePayload = { id: string; hash: string; exp: number };
type ChallengeState = { failed: number; used: boolean; exp: number };

export type ChallengeResult = "ok" | "invalid" | "locked" | "expired";
export type NewChallenge = { code: string; token: string; maxAge: number };

const g = globalThis as typeof globalThis & {
  __adminChallengeState?: Map<string, ChallengeState>;
};
const states = (g.__adminChallengeState ??= new Map<string, ChallengeState>());

function prune(now: number) {
  for (const [id, state] of states) {
    if (state.exp <= now) states.delete(id);
  }
}

/** Создаёт код и токен. Куку ставим отдельно, только после успешной отправки письма */
export function createChallenge(): NewChallenge {
  const { ADMIN_SESSION_SECRET, ADMIN_CODE_TTL_MINUTES } = getAdminEnv();
  const maxAge = ADMIN_CODE_TTL_MINUTES * 60;
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const id = randomUUID();

  const payload: ChallengePayload = {
    id,
    hash: hashCode(id, code, ADMIN_SESSION_SECRET),
    exp: Date.now() + maxAge * 1000,
  };

  return { code, token: encodeToken(payload, ADMIN_SESSION_SECRET), maxAge };
}

export async function storeChallenge({
  token,
  maxAge,
}: NewChallenge): Promise<void> {
  (await cookies()).set(
    CHALLENGE_COOKIE,
    token,
    cookieOptions(maxAge, CHALLENGE_PATH),
  );
}

export async function clearChallenge(): Promise<void> {
  (await cookies()).delete({ name: CHALLENGE_COOKIE, path: CHALLENGE_PATH });
}

export async function checkChallenge(code: string): Promise<ChallengeResult> {
  const { ADMIN_SESSION_SECRET } = getAdminEnv();
  const token = (await cookies()).get(CHALLENGE_COOKIE)?.value;
  const payload = decodeToken<ChallengePayload>(token, ADMIN_SESSION_SECRET);
  if (!payload) return "expired";

  prune(Date.now());

  const state = states.get(payload.id) ?? {
    failed: 0,
    used: false,
    exp: payload.exp,
  };
  states.set(payload.id, state);

  if (state.used) return "expired";
  if (state.failed >= MAX_FAILED_ATTEMPTS) return "locked";

  if (
    !safeEqual(hashCode(payload.id, code, ADMIN_SESSION_SECRET), payload.hash)
  ) {
    state.failed += 1;
    return state.failed >= MAX_FAILED_ATTEMPTS ? "locked" : "invalid";
  }

  state.used = true;
  return "ok";
}
