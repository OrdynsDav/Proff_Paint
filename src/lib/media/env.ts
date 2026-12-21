import * as v from "valibot";

const required = v.pipe(v.string(), v.nonEmpty());

const schema = v.object({
  S3_ENDPOINT: v.pipe(v.string(), v.url()),
  S3_REGION: required,
  S3_BUCKET: required,
  S3_ACCESS_KEY_ID: required,
  S3_SECRET_ACCESS_KEY: required,
});

export function getS3Env() {
  const result = v.safeParse(schema, process.env);

  if (!result.success) {
    // только имена переменных, без значений
    const names = result.issues.map((issue) => v.getDotPath(issue));
    throw new Error(`Не заданы или неверны переменные: ${names.join(", ")}`);
  }

  return result.output;
}
