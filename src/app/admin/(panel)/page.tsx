import type { Metadata } from "next";
import Section from "@/components/shared/Section/Section";
import Text from "@/components/shared/Text/Text";

export const metadata: Metadata = { title: "Админ панель" };

export default function AdminPage() {
  return (
    <Section spacing="md" label="Админ-панель" title="Добро пожаловать">
      <Text variant="muted">
        Вы вошли. Здесь появятся разделы управления сайтом.
      </Text>
    </Section>
  );
}
