"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useBookingStore } from "@/miniapp/stores/bookingStore";
import { MA_SlotGrid } from "@/miniapp/components/slots/MA_SlotGrid";
import { mockApi } from "@/miniapp/api/mock";
import { mockDoctors } from "@/miniapp/api/mock/doctors.mock";
import { mockServices } from "@/miniapp/api/mock/services.mock";
import { COPY } from "@/miniapp/copy";
import type { TimeSlot, ScheduleDay } from "@/miniapp/types";
import { analytics } from "@/miniapp/utils/analytics";

const DAY_NAMES = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

function formatDay(dateStr: string): { day: number; weekDay: string } {
  const d = new Date(dateStr + "T12:00:00");
  return { day: d.getDate(), weekDay: DAY_NAMES[d.getDay()] };
}

export default function SelectSlotPage() {
  const router = useRouter();
  const { branchId, serviceId, doctorId, slotId, setSlot } = useBookingStore();
  const [scheduleDays, setScheduleDays] = useState<ScheduleDay[]>([]);
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [loading, setLoading] = useState(true);

  const fromDate = new Date();
  const toDate = new Date();
  toDate.setDate(toDate.getDate() + 30);
  const fromStr = fromDate.toISOString().slice(0, 10);
  const toStr = toDate.toISOString().slice(0, 10);

  useEffect(() => {
    if (!branchId || !serviceId || !doctorId) {
      router.replace("/miniapp/booking/select-branch");
      return;
    }
    mockApi.schedule
      .getAvailableDates({
        doctorId,
        branchId,
        serviceId,
        fromDate: fromStr,
        toDate: toStr,
      })
      .then((res) => {
        if (!res.error && Array.isArray(res.data)) {
          setScheduleDays(res.data);
          const firstWithSlots = res.data.find((d) => d.hasAvailableSlots);
          if (firstWithSlots) {
            setSelectedDate(firstWithSlots.date);
          }
        }
        setLoading(false);
      });
  }, [branchId, serviceId, doctorId, router, fromStr, toStr]);

  useEffect(() => {
    if (!selectedDate || !doctorId || !branchId || !serviceId) return;
    mockApi.schedule
      .getSlots({ doctorId, branchId, serviceId, date: selectedDate })
      .then((res) => {
        if (!res.error && Array.isArray(res.data)) setSlots(res.data);
      });
  }, [selectedDate, doctorId, branchId, serviceId]);

  const handleSlotSelect = (slot: TimeSlot) => {
    setSlot(slot.id, slot.date, slot.startTime);
    analytics.track("booking_slot_selected", { slotId: slot.id });
    router.push("/miniapp/booking/confirm");
  };

  if (loading) {
    return (
      <div className="px-[var(--ma-page-px)] py-6 space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="shrink-0 w-14 h-16 rounded-[14px] bg-[var(--ma-bg-secondary)] animate-pulse"
            />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-12 rounded-[14px] bg-[var(--ma-bg-secondary)] animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  const doctor = doctorId ? mockDoctors.find((d) => d.id === doctorId) : null;
  const service = serviceId ? mockServices.find((s) => s.id === serviceId) : null;
  const slotLabel = doctor && service
    ? COPY.booking.steps.slot.doctorLabel(
        `${doctor.lastName} ${doctor.firstName[0]}.`,
        service.name
      )
    : null;

  return (
    <div className="px-[var(--ma-page-px)] py-6 space-y-6">
      <h1 className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)]">
        {COPY.booking.steps.slot.title}
      </h1>
      {slotLabel && (
        <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
          {slotLabel}
        </p>
      )}

      <div>
        <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mb-2">
          {COPY.booking.steps.slot.dateLabel}
        </p>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-[var(--ma-page-px)] px-[var(--ma-page-px)]">
          {scheduleDays.map((sd) => {
            const { day, weekDay } = formatDay(sd.date);
            const isSelected = selectedDate === sd.date;
            return (
              <button
                key={sd.date}
                type="button"
                onClick={() => setSelectedDate(sd.date)}
                disabled={!sd.hasAvailableSlots}
                className={`
                  shrink-0 flex flex-col items-center justify-center
                  w-14 py-3 rounded-[14px] transition-all
                  ${!sd.hasAvailableSlots ? "opacity-50 cursor-not-allowed" : ""}
                  ${isSelected ? "bg-[var(--ma-primary)] text-[var(--ma-button-text)]" : "bg-[var(--ma-bg-secondary)] text-[var(--ma-text)]"}
                `}
              >
                <span className="text-xs font-medium">{weekDay}</span>
                <span className="text-base font-semibold">{day}</span>
                {sd.hasAvailableSlots && !isSelected && (
                  <span className="w-1 h-1 rounded-full bg-[var(--ma-primary)] mt-0.5" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mb-2">
          {COPY.booking.steps.slot.timeLabel}
        </p>
        {slots.length > 0 ? (
          <MA_SlotGrid
            slots={slots}
            selectedSlotId={slotId}
            onSelect={handleSlotSelect}
          />
        ) : (
          <p className="text-[var(--ma-hint)] py-6 text-center">
            {COPY.booking.steps.slot.noSlots}
          </p>
        )}
      </div>
    </div>
  );
}
