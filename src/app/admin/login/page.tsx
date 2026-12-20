import type { Metadata } from "next";
import AdminLogin from "@/components/admin/AdminLogin/AdminLogin";

export const metadata: Metadata = { title: "Вход" };

export default function AdminLoginPage() {
  return <AdminLogin />;
}
