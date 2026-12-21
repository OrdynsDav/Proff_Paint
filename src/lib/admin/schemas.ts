import * as v from "valibot";

export const PasswordSchema = v.object({
  password: v.pipe(
    v.string(),
    v.nonEmpty("Введите пароль"),
    v.maxLength(256, "Слишком длинный пароль"),
  ),
});

export const CodeSchema = v.object({
  code: v.pipe(
    v.string(),
    v.trim(),
    v.regex(/^\d{6}$/, "Введите 6 цифр из письма"),
  ),
});
