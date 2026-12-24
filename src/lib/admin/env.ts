import "server-only";
import * as v from "valibot";

const toNumber = (min: number, max: number, fallback: string) =>
  v.pipe(
    v.optional(v.string(), fallback),
    v.transform(Number),
    v.integer(),
    v.minValue(min),
    v.maxValue(max),
  );

const EnvSchema = v.object({
  ADMIN_PASSWORD: v.pipe(v.string(), v.minLength(8)),
  ADMIN_EMAIL: v.pipe(v.string(), v.email()),
  ADMIN_SESSION_SECRET: v.pipe(v.string(), v.minLength(32)),
  ADMIN_CODE_TTL_MINUTES: toNumber(1, 60, "10"),
  ADMIN_SESSION_TTL_HOURS: toNumber(1, 168, "8"),

  // Куда слать заявки; пусто — на ADMIN_EMAIL
  LEAD_EMAIL: v.optional(
    v.union([v.literal(""), v.pipe(v.string(), v.email())]),
  ),

  SMTP_HOST: v.pipe(v.string(), v.nonEmpty()),
  SMTP_PORT: toNumber(1, 65535, "465"),
  SMTP_SECURE: v.pipe(
    v.optional(v.picklist(["true", "false"]), "true"),
    v.transform((value) => value === "true"),
  ),
  SMTP_USER: v.pipe(v.string(), v.nonEmpty()),
  SMTP_PASSWORD: v.pipe(v.string(), v.nonEmpty()),
  SMTP_FROM: v.pipe(v.string(), v.nonEmpty()),
});

export class AdminEnvError extends Error {}

export type AdminEnv = v.InferOutput<typeof EnvSchema>;

let cached: AdminEnv | undefined;

// Читаем лениво, чтобы `next build` не падал без env
export function getAdminEnv(): AdminEnv {
  if (cached) return cached;

  const result = v.safeParse(EnvSchema, process.env);
  if (!result.success) {
    const names = new Set(
      result.issues.flatMap(
        (issue) => issue.path?.map((item) => String(item.key)) ?? [],
      ),
    );

    throw new AdminEnvError(
      `Некорректные переменные окружения: ${[...names].join(", ")}`,
    );
  }

  cached = result.output;
  return cached;
}
