"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { MA_Avatar } from "@/miniapp/components/common/MA_Avatar";
import { MA_Button } from "@/miniapp/components/common/MA_Button";
import { MA_Badge } from "@/miniapp/components/common/MA_Badge";
import { mockApi } from "@/miniapp/api/mock";
import { mockDoctors } from "@/miniapp/api/mock/doctors.mock";
import { mockBranches } from "@/miniapp/api/mock/branches.mock";
import { mockServices } from "@/miniapp/api/mock/services.mock";
import { clinicMiniAppConfig } from "@/miniapp/config/clinic.miniapp.config";
import { COPY } from "@/miniapp/copy";
import type { Appointment } from "@/miniapp/types";

type Tab = "upcoming" | "past" | "cancelled";

export default function AppointmentsPage() {
  const tg = useTelegram();
  const telegramId = tg?.user?.id ?? 0;
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("upcoming");

  useEffect(() => {
    tg?.backButton.hide();
    mockApi.appointments.getByPatient(telegramId).then((res) => {
      if (!res.error && Array.isArray(res.data)) setAppointments(res.data);
      setLoading(false);
    });
  }, [telegramId, tg]);

  const upcoming = appointments.filter(
    (a) => a.status === "confirmed" || a.status === "pending"
  );
  const past = appointments.filter((a) => a.status === "completed");
  const cancelled = appointments.filter((a) => a.status === "cancelled");

  const list =
    tab === "upcoming"
      ? upcoming
      : tab === "past"
        ? past
        : cancelled;

  if (loading) {
    return (
      <div className="px-[var(--ma-page-px)] py-6 space-y-4">
        <div className="flex gap-2 mb-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-10 flex-1 rounded-[14px] bg-[var(--ma-bg-secondary)] animate-pulse"
            />
          ))}
        </div>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-32 rounded-[var(--ma-card-radius)] bg-[var(--ma-bg-secondary)] animate-pulse"
          />
        ))}
      </div>
    );
  }

  const daysUntil = (dateStr: string) => {
    const d = new Date(dateStr + "T12:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    d.setHours(0, 0, 0, 0);
    return Math.ceil((d.getTime() - today.getTime()) / 86400000);
  };

  return (
    <div className="miniapp-page px-[var(--ma-page-px)] py-6">
      <h1 className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)] mb-6">
        {COPY.appointments.title}
      </h1>

      <div className="flex gap-2 mb-6">
        {(
          [
            ["upcoming", COPY.appointments.tabs.upcoming, upcoming.length],
            ["past", COPY.appointments.tabs.past, past.length],
            ["cancelled", COPY.appointments.tabs.cancelled, cancelled.length],
          ] as const
        ).map(([key, label, count]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`
              flex-1 py-2.5 px-3 rounded-[14px] text-[var(--ma-text-sm)] font-medium
              ${tab === key ? "bg-[var(--ma-primary)] text-[var(--ma-button-text)]" : "bg-[var(--ma-bg-secondary)] text-[var(--ma-hint)]"}
            `}
          >
            {label} {count > 0 && `(${count})`}
          </button>
        ))}
      </div>

      {list.length > 0 ? (
        <div className="space-y-4">
          {list.map((apt) => {
            const doctor = mockDoctors.find((d) => d.id === apt.doctorId);
            const branch = mockBranches.find((b) => b.id === apt.branchId);
            const service = mockServices.find((s) => s.id === apt.serviceId);

            const inDays = daysUntil(apt.date);
            return (
              <MA_Card key={apt.id} className="space-y-3">
                <Link href={`/miniapp/appointments/${apt.id}`} className="block -m-[var(--ma-card-padding)] p-[var(--ma-card-padding)] rounded-t-[var(--ma-card-radius)] hover:bg-[var(--ma-bg-secondary)] transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-[var(--ma-text)] text-lg">
                        📅 {apt.date} в {apt.startTime}
                      </p>
                      <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mt-0.5">
                        {COPY.appointments.inDays(inDays)}
                      </p>
                    </div>
                    <MA_Badge status={apt.status} variant="status" />
                  </div>
                  <div className="flex items-center gap-3 mt-3">
                  <MA_Avatar
                    fallback={
                      doctor ? `${doctor.lastName} ${doctor.firstName}` : ""
                    }
                    size="md"
                  />
                  <div>
                    <p className="font-semibold text-[var(--ma-text)]">
                      {doctor?.lastName} {doctor?.firstName}
                    </p>
                    <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
                      {service?.name}
                    </p>
                    <p className="text-[var(--ma-text-xs)] text-[var(--ma-hint)]">
                      📍 {branch?.address}
                    </p>
                  </div>
                </div>
                </Link>
                {(apt.status === "confirmed" || apt.status === "pending") && (
                  <div className="flex gap-2 pt-2 border-t border-[var(--ma-bg-secondary)]">
                    <Link
                      href={`/miniapp/appointments/${apt.id}/reschedule`}
                      className="flex-1"
                    >
                      <MA_Button variant="secondary" fullWidth>
                        {COPY.appointments.reschedule}
                      </MA_Button>
                    </Link>
                    <Link
                      href={`/miniapp/appointments/${apt.id}/cancel`}
                      className="flex-1"
                    >
                      <MA_Button variant="ghost" fullWidth>
                        {COPY.appointments.cancel}
                      </MA_Button>
                    </Link>
                    <a
                      href={`https://yandex.ru/maps/?text=${encodeURIComponent(branch?.address ?? "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >
                      <MA_Button variant="ghost" fullWidth>
                        {COPY.appointments.howToGet}
                      </MA_Button>
                    </a>
                  </div>
                )}
                {apt.status === "completed" && (
                  <Link href="/miniapp/booking/select-branch" className="pt-2 border-t border-[var(--ma-bg-secondary)] block">
                    <MA_Button variant="secondary" fullWidth>
                      {COPY.appointment.repeatBooking}
                    </MA_Button>
                  </Link>
                )}
              </MA_Card>
            );
          })}
        </div>
      ) : (
        <MA_Card className="text-center py-12">
          <p className="text-4xl mb-4">🦷</p>
          <p className="font-semibold text-[var(--ma-text)] mb-2">
            {COPY.appointments.upcoming.empty.title}
          </p>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mb-4">
            {COPY.appointments.upcoming.empty.subtitle}
          </p>
          <Link href="/miniapp/booking/select-branch">
            <MA_Button fullWidth>{COPY.appointments.upcoming.empty.cta}</MA_Button>
          </Link>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mt-6">
            {COPY.appointments.upcoming.empty.orCall}
          </p>
          <a
            href={`tel:${clinicMiniAppConfig.phone.replace(/\D/g, "")}`}
            className="inline-flex items-center gap-2 text-[var(--ma-primary)] font-medium mt-2"
          >
            📞 {clinicMiniAppConfig.phone}
          </a>
        </MA_Card>
      )}
    </div>
  );
}
