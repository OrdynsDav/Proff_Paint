import "server-only";
import { decodeToken, encodeToken } from "./crypto";
import { getAdminEnv } from "./env";

export const SESSION_COOKIE = "admin_session";

type SessionPayload = { sub: "admin"; exp: number };

export function createSessionToken() {
  const { ADMIN_SESSION_SECRET, ADMIN_SESSION_TTL_HOURS } = getAdminEnv();
  const maxAge = ADMIN_SESSION_TTL_HOURS * 3600;
  const payload: SessionPayload = {
    sub: "admin",
    exp: Date.now() + maxAge * 1000,
  };

  return { token: encodeToken(payload, ADMIN_SESSION_SECRET), maxAge };
}

export function verifySessionToken(token: string | undefined): boolean {
  try {
    const { ADMIN_SESSION_SECRET } = getAdminEnv();
    return (
      decodeToken<SessionPayload>(token, ADMIN_SESSION_SECRET)?.sub === "admin"
    );
  } catch {
    // env невалиден: считаем, что сессии нет
    return false;
  }
}
