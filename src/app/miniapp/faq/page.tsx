"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import * as Accordion from "@radix-ui/react-accordion";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { MA_Card } from "@/miniapp/components/common/MA_Card";

const faqItems = [
  {
    q: "Как отменить запись?",
    a: "Перейдите в раздел «Мои записи», выберите нужную запись и нажмите «Отменить». Вы также можете позвонить нам.",
  },
  {
    q: "Можно ли перенести запись?",
    a: "Да. В разделе «Мои записи» нажмите «Перенести» и выберите новое удобное время.",
  },
  {
    q: "Нужна ли подготовка к приёму?",
    a: "Для большинства процедур подготовка не требуется. При необходимости врач сообщит об этом при записи.",
  },
  {
    q: "Какова стоимость приёма?",
    a: "Окончательная стоимость определяется после осмотра. Цены «от» указаны на карточках услуг.",
  },
];

export default function FAQPage() {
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
        Частые вопросы
      </h1>
      <Accordion.Root type="single" collapsible className="space-y-2">
        {faqItems.map((item, i) => (
          <Accordion.Item key={i} value={`item-${i}`} className="border-none">
            <MA_Card className="p-0 overflow-hidden">
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between px-[var(--ma-card-padding)] py-4 text-left font-medium text-[var(--ma-text)] hover:bg-[var(--ma-bg-secondary)] transition-colors [&[data-state=open]>svg]:rotate-180">
                  {item.q}
                  <svg
                    className="h-4 w-4 shrink-0 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="px-[var(--ma-card-padding)] pb-4 text-[var(--ma-hint)] text-[var(--ma-text-sm)] overflow-hidden">
                {item.a}
              </Accordion.Content>
            </MA_Card>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}
