"use client";

import { useId } from "react";
import Field from "@/components/shared/Field/Field";
import controls from "@/components/shared/Field/FormControl.module.scss";
import Text from "@/components/shared/Text/Text";
import { cn } from "@/helpers/cn";
import { galleryCategories } from "@/data/site";
import type { GalleryMediaMetadata } from "@/lib/media/types";
import styles from "./GalleryMetadataFields.module.scss";

type Props = {
  metadata: GalleryMediaMetadata;
  disabled: boolean;
  onChange: (field: keyof GalleryMediaMetadata, value: string) => void;
};

export default function GalleryMetadataFields({
  metadata,
  disabled,
  onChange,
}: Props) {
  const id = useId();
  const descriptionId = `${id}-description`;
  const descriptionErrorId = `${id}-description-error`;
  const categoryId = `${id}-category`;
  const categoryErrorId = `${id}-category-error`;
  const descriptionError = metadata.description.trim()
    ? ""
    : "Укажите описание проекта.";
  const categoryError = metadata.category ? "" : "Выберите категорию проекта.";

  return (
    <div className={styles.fields}>
      <Field
        label="Заголовок проекта"
        value={metadata.title}
        maxLength={200}
        required
        disabled={disabled}
        error={!metadata.title.trim() ? "Укажите заголовок проекта." : ""}
        onChange={(event) => onChange("title", event.currentTarget.value)}
      />

      <div className={styles.field}>
        <Text
          as="label"
          htmlFor={descriptionId}
          size="sm"
          weight="medium"
          className={styles.label}
        >
          Описание проекта
        </Text>
        <textarea
          id={descriptionId}
          className={cn(controls.control, controls.textarea)}
          value={metadata.description}
          maxLength={256}
          required
          disabled={disabled}
          aria-invalid={Boolean(descriptionError)}
          aria-describedby={descriptionError ? descriptionErrorId : undefined}
          onChange={(event) =>
            onChange("description", event.currentTarget.value)
          }
        />
        {descriptionError && (
          <Text
            id={descriptionErrorId}
            size="xs"
            className={styles.error}
            role="alert"
          >
            {descriptionError}
          </Text>
        )}
      </div>

      <div className={styles.field}>
        <Text
          as="label"
          htmlFor={categoryId}
          size="sm"
          weight="medium"
          className={styles.label}
        >
          Категория проекта
        </Text>
        <select
          id={categoryId}
          className={cn(controls.control, controls.select)}
          value={metadata.category}
          required
          disabled={disabled}
          aria-invalid={Boolean(categoryError)}
          aria-describedby={categoryError ? categoryErrorId : undefined}
          onChange={(event) => onChange("category", event.currentTarget.value)}
        >
          <option value="">Выберите категорию</option>
          {galleryCategories
            .filter(({ id: categoryId }) => categoryId !== "all")
            .map(({ id: categoryId, label }) => (
              <option key={categoryId} value={categoryId}>
                {label}
              </option>
            ))}
        </select>
        {categoryError && (
          <Text
            id={categoryErrorId}
            size="xs"
            className={styles.error}
            role="alert"
          >
            {categoryError}
          </Text>
        )}
      </div>
    </div>
  );
}
