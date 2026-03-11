"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Stethoscope,
  Activity,
  Smile,
  Baby,
  Scissors,
  Phone,
  MessageCircle,
} from "lucide-react";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { useUserStore } from "@/miniapp/stores/userStore";
import { MA_Button } from "@/miniapp/components/common/MA_Button";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { MA_Avatar } from "@/miniapp/components/common/MA_Avatar";
import { mockApi } from "@/miniapp/api/mock";
import { mockBranches } from "@/miniapp/api/mock/branches.mock";
import { mockDoctors } from "@/miniapp/api/mock/doctors.mock";
import { mockServices } from "@/miniapp/api/mock/services.mock";
import { clinicMiniAppConfig } from "@/miniapp/config/clinic.miniapp.config";
import { useGreeting } from "@/miniapp/hooks/useGreeting";
import { useQuickActions } from "@/miniapp/hooks/useQuickActions";
import { COPY } from "@/miniapp/copy";
import { analytics } from "@/miniapp/utils/analytics";
import type { Appointment } from "@/miniapp/types";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  therapy: Stethoscope,
  surgery: Scissors,
  implants: Activity,
  orthodontics: Smile,
  children: Baby,
  whitening: Smile,
  default: Smile,
};

const POPULAR_SERVICE_SLUGS = [
  "lechenie-kariesa",
  "prof-gigiena",
  "brekety",
  "implantatsiya-zubov",
  "detskaya-stomatologiya",
  "otbelivanie",
];

function formatDateFriendly(dateStr: string): string {
  const d = new Date(dateStr + "T12:00:00");
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const isToday = d.toDateString() === today.toDateString();
  const isTomorrow = d.toDateString() === tomorrow.toDateString();

  if (isToday) return "Сегодня";
  if (isTomorrow) return "Завтра";

  const months = [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
  ];
  return `${d.getDate()} ${months[d.getMonth()]}`;
}

function hoursUntil(dateStr: string, timeStr: string): number | null {
  const [h, m] = timeStr.split(":").map(Number);
  const apt = new Date(dateStr);
  apt.setHours(h, m, 0, 0);
  const now = new Date();
  return (apt.getTime() - now.getTime()) / (1000 * 60 * 60);
}

export default function MiniAppHomePage() {
  const tg = useTelegram();
  const user = useUserStore((s) => s.patient);
  const [upcomingAppointment, setUpcomingAppointment] =
    useState<Appointment | null>(null);
  const [lastCompletedAppointment, setLastCompletedAppointment] =
    useState<Appointment | null>(null);
  const [nearestSlots, setNearestSlots] = useState<
    Array<{
      slot: { startTime: string; date: string };
      doctorId: string;
      branchId: string;
    }>
  >([]);
  const [hasUrgentSlots, setHasUrgentSlots] = useState(false);
  const [monthsSinceLastVisit, setMonthsSinceLastVisit] = useState(0);

  const firstName =
    tg?.user?.first_name ?? user?.firstName ?? "Гость";
  const telegramId = tg?.user?.id ?? 0;

  useEffect(() => {
    analytics.track("miniapp_open");
    mockApi.appointments.getByPatient(telegramId).then((res) => {
      if (!res.error && Array.isArray(res.data)) {
        const upcoming = res.data.find(
          (a) => a.status === "confirmed" || a.status === "pending"
        );
        const lastCompleted = [...res.data]
          .filter((a) => a.status === "completed")
          .sort(
            (a, b) =>
              new Date(b.date).getTime() - new Date(a.date).getTime()
          )[0];
        setUpcomingAppointment(upcoming ?? null);
        setLastCompletedAppointment(lastCompleted ?? null);

        if (lastCompleted) {
          const lastDate = new Date(lastCompleted.date).getTime();
          const now = Date.now();
          setMonthsSinceLastVisit(
            (now - lastDate) / (30 * 24 * 60 * 60 * 1000)
          );
        }
      }
    });

    mockApi.schedule.getNearest(undefined, undefined, 4).then((res) => {
      if (!res.error && Array.isArray(res.data)) {
        setNearestSlots(res.data);
        const today = new Date().toISOString().slice(0, 10);
        const hasToday = res.data.some((s) => s.slot.date === today);
        setHasUrgentSlots(hasToday);
      }
    });
  }, [telegramId]);

  const greeting = useGreeting(
    firstName,
    upcomingAppointment,
    lastCompletedAppointment
  );
  const quickActions = useQuickActions(
    upcomingAppointment,
    lastCompletedAppointment ?? null,
    hasUrgentSlots,
    monthsSinceLastVisit
  );

  const popularServices = mockServices.filter((s) =>
    POPULAR_SERVICE_SLUGS.includes(s.slug)
  ).slice(0, 6);

  const displayDoctors = mockDoctors.slice(0, 4);

  return (
    <div className="miniapp-page">
      <div className="px-[var(--ma-page-px)] pt-6 pb-6 space-y-[var(--ma-section-gap)]">
        {/* 1.1 Персонализированный Greeting */}
        <section>
          <h1
            className="text-[var(--ma-text-display)] font-bold text-[var(--ma-text)]"
            style={{ fontSize: "var(--ma-text-h1)" }}
          >
            {greeting.headline}
          </h1>
          <p className="text-[var(--ma-hint)] mt-1">{greeting.subline}</p>
        </section>

        {/* 1.2 Quick Actions */}
        <section className="flex flex-col gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.id}
              href={action.href}
              className={`
                w-full h-14 flex items-center justify-center gap-2 rounded-[14px] font-semibold text-base
                ${action.variant === "primary"
                  ? "bg-[var(--ma-button)] text-[var(--ma-button-text)] hover:opacity-90 active:opacity-95"
                  : "bg-[var(--ma-bg-secondary)] text-[var(--ma-text)] border border-[var(--ma-bg)] hover:bg-[var(--ma-primary-light)]"}
              `}
            >
              <span>{action.icon}</span>
              {action.label}
            </Link>
          ))}
        </section>

        {/* 1.3 Карточка ближайшей записи */}
        <section>
          {upcomingAppointment ? (
            <MA_Card className="space-y-3 border-l-4 border-l-[var(--ma-primary)]">
              <Link
                href={`/miniapp/appointments/${upcomingAppointment.id}`}
                className="block -m-[var(--ma-card-padding)] p-[var(--ma-card-padding)] rounded-t-[var(--ma-card-radius)] hover:bg-[var(--ma-bg-secondary)] transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-[var(--ma-text)]">
                      📅 {formatDateFriendly(upcomingAppointment.date)},{" "}
                      {upcomingAppointment.startTime}
                    </p>
                    {(() => {
                      const h = hoursUntil(
                        upcomingAppointment.date,
                        upcomingAppointment.startTime
                      );
                      if (h != null && h < 24 && h > 0) {
                        return (
                          <p className="text-[var(--ma-primary)] text-[var(--ma-text-sm)] font-medium mt-0.5">
                            {COPY.appointment.countdown(h)}
                          </p>
                        );
                      }
                      return null;
                    })()}
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-2">
                  <MA_Avatar
                    fallback={
                      mockDoctors.find(
                        (d) => d.id === upcomingAppointment.doctorId
                      )?.lastName ?? ""
                    }
                    size="md"
                  />
                  <div>
                    <p className="font-semibold text-[var(--ma-text)]">
                      👩‍⚕️{" "}
                      {mockDoctors.find(
                        (d) => d.id === upcomingAppointment.doctorId
                      )
                        ? `${mockDoctors.find((d) => d.id === upcomingAppointment.doctorId)!.lastName} ${mockDoctors.find((d) => d.id === upcomingAppointment.doctorId)!.firstName}`
                        : ""}
                    </p>
                    <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
                      {mockDoctors.find(
                        (d) => d.id === upcomingAppointment.doctorId
                      )?.specialization[0]}
                    </p>
                  </div>
                </div>
                <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mt-2">
                  📍{" "}
                  {mockBranches.find(
                    (b) => b.id === upcomingAppointment.branchId
                  )?.name}{" "}
                  ·{" "}
                  {mockBranches.find(
                    (b) => b.id === upcomingAppointment.branchId
                  )?.address}
                </p>
                <p className="text-[var(--ma-text-sm)] text-[var(--ma-text)] mt-1">
                  🦷{" "}
                  {mockServices.find(
                    (s) => s.id === upcomingAppointment.serviceId
                  )?.name}
                </p>
                <p className="text-[var(--ma-text-xs)] text-[var(--ma-hint)] mt-1">
                  {COPY.appointment.hint}
                </p>
              </Link>
              <div className="flex gap-2 pt-2 border-t border-[var(--ma-bg-secondary)]">
                <Link
                  href={`/miniapp/appointments/${upcomingAppointment.id}/reschedule`}
                  className="flex-1 min-h-[44px] h-11 flex items-center justify-center rounded-[14px] bg-[var(--ma-bg-secondary)] text-[var(--ma-text)] font-medium text-[var(--ma-text-sm)] hover:bg-[var(--ma-primary-light)]"
                >
                  {COPY.appointment.reschedule}
                </Link>
                <Link
                  href={`/miniapp/appointments/${upcomingAppointment.id}/cancel`}
                  className="flex-1 min-h-[44px] h-11 flex items-center justify-center rounded-[14px] bg-transparent text-[var(--ma-link)] font-medium text-[var(--ma-text-sm)] hover:bg-[var(--ma-primary-light)]"
                >
                  {COPY.appointment.cancel}
                </Link>
              </div>
              <a
                href={`https://yandex.ru/maps/?text=${encodeURIComponent(
                  mockBranches.find(
                    (b) => b.id === upcomingAppointment.branchId
                  )?.address ?? ""
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block min-h-[44px] h-11 flex items-center justify-center rounded-[14px] bg-transparent text-[var(--ma-link)] font-medium text-[var(--ma-text-sm)] hover:bg-[var(--ma-primary-light)]"
              >
                {COPY.appointment.howToGet}
              </a>
            </MA_Card>
          ) : (
            <MA_Card>
              <p className="text-[var(--ma-text)] font-medium mb-2">
                {COPY.appointment.empty.title}
              </p>
              <Link href="/miniapp/booking/select-branch">
                <MA_Button variant="secondary" fullWidth>
                  {COPY.appointment.empty.cta}
                </MA_Button>
              </Link>
            </MA_Card>
          )}
        </section>

        {/* 1.4 Популярные услуги */}
        <section>
          <h2
            className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)] mb-3"
            style={{ fontSize: "var(--ma-text-h2)" }}
          >
            {COPY.services.popular}
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-[var(--ma-page-px)] px-[var(--ma-page-px)] snap-x snap-mandatory">
            {popularServices.map((s) => {
              const Icon =
                CATEGORY_ICONS[s.category] ?? CATEGORY_ICONS.default;
              const isPopular =
                ["lechenie-kariesa", "prof-gigiena"].includes(s.slug);
              return (
                <Link
                  key={s.id}
                  href={`/miniapp/services?category=${s.category}`}
                  className="shrink-0 snap-start"
                >
                  <MA_Card
                    variant="clickable"
                    as="div"
                    className="flex flex-col min-w-[130px] h-[72px] py-2 px-3"
                  >
                    <div className="flex items-center gap-2">
                      <Icon
                        size={20}
                        className="text-[var(--ma-primary)] shrink-0"
                      />
                      <span className="text-[var(--ma-text-sm)] font-medium line-clamp-2">
                        {s.name}
                      </span>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      {s.priceFrom != null && s.priceFrom > 0 ? (
                        <span className="text-[var(--ma-primary)] text-[var(--ma-text-xs)] font-semibold">
                          {COPY.services.from(s.priceFrom)}
                        </span>
                      ) : (
                        <span className="text-[var(--ma-hint)] text-[var(--ma-text-xs)]">
                          По запросу
                        </span>
                      )}
                      {isPopular && (
                        <span className="text-[var(--ma-text-xs)] text-[var(--ma-primary)] font-medium">
                          {COPY.services.popularBadge}
                        </span>
                      )}
                    </div>
                  </MA_Card>
                </Link>
              );
            })}
          </div>
          <Link
            href="/miniapp/services"
            className="inline-block text-[var(--ma-link)] text-[var(--ma-text-sm)] font-medium mt-2"
          >
            {COPY.services.viewAll} →
          </Link>
        </section>

        {/* 1.5 Врачи на главной */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2
              className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)]"
              style={{ fontSize: "var(--ma-text-h2)" }}
            >
              {COPY.doctors.title}
            </h2>
            <Link
              href="/miniapp/doctors"
              className="text-[var(--ma-link)] text-[var(--ma-text-sm)] font-medium"
            >
              {COPY.doctors.all}
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide -mx-[var(--ma-page-px)] px-[var(--ma-page-px)] snap-x snap-mandatory">
            {displayDoctors.map((doc) => {
              const slot = nearestSlots.find((s) => s.doctorId === doc.id);
              const slotLabel = slot
                ? slot.slot.date === new Date().toISOString().slice(0, 10)
                  ? `● Сегодня ${slot.slot.startTime}`
                  : slot.slot.date ===
                    new Date(Date.now() + 86400000).toISOString().slice(0, 10)
                    ? `● Завтра ${slot.slot.startTime}`
                    : `● ${formatDateFriendly(slot.slot.date)}`
                : null;
              return (
                <Link
                  key={doc.id}
                  href={`/miniapp/doctors/${doc.slug}`}
                  className="shrink-0 snap-start"
                >
                  <MA_Card
                    variant="clickable"
                    className="min-w-[120px] w-[120px] text-center"
                  >
                    <MA_Avatar
                      fallback={`${doc.lastName} ${doc.firstName}`}
                      size="lg"
                      className="mx-auto mb-2"
                    />
                    <p className="font-semibold text-[var(--ma-text)] text-sm">
                      {doc.lastName} {doc.firstName[0]}.
                    </p>
                    <p className="text-[var(--ma-text-xs)] text-[var(--ma-hint)]">
                      {doc.specialization[0]}
                    </p>
                    {slotLabel && (
                      <p
                        className={`text-xs mt-1 font-medium ${
                          slot?.slot.date ===
                          new Date().toISOString().slice(0, 10)
                            ? "text-[var(--ma-primary)]"
                            : "text-[var(--ma-hint)]"
                        }`}
                      >
                        {slotLabel}
                      </p>
                    )}
                  </MA_Card>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 1.6 Trust блок */}
        <section>
          <div className="flex justify-around gap-2 py-4 rounded-[var(--ma-card-radius)] bg-[var(--ma-bg-secondary)]">
            <div className="text-center">
              <p className="text-[var(--ma-text)] font-bold text-base">
                🏆 {clinicMiniAppConfig.yearsInOperation} лет
              </p>
              <p className="text-[var(--ma-text-xs)] text-[var(--ma-hint)]">
                на рынке
              </p>
            </div>
            <div className="text-center">
              <p className="text-[var(--ma-text)] font-bold text-base">
                👨‍⚕️ {clinicMiniAppConfig.doctorCount} врачей
              </p>
            </div>
            <div className="text-center">
              <p className="text-[var(--ma-text)] font-bold text-base">
                ⭐ {clinicMiniAppConfig.rating}
              </p>
              <p className="text-[var(--ma-text-xs)] text-[var(--ma-hint)]">
                {clinicMiniAppConfig.reviewCount}+ отзывов
              </p>
            </div>
          </div>
          <p className="text-[var(--ma-text-xs)] text-[var(--ma-hint)] text-center mt-2">
            {COPY.trust.footer}
          </p>
        </section>

        {/* 1.7 Контакты на главной */}
        <section>
          <MA_Card className="text-center py-4">
            <p className="font-semibold text-[var(--ma-text)] mb-3">
              {COPY.profile.needHelp}
            </p>
            <div className="flex gap-3 justify-center">
              <a
                href={`tel:${clinicMiniAppConfig.phone.replace(/\D/g, "")}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] bg-[var(--ma-primary)] text-[var(--ma-button-text)] font-medium text-[var(--ma-text-sm)]"
              >
                <Phone size={18} />
                {COPY.profile.call}
              </a>
              <a
                href={`https://t.me/${clinicMiniAppConfig.botUsername.replace("@", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[14px] bg-[var(--ma-bg-secondary)] text-[var(--ma-text)] font-medium text-[var(--ma-text-sm)]"
              >
                <MessageCircle size={18} />
                {COPY.profile.write}
              </a>
            </div>
          </MA_Card>
        </section>
      </div>
    </div>
  );
}
