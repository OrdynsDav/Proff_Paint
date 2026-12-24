import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { getAdminEnv } from "./env";

const g = globalThis as typeof globalThis & { __adminMailer?: Transporter };

function getTransport(): Transporter {
  if (!g.__adminMailer) {
    const env = getAdminEnv();
    g.__adminMailer = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD },
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 12_000,
    });
  }
  return g.__adminMailer;
}

function resetTransport() {
  g.__adminMailer = undefined;
}

export async function sendLoginCode(code: string): Promise<void> {
  const env = getAdminEnv();
  const ttl = env.ADMIN_CODE_TTL_MINUTES;

  try {
    await getTransport().sendMail({
      from: env.SMTP_FROM,
      to: env.ADMIN_EMAIL,
      subject: "Код входа в админ-панель Proff-Paint",
      text: `Код входа: ${code}\nДействует ${ttl} мин. Если это были не вы, просто проигнорируйте письмо.`,
      html: `
      <p>Код входа в админ-панель Proff-Paint:</p>
      <p style="font-size:28px;font-weight:700;letter-spacing:6px;margin:16px 0">${code}</p>
      <p>Действует ${ttl} мин. Если это были не вы, просто проигнорируйте письмо.</p>
    `,
    });
  } catch (error) {
    resetTransport();
    throw error;
  }
}

type Lead = { name: string; phone: string; message: string };

export async function sendLead({ name, phone, message }: Lead): Promise<void> {
  const env = getAdminEnv();

  try {
    // только text: пользовательский ввод не попадает в HTML
    await getTransport().sendMail({
      from: env.SMTP_FROM,
      to: env.LEAD_EMAIL || env.ADMIN_EMAIL,
      subject: "Новая заявка с сайта Proff-Paint",
      text: `Имя: ${name}\nТелефон: ${phone}\nСообщение: ${message || "не указано"}`,
    });
  } catch (error) {
    resetTransport();
    throw error;
  }
}