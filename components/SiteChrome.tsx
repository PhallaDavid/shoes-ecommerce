"use client";

import type { ComponentProps, ReactNode } from "react";
import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import ScrollToTop from "@/components/scroll-to-top";

type HeaderMessages = ComponentProps<typeof Header>["messages"];

export default function SiteChrome({
  locale,
  headerMessages,
  children,
}: {
  locale: string;
  headerMessages: HeaderMessages;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "/";

  const hideChrome =
    pathname === "/login" ||
    pathname.startsWith("/login/") ||
    pathname === `/${locale}/login` ||
    pathname.startsWith(`/${locale}/login/`);

  return (
    <>
      {!hideChrome && <Header locale={locale} messages={headerMessages} />}
      <div className={hideChrome ? undefined : "flex-1 pb-24 md:pb-0"}>
        {children}
      </div>
      {!hideChrome && <BottomNav />}
      {!hideChrome && <Footer />}
      {!hideChrome && <ScrollToTop />}
    </>
  );
}
