import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const digest = (value: string) => createHash("sha256").update(value).digest();

const hmac = (value: string, secret: string) =>
  createHmac("sha256", secret).update(value).digest("base64url");

/** Сравнение за постоянное время, длина строк не важна */
export function safeEqual(a: string, b: string): boolean {
  return timingSafeEqual(digest(a), digest(b));
}

export const hashCode = (id: string, code: string, secret: string) =>
  hmac(`${id}:${code}`, secret);

export function encodeToken(payload: object, secret: string): string {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${hmac(body, secret)}`;
}

export function decodeToken<T extends { exp: number }>(
  token: string | undefined,
  secret: string,
): T | null {
  if (!token) return null;

  const [body, signature, ...rest] = token.split(".");
  if (!body || !signature || rest.length > 0) return null;
  if (!safeEqual(signature, hmac(body, secret))) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8"),
    ) as T;
    return typeof payload.exp === "number" && payload.exp > Date.now()
      ? payload
      : null;
  } catch {
    return null;
  }
}
