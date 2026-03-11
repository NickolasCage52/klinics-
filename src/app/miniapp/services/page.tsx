"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { useBookingStore } from "@/miniapp/stores/bookingStore";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { mockApi } from "@/miniapp/api/mock";
import type { Service } from "@/miniapp/types";

export default function ServicesPage() {
  return (
    <Suspense fallback={<ServicesSkeleton />}>
      <ServicesContent />
    </Suspense>
  );
}

function ServicesContent() {
  const searchParams = useSearchParams();
  const category = searchParams?.get("category") ?? "all";
  const tg = useTelegram();
  const branchId = useBookingStore((s) => s.branchId);
  const setBranch = useBookingStore((s) => s.setBranch);
  const setService = useBookingStore((s) => s.setService);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    tg?.backButton.hide();
    const load = branchId
      ? mockApi.services.getByBranch(branchId)
      : mockApi.services.getAll();
    load.then((res) => {
      if (!res.error && Array.isArray(res.data)) setServices(res.data);
      setLoading(false);
    });
  }, [branchId, tg]);

  const filtered =
    category === "all"
      ? services
      : services.filter((s) => s.category === category);

  const handleSelect = (s: Service) => {
    setService(s.id);
    if (branchId) {
      const firstBranch = s.branchIds[0];
      if (firstBranch) setBranch(firstBranch);
    }
  };

  if (loading) return <ServicesSkeleton />;

  return (
    <div className="miniapp-page px-[var(--ma-page-px)] py-6">
      <h1 className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)] mb-6">
        Услуги
      </h1>
      <div className="space-y-3">
        {filtered.map((s) => (
          <Link
            key={s.id}
            href={branchId ? "/miniapp/booking/select-doctor" : "/miniapp/booking/select-branch"}
            onClick={() => handleSelect(s)}
          >
            <MA_Card variant="clickable" className="flex justify-between items-center">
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
          </Link>
        ))}
        {filtered.length === 0 && (
          <p className="text-[var(--ma-hint)] text-center py-12">
            Нет услуг в этой категории
          </p>
        )}
      </div>
    </div>
  );
}

function ServicesSkeleton() {
  return (
    <div className="px-[var(--ma-page-px)] py-6 space-y-4">
      <div className="h-8 w-32 bg-[var(--ma-bg-secondary)] animate-pulse rounded" />
      {[1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div
          key={i}
          className="h-20 rounded-[var(--ma-card-radius)] bg-[var(--ma-bg-secondary)] animate-pulse"
        />
      ))}
    </div>
  );
}
