import { Suspense } from "react";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import { hasSession } from "@/lib/admin/session";

async function SessionAwareHeader() {
  const isAdmin = await hasSession();
  return <Header isAdmin={isAdmin} />;
}

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Suspense fallback={<Header />}>
        <SessionAwareHeader />
      </Suspense>
      <main>{children}</main>
      <Footer />
    </>
  );
}
