"use client";

import { Suspense, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { CheckCircle } from "lucide-react";
import { MA_Button } from "@/miniapp/components/common/MA_Button";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { mockDoctors } from "@/miniapp/api/mock/doctors.mock";
import { mockBranches } from "@/miniapp/api/mock/branches.mock";
import { COPY } from "@/miniapp/copy";

function BookingSuccessContent() {
  const tg = useTelegram();
  const searchParams = useSearchParams();
  const doctorId = searchParams?.get("doctorId");
  const date = searchParams?.get("date");
  const time = searchParams?.get("time");
  const branchId = searchParams?.get("branchId");

  useEffect(() => {
    tg?.haptic?.notification?.("success");
  }, [tg]);

  const doctor = doctorId
    ? mockDoctors.find((d) => d.id === doctorId)
    : null;
  const branch = branchId
    ? mockBranches.find((b) => b.id === branchId)
    : doctor?.branchIds[0]
      ? mockBranches.find((b) => b.id === doctor.branchIds[0])
      : null;

  const doctorName = doctor
    ? `${doctor.lastName} ${doctor.firstName}`
    : "";
  const summaryDate = date && time ? `${date} · ${time}` : "";
  const address = branch?.address ?? "";

  return (
    <div className="miniapp-page flex flex-col items-center px-[var(--ma-page-px)] py-12">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-6 animate-[bounce_0.6s_ease-in-out]"
        style={{ background: "var(--ma-primary-light)" }}
      >
        <CheckCircle
          size={40}
          className="text-[var(--ma-primary)]"
        />
      </div>
      <h1 className="text-[var(--ma-text-h1)] font-bold text-[var(--ma-text)] text-center mb-2">
        {COPY.booking.success.title}
      </h1>
      <p className="text-[var(--ma-hint)] text-center mb-2">
        {doctorName} · {summaryDate}
      </p>
      {address && (
        <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] text-center mb-8">
          {address}
        </p>
      )}
      <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] text-center mb-8">
        {COPY.booking.success.reminder}
      </p>

      <MA_Card className="w-full mb-8 text-left">
        <p className="font-semibold text-[var(--ma-text)] mb-3">
          📋 {COPY.booking.success.takeWith}
        </p>
        <ul className="space-y-2 text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
          {COPY.booking.success.items.map((item, i) => (
            <li key={i} className="flex items-center gap-2">
              <span className="text-[var(--ma-primary)]">•</span>
              {item}
            </li>
          ))}
        </ul>
      </MA_Card>

      <div className="w-full max-w-sm space-y-3">
        <Link href="/miniapp">
          <MA_Button fullWidth>{COPY.booking.success.goHome}</MA_Button>
        </Link>
        <Link href="/miniapp/appointments">
          <MA_Button variant="secondary" fullWidth>
            {COPY.booking.success.myAppointments}
          </MA_Button>
        </Link>
      </div>
    </div>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="miniapp-page flex items-center justify-center min-h-[50vh]">
          <div className="ma-skeleton-card w-16 h-16 rounded-full" />
        </div>
      }
    >
      <BookingSuccessContent />
    </Suspense>
  );
}
