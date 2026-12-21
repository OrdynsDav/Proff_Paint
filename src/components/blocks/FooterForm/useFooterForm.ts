import { useState } from "react";
import * as v from "valibot";
import {
  countChars,
  footerFormSchema,
  MESSAGE_MAX,
  type FooterFormValues,
} from "./FooterForm.schema";
import type { Errors, Field, Formatter, Status } from "./FooterForm.types";
import {
  EMPTY_VALUES,
  focusField,
  getErrors,
  validateField,
} from "./FooterForm.utils";

type FieldElement = HTMLInputElement | HTMLTextAreaElement;

export function useFooterForm(
  onSubmit?: (values: FooterFormValues) => void | Promise<void>,
) {
  const [values, setValues] = useState<FooterFormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const handleChange =
    (field: Field, format?: Formatter) =>
    (e: React.ChangeEvent<FieldElement>) => {
      const raw = e.target.value;
      setValues((prev) => ({
        ...prev,
        [field]: format ? format(raw, prev[field]) : raw,
      }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
      if (status !== "idle") setStatus("idle");
    };

  const handleBlur = (field: Field) => () => {
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, values[field]),
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const result = v.safeParse(footerFormSchema, values);
    if (!result.success) {
      const nextErrors = getErrors(result.issues);
      setErrors(nextErrors);
      focusField(e.currentTarget, Object.keys(nextErrors)[0]);
      return;
    }

    setErrors({});
    setStatus("submitting");
    try {
      await onSubmit?.(result.output); // уже с trim
      setValues(EMPTY_VALUES);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const messageLength = countChars(values.message);

  return {
    values,
    errors,
    status,
    messageLength,
    isMessageOverLimit: messageLength > MESSAGE_MAX,
    handleChange,
    handleBlur,
    handleSubmit,
  };
}
