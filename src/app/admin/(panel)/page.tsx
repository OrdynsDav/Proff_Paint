import type { Metadata } from "next";
import Section from "@/components/shared/Section/Section";
import Text from "@/components/shared/Text/Text";
import { Suspense } from "react";
import AdminMedia from "@/components/admin/AdminMedia/AdminMedia";

export const metadata: Metadata = { title: "Админ панель" };

export default function AdminPage() {
  return (
    <Section spacing="md" label="Админ-панель" title="Добро пожаловать">
      <Suspense fallback={<Text variant="muted">Загружаем медиа…</Text>}>
        <AdminMedia />
      </Suspense>
    </Section>
  );
}
