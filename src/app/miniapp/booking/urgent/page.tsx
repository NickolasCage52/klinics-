"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useBookingStore } from "@/miniapp/stores/bookingStore";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { MA_Avatar } from "@/miniapp/components/common/MA_Avatar";
import { mockApi } from "@/miniapp/api/mock";
import { mockDoctors } from "@/miniapp/api/mock/doctors.mock";
import { mockBranches } from "@/miniapp/api/mock/branches.mock";
import { analytics } from "@/miniapp/utils/analytics";

export default function UrgentBookingPage() {
  const setBranch = useBookingStore((s) => s.setBranch);
  const setService = useBookingStore((s) => s.setService);
  const setDoctor = useBookingStore((s) => s.setDoctor);
  const [slots, setSlots] = useState<
    Array<{ slot: { id: string; date: string; startTime: string }; doctorId: string; branchId: string }>
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analytics.track("urgent_booking_start");
    mockApi.schedule.getNearest(undefined, undefined, 6).then((res) => {
      if (!res.error && Array.isArray(res.data)) setSlots(res.data);
      setLoading(false);
    });
  }, []);

  const handleSelect = (slotId: string, date: string, time: string, doctorId: string, branchId: string, serviceId: string) => {
    setBranch(branchId);
    setService(serviceId);
    setDoctor(doctorId);
    useBookingStore.getState().setSlot(slotId, date, time);
    analytics.track("booking_slot_selected", { slotId });
  };

  if (loading) {
    return (
      <div className="px-[var(--ma-page-px)] py-6 space-y-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-24 rounded-[var(--ma-card-radius)] bg-[var(--ma-bg-secondary)] animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="px-[var(--ma-page-px)] py-6 space-y-4">
      <h1 className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)]">
        Ближайшие записи
      </h1>
      <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
        Выберите удобное время
      </p>
      {slots.map(({ slot, doctorId, branchId }) => {
        const doctor = mockDoctors.find((d) => d.id === doctorId);
        const branch = mockBranches.find((b) => b.id === branchId);
        const serviceId = doctor?.serviceIds[0];
        if (!doctor || !branch || !serviceId) return null;

        const isToday =
          slot.date === new Date().toISOString().slice(0, 10);
        const timeLabel = isToday
          ? `Сегодня ${slot.startTime}`
          : `${slot.date} ${slot.startTime}`;

        return (
          <Link
            key={slot.id}
            href="/miniapp/booking/confirm"
            onClick={() => handleSelect(slot.id, slot.date, slot.startTime, doctorId, branchId, serviceId)}
          >
            <MA_Card variant="clickable" className="flex items-center gap-4">
              <MA_Avatar
                fallback={`${doctor.lastName} ${doctor.firstName}`}
                size="md"
              />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[var(--ma-text)]">
                  {doctor.lastName} {doctor.firstName[0]}.
                </p>
                <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
                  {doctor.specialization[0]}
                </p>
                <p className="text-[var(--ma-primary)] font-medium text-sm mt-0.5">
                  {timeLabel} · {branch.name}
                </p>
              </div>
            </MA_Card>
          </Link>
        );
      })}
      {slots.length === 0 && (
        <MA_Card>
          <p className="text-[var(--ma-hint)] text-center py-6">
            Нет доступных слотов. Попробуйте выбрать услугу и врача.
          </p>
          <Link href="/miniapp/booking/select-branch">
            <span className="block text-center text-[var(--ma-primary)] font-medium mt-2">
              Записаться
            </span>
          </Link>
        </MA_Card>
      )}
    </div>
  );
}
