"use server";

import { refresh } from "next/cache";
import * as v from "valibot";
import { enqueueConversion } from "@/lib/media/queue";
import { incomingKeySchema } from "@/lib/media/schemas";
import { requireAdmin } from "@/lib/admin/session";

export async function retryConversion(key: string) {
  await requireAdmin();

  enqueueConversion(v.parse(incomingKeySchema, key));
  refresh();
}
