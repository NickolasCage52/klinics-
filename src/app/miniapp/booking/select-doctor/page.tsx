"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import { useBookingStore } from "@/miniapp/stores/bookingStore";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { MA_Avatar } from "@/miniapp/components/common/MA_Avatar";
import { mockApi } from "@/miniapp/api/mock";
import { COPY } from "@/miniapp/copy";
import type { Doctor } from "@/miniapp/types";
import { analytics } from "@/miniapp/utils/analytics";

export default function SelectDoctorPage() {
  const router = useRouter();
  const { branchId, serviceId, setDoctor } = useBookingStore();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!branchId || !serviceId) {
      router.replace("/miniapp/booking/select-branch");
      return;
    }
    mockApi.doctors.getByServiceAndBranch(serviceId, branchId).then((res) => {
      if (!res.error && Array.isArray(res.data)) setDoctors(res.data);
      setLoading(false);
    });
  }, [branchId, serviceId, router]);

  const handleSelect = (id: string) => {
    setDoctor(id);
    analytics.track("booking_doctor_selected", { doctorId: id });
    router.push("/miniapp/booking/select-slot");
  };

  if (loading) {
    return (
      <div className="px-[var(--ma-page-px)] py-6 space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="flex gap-4 p-4 rounded-[var(--ma-card-radius)] bg-[var(--ma-bg-secondary)] animate-pulse"
          >
            <div className="w-12 h-12 rounded-full bg-[var(--ma-bg)]" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-32 bg-[var(--ma-bg)] rounded" />
              <div className="h-3 w-24 bg-[var(--ma-bg)] rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="px-[var(--ma-page-px)] py-6 space-y-4">
      <h1 className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)]">
        {COPY.booking.steps.doctor.title}
      </h1>
      <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mb-4">
        {COPY.booking.steps.doctor.subtitle}
      </p>
      {doctors.map((d) => (
        <MA_Card
          key={d.id}
          variant="clickable"
          as="button"
          onClick={() => handleSelect(d.id)}
          className="w-full text-left"
        >
          <div className="flex items-center gap-4">
            <MA_Avatar
              src={d.photo}
              fallback={`${d.lastName} ${d.firstName}`}
              size="lg"
            />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-[var(--ma-text)]">
                {d.lastName} {d.firstName} {d.middleName ? d.middleName[0] + "." : ""}
              </p>
              <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
                {d.specialization.join(", ")}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[var(--ma-text-xs)] text-[var(--ma-hint)]">
                  {d.experience} лет опыта
                </span>
                {d.rating != null && (
                  <span className="flex items-center gap-0.5 text-[var(--ma-text-xs)]">
                    <Star size={12} className="fill-amber-400 text-amber-400" />
                    {d.rating}
                  </span>
                )}
              </div>
            </div>
          </div>
        </MA_Card>
      ))}
      {doctors.length === 0 && (
        <p className="text-[var(--ma-hint)] text-center py-8">
          Нет врачей для выбранной услуги в этом филиале
        </p>
      )}
    </div>
  );
}
