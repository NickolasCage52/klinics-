"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { clinicMiniAppConfig } from "@/miniapp/config/clinic.miniapp.config";

export default function LegalPage() {
  const router = useRouter();
  const tg = useTelegram();

  useEffect(() => {
    tg?.backButton.show();
    const handler = () => router.push("/miniapp/profile");
    tg?.backButton.onClick(handler);
    return () => tg?.backButton.hide();
  }, [tg, router]);

  return (
    <div className="miniapp-page px-[var(--ma-page-px)] py-6">
      <h1 className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)] mb-6">
        Юридическая информация
      </h1>

      <div className="space-y-4">
        <MA_Card>
          <h2 className="font-semibold text-[var(--ma-text)] mb-2">
            Политика конфиденциальности
          </h2>
          <a
            href={clinicMiniAppConfig.privacyPolicyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ma-link)] text-[var(--ma-text-sm)] underline"
          >
            Открыть политику
          </a>
        </MA_Card>

        <MA_Card>
          <h2 className="font-semibold text-[var(--ma-text)] mb-2">
            Лицензия
          </h2>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
            {clinicMiniAppConfig.licenseNumber}
          </p>
        </MA_Card>

        <MA_Card>
          <h2 className="font-semibold text-[var(--ma-text)] mb-2">
            Реквизиты
          </h2>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] space-y-1">
            <span className="block">{clinicMiniAppConfig.legalName}</span>
            <span className="block">ИНН: {clinicMiniAppConfig.inn}</span>
            <span className="block">ОГРН: {clinicMiniAppConfig.ogrn}</span>
          </p>
        </MA_Card>

        <MA_Card>
          <h2 className="font-semibold text-[var(--ma-text)] mb-2">
            Пользовательское соглашение
          </h2>
          <a
            href={clinicMiniAppConfig.offerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ma-link)] text-[var(--ma-text-sm)] underline"
          >
            Открыть оферту
          </a>
        </MA_Card>
      </div>
    </div>
  );
}
