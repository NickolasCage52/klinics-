"use client";

import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingCta } from "./FloatingCta";

export function LayoutSwitcher({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const isMiniapp = pathname.startsWith("/miniapp");

  if (isMiniapp) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingCta />
    </>
  );
}
