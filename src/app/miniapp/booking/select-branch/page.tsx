"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Clock } from "lucide-react";
import { useBookingStore } from "@/miniapp/stores/bookingStore";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { mockApi } from "@/miniapp/api/mock";
import { COPY } from "@/miniapp/copy";
import type { Branch } from "@/miniapp/types";
import { analytics } from "@/miniapp/utils/analytics";

function getTodayHours(branch: Branch): string {
  const day = new Date().getDay() as 0 | 1 | 2 | 3 | 4 | 5 | 6;
  const wh = branch.workingHours.find((w) => w.dayOfWeek === day);
  if (!wh || wh.isClosed) return "Закрыто";
  return `${wh.open} — ${wh.close}`;
}

export default function SelectBranchPage() {
  const router = useRouter();
  const setBranch = useBookingStore((s) => s.setBranch);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analytics.track("booking_start");
    mockApi.branches.getAll().then((res) => {
      if (!res.error && Array.isArray(res.data)) setBranches(res.data);
      setLoading(false);
    });
  }, []);

  const handleSelect = (id: string) => {
    setBranch(id);
    analytics.track("booking_branch_selected", { branchId: id });
    router.push("/miniapp/booking/select-service");
  };

  if (loading) {
    return (
      <div className="px-[var(--ma-page-px)] py-6 space-y-4">
        {[1, 2].map((i) => (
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
        {COPY.booking.steps.branch.title}
      </h1>
      <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mb-4">
        {COPY.booking.steps.branch.subtitle}
      </p>
      {branches.map((b) => (
        <MA_Card
          key={b.id}
          variant="clickable"
          as="button"
          onClick={() => handleSelect(b.id)}
          className="w-full text-left space-y-2"
        >
          <div className="flex items-start gap-3">
            <MapPin size={20} className="text-[var(--ma-primary)] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[var(--ma-text)]">{b.name}</p>
              <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
                {b.address}
              </p>
              {b.metro && (
                <p className="text-[var(--ma-text-xs)] text-[var(--ma-primary)] mt-1">
                  {b.metro}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
            <Clock size={14} />
            Сегодня: {getTodayHours(b)}
          </div>
        </MA_Card>
      ))}
    </div>
  );
}
