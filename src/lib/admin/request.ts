import "server-only";
import { headers } from "next/headers";

// nginx должен перезаписывать заголовок: proxy_set_header X-Real-IP $remote_addr;
export async function getClientIp(): Promise<string> {
  const h = await headers();
  const realIp = h.get("x-real-ip");
  if (realIp) return realIp;
  // последний элемент добавляет nginx, первый может подделать клиент
  return h.get("x-forwarded-for")?.split(",").at(-1)?.trim() || "unknown";
}
