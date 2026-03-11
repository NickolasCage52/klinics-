"use client";

import Script from "next/script";
import { TelegramProvider } from "@/miniapp/telegram/TelegramProvider";
import { AppProvider } from "@/miniapp/stores/AppProvider";
import { BottomNav } from "@/miniapp/components/navigation/BottomNav";
import "@/miniapp/styles/miniapp.css";

export default function MiniAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Script
        src="https://telegram.org/js/telegram-web-app.js"
        strategy="beforeInteractive"
      />
      <TelegramProvider>
        <AppProvider>
          <div className="miniapp-root">
            {children}
            <BottomNav />
          </div>
        </AppProvider>
      </TelegramProvider>
    </>
  );
}
