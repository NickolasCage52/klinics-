"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { MA_Button } from "@/miniapp/components/common/MA_Button";

export function RescheduleClient() {
  const router = useRouter();
  const tg = useTelegram();

  useEffect(() => {
    tg?.backButton.show();
    const handler = () => router.push("/miniapp/appointments");
    tg?.backButton.onClick(handler);
    return () => tg?.backButton.hide();
  }, [tg, router]);

  return (
    <div className="miniapp-page px-[var(--ma-page-px)] py-6">
      <h1 className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)] mb-6">
        Перенос записи
      </h1>
      <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mb-6">
        Выберите новое удобное время для приёма.
      </p>
      <Link href="/miniapp/booking/select-branch">
        <MA_Button fullWidth>
          Выбрать новое время
        </MA_Button>
      </Link>
    </div>
  );
}
