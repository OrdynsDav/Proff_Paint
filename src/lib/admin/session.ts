import "server-only";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cookieOptions } from "./cookie-options";
import {
  createSessionToken,
  SESSION_COOKIE,
  verifySessionToken,
} from "./session-token";

export async function setSession(): Promise<void> {
  await io();
  const { token, maxAge } = createSessionToken();
  (await cookies()).set(SESSION_COOKIE, token, cookieOptions(maxAge));
}

export async function clearSession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function hasSession(): Promise<boolean> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  // Date.now() в decodeToken — только после io(), иначе Cache Components ругается на prerender
  await io();
  return verifySessionToken(token);
}

/** Вызывайте в каждой странице и в каждом server action админки */
export async function requireAdmin(): Promise<void> {
  if (!(await hasSession())) redirect("/admin/login");
}
