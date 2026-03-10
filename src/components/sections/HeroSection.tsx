"use client";

import { CheckCircle2, Star, Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { clinicConfig } from "../../../clinic.config";
import { useAppointmentModal } from "@/contexts/AppointmentModalContext";

const trustIndicators = [
  { text: "Лицензия Минздрава" },
  { text: "Без боли" },
  { text: "Гарантия 5 лет" },
  { text: `${clinicConfig.facts.find((f) => f.label.includes("врачей"))?.value ?? "15"}+ врачей` },
];

export function HeroSection() {
  const { openModal } = useAppointmentModal();

  return (
    <section
      className="relative overflow-hidden bg-background"
      data-section="hero"
    >
      {/* Декоративный blob — за фото, не создаёт горизонтальный скролл */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[80%] max-w-[500px] h-[80%] max-h-[400px] rounded-[60%_40%_30%_70%_/_50%_60%_40%_50%] bg-[var(--color-primary-light)] opacity-40 blur-[40px] -z-10 pointer-events-none"
        aria-hidden
      />

      <div className="container mx-auto px-4 pt-3 md:pt-4 lg:pt-5 pb-5 md:pb-6 lg:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-5 lg:gap-10 items-center">
          {/* Левая колонка */}
          <div className="order-2 lg:order-1 flex flex-col">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-1.5 rounded-[var(--radius-full)] border border-primary/25 bg-[var(--color-primary-light)] py-1.5 px-3.5 mb-3 w-fit">
              <Star
                className="w-3.5 h-3.5 text-primary shrink-0"
                aria-hidden
              />
              <span className="text-[12px] font-semibold text-primary uppercase tracking-wider">
                ★ {clinicConfig.yandexRating} — рейтинг на Яндекс.Картах
              </span>
            </div>

            <h1 className="text-[clamp(36px,5vw,60px)] font-extrabold leading-[1.1] tracking-[-0.025em] text-[var(--color-neutral-900)] mb-3 max-w-[600px]">
              Здоровые зубы — без боли и страха
            </h1>
            <p className="text-[17px] font-normal leading-[1.65] text-[var(--color-neutral-500)] max-w-[460px] mb-5">
              Современная стоматология в {clinicConfig.seoCity}. Первая консультация бесплатно при записи через сайт.
            </p>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-5">
              <Button
                size="lg"
                className="w-full sm:w-auto !h-[52px] !px-8 !min-h-0 shadow-[0_4px_20px_rgba(var(--color-primary-rgb),0.3)] hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(var(--color-primary-rgb),0.35)] whitespace-nowrap"
                onClick={() => openModal()}
              >
                Записаться на приём
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto !h-[52px] !px-7 !min-h-0 !border-[var(--color-neutral-300)] !text-[var(--color-neutral-700)] hover:!border-primary hover:!text-primary whitespace-nowrap"
                onClick={() => openModal("consult")}
              >
                Бесплатная консультация
              </Button>
            </div>

            {/* Micro-copy под кнопками */}
            <p className="flex items-center gap-1.5 text-[13px] text-[var(--color-neutral-400)] mb-5">
              <Shield className="w-3.5 h-3.5 shrink-0" aria-hidden />
              Перезвоним в течение 15 минут
            </p>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {trustIndicators.map(({ text }) => (
                <span
                  key={text}
                  className="flex items-center gap-2 text-[13px] text-[var(--color-neutral-500)]"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden />
                  {text}
                </span>
              ))}
            </div>
          </div>

          {/* Правая колонка — фото + floating card */}
          <div className="relative order-1 lg:order-2">
            <div className="relative aspect-video sm:aspect-video lg:aspect-[4/5] rounded-[var(--radius-xl)] overflow-hidden bg-[var(--color-primary-light)]">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-muted p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center mb-4">
                  <Shield className="w-8 h-8 text-primary" aria-hidden />
                </div>
                <span className="text-sm font-medium">Фото врача или интерьера клиники</span>
                <span className="text-xs mt-1">1200×1500px</span>
              </div>
            </div>

            {/* Floating card */}
            <div
              className="absolute bottom-6 left-4 right-4 sm:left-4 sm:right-auto sm:w-[180px] lg:left-[-20px] lg:bottom-6 lg:min-w-[180px] bg-background rounded-[var(--radius-md)] p-3.5 sm:p-4 shadow-[var(--shadow-xl)] z-10"
              aria-label="Рейтинг клиники"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i <= Math.floor(clinicConfig.yandexRating)
                          ? "fill-amber-400 text-amber-400"
                          : "fill-gray-200 text-gray-200"
                      }`}
                      aria-hidden
                    />
                  ))}
                </div>
                <span className="font-bold text-[20px] text-[var(--color-neutral-900)]">
                  {clinicConfig.yandexRating}
                </span>
                <span className="text-[var(--color-neutral-400)] text-sm">/ 5.0</span>
              </div>
              <p className="text-[12px] text-[var(--color-neutral-400)]">
                {clinicConfig.reviewsCount}+ отзывов
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
