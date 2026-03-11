"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { useUserStore } from "@/miniapp/stores/userStore";
import { MA_Avatar } from "@/miniapp/components/common/MA_Avatar";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { clinicMiniAppConfig } from "@/miniapp/config/clinic.miniapp.config";
import {
  CalendarCheck,
  Heart,
  FileText,
  MessageCircle,
  HelpCircle,
  Info,
} from "lucide-react";

export default function ProfilePage() {
  const tg = useTelegram();
  const patient = useUserStore((s) => s.patient);
  const consentGiven = useUserStore((s) => s.consentGiven);

  const firstName = tg?.user?.first_name ?? patient?.firstName ?? "Гость";
  const lastName = tg?.user?.last_name ?? patient?.lastName ?? "";
  const fullName = [firstName, lastName].filter(Boolean).join(" ");

  useEffect(() => {
    tg?.backButton.hide();
  }, [tg]);

  return (
    <div className="miniapp-page px-[var(--ma-page-px)] py-6">
      <div className="flex items-center gap-4 mb-8">
        <MA_Avatar
          fallback={fullName}
          size="xl"
        />
        <div>
          <h1 className="text-[var(--ma-text-h2)] font-bold text-[var(--ma-text)]">
            {fullName}
          </h1>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
            {patient?.phone ?? "Телефон не указан"}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <Link href="/miniapp/appointments">
          <MA_Card variant="clickable" className="flex items-center gap-4">
            <CalendarCheck size={24} className="text-[var(--ma-primary)]" />
            <span className="font-medium text-[var(--ma-text)]">
              Мои записи
            </span>
          </MA_Card>
        </Link>

        <MA_Card className="flex items-center gap-4 opacity-75">
          <Heart size={24} className="text-[var(--ma-hint)]" />
          <span className="font-medium text-[var(--ma-text)]">
            Избранные врачи
          </span>
          <span className="text-[var(--ma-text-xs)] text-[var(--ma-hint)] ml-auto">
            Скоро
          </span>
        </MA_Card>

        <MA_Card className="flex items-center gap-4">
          <FileText size={24} className="text-[var(--ma-primary)]" />
          <div>
            <span className="font-medium text-[var(--ma-text)] block">
              Согласия и документы
            </span>
            <span className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
              {consentGiven ? "Согласие на ПД получено" : "Согласие не получено"}
            </span>
          </div>
        </MA_Card>

        <Link href="/miniapp/faq">
          <MA_Card variant="clickable" className="flex items-center gap-4">
            <HelpCircle size={24} className="text-[var(--ma-primary)]" />
            <span className="font-medium text-[var(--ma-text)]">FAQ</span>
          </MA_Card>
        </Link>

        <a href={`tel:${clinicMiniAppConfig.phone.replace(/\D/g, "")}`}>
          <MA_Card variant="clickable" className="flex items-center gap-4">
            <MessageCircle size={24} className="text-[var(--ma-primary)]" />
            <span className="font-medium text-[var(--ma-text)]">Контакты</span>
          </MA_Card>
        </a>

        <Link href="/miniapp/legal">
          <MA_Card variant="clickable" className="flex items-center gap-4">
            <Info size={24} className="text-[var(--ma-primary)]" />
            <span className="font-medium text-[var(--ma-text)]">
              Юридическая информация
            </span>
          </MA_Card>
        </Link>
      </div>

      <p className="text-[var(--ma-text-xs)] text-[var(--ma-hint)] text-center mt-8">
        Имеются противопоказания. Необходима консультация специалиста.
      </p>
    </div>
  );
}
