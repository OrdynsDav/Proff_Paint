"use server";

import { redirect } from "next/navigation";
import { clearSession } from "@/lib/admin/session";

export async function logoutAction(): Promise<void> {
  await clearSession();
  redirect("/admin/login");
}
