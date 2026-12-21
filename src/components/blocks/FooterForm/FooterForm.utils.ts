import * as v from "valibot";
import { footerFormSchema, type FooterFormValues } from "./FooterForm.schema";
import type { Errors, Field } from "./FooterForm.types";

export const EMPTY_VALUES: FooterFormValues = {
  name: "",
  phone: "",
  message: "",
};

// первая ошибка для каждого поля
export function getErrors(issues: readonly v.BaseIssue<unknown>[]): Errors {
  const errors: Errors = {};
  for (const issue of issues) {
    const field = issue.path?.[0]?.key as Field | undefined;
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return errors;
}

// ошибка одного поля или undefined, если поле валидно
export function validateField(field: Field, value: string): string | undefined {
  const result = v.safeParse(footerFormSchema.entries[field], value);
  return result.success ? undefined : result.issues[0].message;
}

export function getErrorId(field: Field, errors: Errors): string | undefined {
  return errors[field] ? `footer-form-${field}-error` : undefined;
}

export function focusField(form: HTMLFormElement, name: string) {
  (form.elements.namedItem(name) as HTMLElement | null)?.focus();
}
