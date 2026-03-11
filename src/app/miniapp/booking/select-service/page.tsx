"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useBookingStore } from "@/miniapp/stores/bookingStore";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { MA_Input } from "@/miniapp/components/common/MA_Input";
import { mockApi } from "@/miniapp/api/mock";
import { COPY } from "@/miniapp/copy";
import type { Service } from "@/miniapp/types";
import { analytics } from "@/miniapp/utils/analytics";

export default function SelectServicePage() {
  const router = useRouter();
  const branchId = useBookingStore((s) => s.branchId);
  const setService = useBookingStore((s) => s.setService);
  const [services, setServices] = useState<Service[]>([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!branchId) {
      router.replace("/miniapp/booking/select-branch");
      return;
    }
    mockApi.services.getByBranch(branchId).then((res) => {
      if (!res.error && Array.isArray(res.data)) setServices(res.data);
      setLoading(false);
    });
  }, [branchId, router]);

  const filtered = services.filter(
    (s) =>
      !filter ||
      s.name.toLowerCase().includes(filter.toLowerCase())
  );

  const handleSelect = (id: string) => {
    setService(id);
    analytics.track("booking_service_selected", { serviceId: id });
    router.push("/miniapp/booking/select-doctor");
  };

  if (loading) {
    return (
      <div className="px-[var(--ma-page-px)] py-6 space-y-4">
        <div className="h-12 rounded-[14px] bg-[var(--ma-bg-secondary)] animate-pulse" />
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="h-20 rounded-[var(--ma-card-radius)] bg-[var(--ma-bg-secondary)] animate-pulse"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="px-[var(--ma-page-px)] py-6 space-y-4">
      <h1 className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)]">
        {COPY.booking.steps.service.title}
      </h1>
      <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mb-2">
        {COPY.booking.steps.service.subtitle}
      </p>
      <MA_Input
        placeholder="Название процедуры"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
      <div className="space-y-3">
        {filtered.map((s) => (
          <MA_Card
            key={s.id}
            variant="clickable"
            as="button"
            onClick={() => handleSelect(s.id)}
            className="w-full text-left flex items-center justify-between"
          >
            <div>
              <p className="font-semibold text-[var(--ma-text)]">{s.name}</p>
              <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
                {s.duration} мин
                {s.priceFrom != null && s.priceFrom > 0 && (
                  <> · от {s.priceFrom.toLocaleString("ru")} ₽</>
                )}
              </p>
            </div>
          </MA_Card>
        ))}
        {filtered.length === 0 && (
          <p className="text-[var(--ma-hint)] text-center py-8">
            Ничего не найдено
          </p>
        )}
      </div>
    </div>
  );
}
