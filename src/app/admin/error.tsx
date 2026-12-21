"use client";

import AdminError from "@/components/admin/AdminError/AdminError";

export default function AdminErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <AdminError digest={error.digest} onRetry={reset} />;
}
