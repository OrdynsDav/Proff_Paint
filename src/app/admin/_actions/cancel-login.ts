"use server";

import { clearChallenge } from "@/lib/admin/challenge";

export async function cancelLoginAction(): Promise<void> {
  await clearChallenge();
}
