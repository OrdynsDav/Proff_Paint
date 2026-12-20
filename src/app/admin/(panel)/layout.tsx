import { Suspense, type ReactNode } from "react";
import AdminShell from "@/components/admin/AdminShell/AdminShell";
import { requireAdmin } from "@/lib/admin/session";

async function AuthenticatedPanel({ children }: { children: ReactNode }) {
  await requireAdmin();
  return <AdminShell>{children}</AdminShell>;
}

export default function AdminPanelLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <AuthenticatedPanel>{children}</AuthenticatedPanel>
    </Suspense>
  );
}
