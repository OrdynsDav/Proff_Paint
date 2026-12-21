import "server-only";
import * as v from "valibot";
import type { AdminActionState } from "../types";

export const fail = (
  error: string,
  extra?: Omit<AdminActionState, "ok" | "error">,
): AdminActionState => ({ error, ...extra });

export const failField = (
  field: string,
  message: string,
): AdminActionState => ({
  fieldErrors: { [field]: message },
});

type ParsedForm<TSchema extends v.GenericSchema> =
  | { success: true; data: v.InferOutput<TSchema> }
  | { success: false; state: AdminActionState };

/** FormData -> валидные данные или готовый state с ошибками по полям */
export function parseForm<TSchema extends v.GenericSchema>(
  schema: TSchema,
  formData: FormData,
): ParsedForm<TSchema> {
  const result = v.safeParse(schema, Object.fromEntries(formData));
  if (result.success) return { success: true, data: result.output };

  const nested = v.flatten(result.issues).nested ?? {};
  const fieldErrors = Object.fromEntries(
    Object.entries(nested).map(([name, messages]) => [name, messages?.[0]]),
  );

  // ошибка без привязки к полю (например, пришёл не тот набор полей)
  if (Object.keys(fieldErrors).length === 0) {
    return { success: false, state: fail(result.issues[0].message) };
  }
  return { success: false, state: { fieldErrors } };
}
