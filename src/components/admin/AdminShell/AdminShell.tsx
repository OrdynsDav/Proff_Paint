import type { ReactNode } from "react";
import AdminHeader from "../AdminHeader/AdminHeader";
import styles from "./AdminShell.module.scss";

export default function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <AdminHeader />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
