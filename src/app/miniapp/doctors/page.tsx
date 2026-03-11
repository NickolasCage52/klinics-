"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { MA_Avatar } from "@/miniapp/components/common/MA_Avatar";
import { mockApi } from "@/miniapp/api/mock";
import type { Doctor } from "@/miniapp/types";
import { Star } from "lucide-react";

export default function DoctorsListPage() {
  const tg = useTelegram();
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    tg?.backButton.hide();
    mockApi.doctors.getAll().then((res) => {
      if (!res.error && Array.isArray(res.data)) setDoctors(res.data);
      setLoading(false);
    });
  }, [tg]);

  if (loading) {
    return (
      <div className="px-[var(--ma-page-px)] py-6 space-y-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="flex gap-4 p-4 rounded-[var(--ma-card-radius)] bg-[var(--ma-bg-secondary)] animate-pulse"
          >
            <div className="w-14 h-14 rounded-full bg-[var(--ma-bg)]" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-40 bg-[var(--ma-bg)] rounded" />
              <div className="h-3 w-28 bg-[var(--ma-bg)] rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="miniapp-page px-[var(--ma-page-px)] py-6">
      <h1 className="text-[var(--ma-text-h2)] font-semibold text-[var(--ma-text)] mb-6">
        Врачи
      </h1>
      <div className="space-y-4">
        {doctors.map((d) => (
          <Link key={d.id} href={`/miniapp/doctors/${d.slug}`}>
            <MA_Card variant="clickable" className="flex items-center gap-4">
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
                    {d.experience} лет
                  </span>
                  {d.rating != null && (
                    <span className="flex items-center gap-0.5 text-[var(--ma-text-xs)]">
                      <Star size={12} className="fill-amber-400 text-amber-400" />
                      {d.rating}
                    </span>
                  )}
                </div>
              </div>
            </MA_Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
