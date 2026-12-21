export type AdminActionState = {
  ok?: boolean;
  /** Общая ошибка формы: сервер, лимиты, истёкший код */
  error?: string;
  /** Ошибки конкретных полей, ключ = name инпута */
  fieldErrors?: Partial<Record<string, string>>;
  maskedEmail?: string;
  /** Код больше нельзя ввести: нужно начать вход заново */
  restart?: boolean;
};
