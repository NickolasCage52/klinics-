"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { MA_Button } from "@/miniapp/components/common/MA_Button";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { mockApi } from "@/miniapp/api/mock";
import { mockDoctors } from "@/miniapp/api/mock/doctors.mock";
import { COPY } from "@/miniapp/copy";

export function CancelClient() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const tg = useTelegram();
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [appointment, setAppointment] = useState<{
    date: string;
    startTime: string;
    doctorId: string;
  } | null>(null);

  useEffect(() => {
    if (!id) return;
    mockApi.appointments.getById(id).then((res) => {
      if (!res.error && res.data)
        setAppointment({
          date: res.data.date,
          startTime: res.data.startTime,
          doctorId: res.data.doctorId,
        });
    });
  }, [id]);

  useEffect(() => {
    tg?.backButton.show();
    const handler = () => router.push("/miniapp/appointments");
    tg?.backButton.onClick(handler);
    return () => tg?.backButton.hide();
  }, [tg, router]);

  const handleCancel = async () => {
    setLoading(true);
    const res = await mockApi.appointments.cancel(id, { reason: reason || undefined });
    setLoading(false);
    if (!res.error) {
      setDone(true);
      tg?.haptic?.notification("success");
    }
  };

  if (done) {
    return (
      <div className="miniapp-page px-[var(--ma-page-px)] py-12">
        <MA_Card className="text-center py-8">
          <p className="font-semibold text-[var(--ma-text)] mb-2">
            {COPY.cancelFlow.after.title}
          </p>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mb-4">
            {COPY.cancelFlow.after.subtitle}
          </p>
          <div className="flex flex-col gap-3">
            <MA_Button
              fullWidth
              onClick={() => router.push("/miniapp/booking/select-branch")}
            >
              {COPY.cancelFlow.after.cta}
            </MA_Button>
            <Link href="/miniapp">
              <MA_Button variant="secondary" fullWidth>
                {COPY.cancelFlow.after.home}
              </MA_Button>
            </Link>
          </div>
        </MA_Card>
      </div>
    );
  }

  const doctor = appointment?.doctorId
    ? mockDoctors.find((d) => d.id === appointment.doctorId)
    : null;
  const doctorName = doctor
    ? `${doctor.lastName} ${doctor.firstName[0]}.`
    : "";
  const subtitle = appointment
    ? COPY.cancelFlow.subtitle(
        appointment.date,
        appointment.startTime,
        doctorName
      )
    : "";
  const hoursUntil =
    appointment
      ? (new Date(`${appointment.date}T${appointment.startTime}`).getTime() -
        Date.now()) /
        (1000 * 60 * 60)
      : 999;
  const showWarning = hoursUntil < 24 && hoursUntil > 0;

  return (
    <div className="miniapp-page px-[var(--ma-page-px)] py-6">
      <h1 className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)] mb-2">
        {COPY.cancelFlow.title}
      </h1>
      <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mb-6">
        {subtitle}
      </p>

      <div className="space-y-2 mb-6">
        <p className="text-[var(--ma-text-xs)] text-[var(--ma-hint)] mb-2">
          {COPY.cancelFlow.reasonLabel}
        </p>
        {COPY.cancelFlow.reasons.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setReason(r)}
            className={`
              w-full py-3 px-4 rounded-[14px] text-left text-[var(--ma-text-sm)]
              ${reason === r ? "bg-[var(--ma-primary-light)] text-[var(--ma-primary)] font-medium" : "bg-[var(--ma-bg-secondary)] text-[var(--ma-text)]"}
            `}
          >
            {r}
          </button>
        ))}
      </div>

      {showWarning && (
        <p className="text-[var(--ma-text-sm)] text-amber-600 mb-6">
          {COPY.cancelFlow.warning}
        </p>
      )}

      <div className="flex gap-3 mb-4">
        <MA_Button
          variant="danger"
          fullWidth
          loading={loading}
          onClick={handleCancel}
        >
          {COPY.cancelFlow.confirm}
        </MA_Button>
        <MA_Button
          variant="secondary"
          fullWidth
          onClick={() => router.push("/miniapp/appointments")}
        >
          {COPY.cancelFlow.keep}
        </MA_Button>
      </div>
    </div>
  );
}
