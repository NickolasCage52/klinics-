"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useBookingStore } from "@/miniapp/stores/bookingStore";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { mockApi } from "@/miniapp/api/mock";
import { mockDoctors } from "@/miniapp/api/mock/doctors.mock";
import { mockBranches } from "@/miniapp/api/mock/branches.mock";
import { mockServices } from "@/miniapp/api/mock/services.mock";
import { clinicMiniAppConfig } from "@/miniapp/config/clinic.miniapp.config";
import { COPY } from "@/miniapp/copy";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { MA_Input } from "@/miniapp/components/common/MA_Input";
import { analytics } from "@/miniapp/utils/analytics";

export default function ConfirmPage() {
  const router = useRouter();
  const tg = useTelegram();
  const { branchId, serviceId, doctorId, slotId, date, time, notes, setNotes } =
    useBookingStore();
  const [consent, setConsent] = useState(false);
  const [, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const doctor = doctorId ? mockDoctors.find((d) => d.id === doctorId) : null;
  const branch = branchId ? mockBranches.find((b) => b.id === branchId) : null;
  const service = serviceId ? mockServices.find((s) => s.id === serviceId) : null;

  const handleConfirm = useCallback(async () => {
    if (!consent || !doctorId || !serviceId || !branchId || !slotId) return;
    setLoading(true);
    setError(null);

    const res = await mockApi.appointments.create({
      doctorId,
      serviceId,
      branchId,
      slotId,
      patientNotes: notes,
    });

    if (res.error) {
      setError(res.error);
      setLoading(false);
      analytics.track("booking_error", { error: res.error });
      return;
    }

    analytics.track("booking_confirmed");
    analytics.track("booking_success");
    tg?.mainButton?.hide();
    tg?.haptic?.notification("success");
    const params = new URLSearchParams({
      doctorId: doctorId!,
      date: date!,
      time: time!,
      branchId: branchId!,
    });
    useBookingStore.getState().reset();
    router.push(`/miniapp/booking/success?${params.toString()}`);
    setLoading(false);
  }, [consent, doctorId, serviceId, branchId, slotId, date, time, notes, tg, router]);

  useEffect(() => {
    if (!tg) return;
    tg.mainButton.show(COPY.booking.steps.confirm.submit, () => {
      if (!consent) return;
      handleConfirm();
    });
    return () => tg.mainButton.hide();
  }, [tg, consent, handleConfirm]);

  if (!doctor || !branch || !service) {
    router.replace("/miniapp/booking/select-branch");
    return null;
  }

  return (
    <div className="px-[var(--ma-page-px)] py-6 space-y-6">
      <h1 className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)]">
        {COPY.booking.steps.confirm.title}
      </h1>

      <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mb-4">
        {COPY.booking.steps.confirm.hint}
      </p>
      <MA_Card className="space-y-4">
        <div>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">Услуга</p>
          <p className="font-semibold text-[var(--ma-text)]">{service.name}</p>
        </div>
        <div>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">Врач</p>
          <p className="font-semibold text-[var(--ma-text)]">
            {doctor.lastName} {doctor.firstName}
          </p>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
            {doctor.specialization.join(", ")}
          </p>
        </div>
        <div>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
            Дата и время
          </p>
          <p className="font-semibold text-[var(--ma-text)]">
            {date} в {time}
          </p>
        </div>
        <div>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">Филиал</p>
          <p className="font-semibold text-[var(--ma-text)]">{branch.address}</p>
        </div>
        {service.priceFrom != null && service.priceFrom > 0 && (
          <div>
            <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
              Стоимость
            </p>
            <p className="font-semibold text-[var(--ma-text)]">
              от {service.priceFrom.toLocaleString("ru")} ₽
            </p>
            <p className="text-[var(--ma-text-xs)] text-[var(--ma-hint)]">
              {COPY.booking.steps.confirm.priceNote}
            </p>
          </div>
        )}
      </MA_Card>

      <MA_Input
        label={COPY.booking.steps.confirm.commentLabel}
        placeholder={COPY.booking.steps.confirm.commentPlaceholder}
        value={notes ?? ""}
        onChange={(e) => setNotes(e.target.value)}
      />

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="consent-pd"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-5 w-5 rounded border-[var(--ma-bg-secondary)] text-[var(--ma-primary)] focus:ring-[var(--ma-primary)]"
        />
        <label htmlFor="consent-pd" className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
          {COPY.booking.steps.confirm.consentLabel}{" "}
          <a
            href={clinicMiniAppConfig.privacyPolicyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--ma-link)] underline"
          >
            {COPY.booking.steps.confirm.consentLink} →
          </a>
        </label>
      </div>

      {error && (
        <p className="text-[var(--color-error)] text-[var(--ma-text-sm)]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
