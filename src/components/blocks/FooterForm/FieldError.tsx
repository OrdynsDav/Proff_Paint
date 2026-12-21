import Text from "@/components/shared/Text/Text";
import styles from "./FooterForm.module.scss";
import { getErrorId } from "./FooterForm.utils";
import type { Errors, Field } from "./FooterForm.types";

interface FieldErrorProps {
  field: Field;
  errors: Errors;
}

export default function FieldError({ field, errors }: FieldErrorProps) {
  if (!errors[field]) return null;

  return (
    <Text className={styles.error} id={getErrorId(field, errors)} role="alert">
      {errors[field]}
    </Text>
  );
}
