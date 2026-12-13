"use client";

import styles from "./FooterForm.module.scss";
import Button from "@/components/shared/Button/Button";
import Text from "@/components/shared/Text/Text";
import { MESSAGE_MAX, type FooterFormValues } from "./FooterForm.schema";
import { formatPhone } from "@/helpers/formatPhone";
import { useFooterForm } from "./useFooterForm";
import { getErrorId } from "./FooterForm.utils";
import type { Field } from "./FooterForm.types";
import { cn } from "@/helpers/cn";
import FieldError from "./FieldError";

export type { FooterFormValues };

interface FooterFormProps {
  onSubmit?: (values: FooterFormValues) => void | Promise<void>;
}

export default function FooterForm({ onSubmit }: FooterFormProps) {
  const {
    values,
    errors,
    status,
    messageLength,
    isMessageOverLimit,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useFooterForm(onSubmit);

  const inputClass = (field: Field, extra?: string) =>
    cn(styles.input, extra, errors[field] && styles.invalid);

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <input
          className={inputClass("name")}
          type="text"
          name="name"
          placeholder="Имя"
          autoComplete="name"
          value={values.name}
          onChange={handleChange("name")}
          onBlur={handleBlur("name")}
          aria-invalid={!!errors.name}
          aria-describedby={getErrorId("name", errors)}
        />
        <FieldError field="name" errors={errors} />
      </div>

      <div className={styles.field}>
        <input
          className={inputClass("phone")}
          type="tel"
          name="phone"
          placeholder="Телефон"
          autoComplete="tel"
          inputMode="tel"
          value={values.phone}
          onChange={handleChange("phone", formatPhone)}
          onBlur={handleBlur("phone")}
          aria-invalid={!!errors.phone}
          aria-describedby={getErrorId("phone", errors)}
        />
        <FieldError field="phone" errors={errors} />
      </div>

      <div className={styles.field}>
        <textarea
          className={inputClass("message", styles.textarea)}
          name="message"
          placeholder="Сообщение"
          rows={4}
          value={values.message}
          onChange={handleChange("message")}
          onBlur={handleBlur("message")}
          aria-invalid={!!errors.message || isMessageOverLimit}
          aria-describedby={getErrorId("message", errors)}
        />
        <div className={styles.fieldFooter}>
          <FieldError field="message" errors={errors} />
          <Text
            className={cn(
              styles.counter,
              isMessageOverLimit && styles.counterError,
            )}
          >
            {messageLength}/{MESSAGE_MAX}
          </Text>
        </div>
      </div>

      <Button type="submit" fullWidth disabled={status === "submitting"}>
        {status === "submitting" ? "Отправляем..." : "Отправить заявку"}
      </Button>

      {status === "error" && (
        <Text className={styles.error} role="alert">
          Не удалось отправить заявку. Попробуйте ещё раз.
        </Text>
      )}
      {status === "success" && (
        <Text className={styles.success} role="status">
          Заявка отправлена, мы скоро свяжемся с вами.
        </Text>
      )}
    </form>
  );
}
