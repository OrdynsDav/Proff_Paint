import * as v from "valibot";

export const fileSchema = v.object({
  name: v.string(),
  type: v.string(),
  size: v.pipe(v.number(), v.integer(), v.minValue(1, "Файл пустой")),
});

// принимаем только ключи, которые сами и сгенерировали
const key = v.pipe(
  v.string(),
  v.regex(/^(photos|incoming)\/\d+-[0-9a-f-]{36}\.[a-z0-9]{1,5}$/),
);

export const uploadRefSchema = v.object({
  key,
  uploadId: v.pipe(v.string(), v.nonEmpty()),
});

export const partSchema = v.object({
  ...uploadRefSchema.entries,
  partNumber: v.pipe(
    v.number(),
    v.integer(),
    v.minValue(1),
    v.maxValue(10_000),
  ),
});

export const incomingKeySchema = v.pipe(key, v.startsWith("incoming/"));

export const photoKeySchema = v.pipe(key, v.startsWith("photos/"));
