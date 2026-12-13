import * as v from "valibot";

export const MESSAGE_MAX = 400;
export const countChars = (text: string) => text.replace(/\s/g, "").length;

export const footerFormSchema = v.object({
  name: v.pipe(
    v.string(),
    v.trim(),
    v.nonEmpty("Введите имя"),
    v.minLength(2, "Имя слишком короткое"),
    v.maxLength(60, "Имя слишком длинное"),
  ),
  phone: v.pipe(
    v.string(),
    v.trim(),
    v.nonEmpty("Введите телефон"),
    v.regex(/^[\d\s()+\-]+$/, "Только цифры, пробелы и + ( ) -"),
    v.check((val) => {
      const digits = val.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 15;
    }, "Проверьте номер телефона"),
  ),
  message: v.pipe(
    v.string(),
    v.trim(),
    v.check(
      (val) => countChars(val) <= MESSAGE_MAX,
      `Превышен лимит: не больше ${MESSAGE_MAX} символов`,
    ),
  ),
});

export type FooterFormValues = v.InferOutput<typeof footerFormSchema>;
