export type AdminActionState = {
  ok?: boolean;
  error?: string;
  maskedEmail?: string;
  /** Код больше нельзя ввести: нужно начать вход заново */
  restart?: boolean;
};
