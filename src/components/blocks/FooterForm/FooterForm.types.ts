import type { FooterFormValues } from "./FooterForm.schema";

export type Field = keyof FooterFormValues;
export type Errors = Partial<Record<Field, string>>;
export type Status = "idle" | "submitting" | "success" | "error";
export type Formatter = (next: string, prev: string) => string;
