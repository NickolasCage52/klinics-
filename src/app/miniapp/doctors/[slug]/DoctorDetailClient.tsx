"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { useBookingStore } from "@/miniapp/stores/bookingStore";
import { MA_Avatar } from "@/miniapp/components/common/MA_Avatar";
import { MA_Button } from "@/miniapp/components/common/MA_Button";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { mockApi } from "@/miniapp/api/mock";
import { mockServices } from "@/miniapp/api/mock/services.mock";
import { mockBranches } from "@/miniapp/api/mock/branches.mock";
import type { Doctor } from "@/miniapp/types";
import { Star, GraduationCap } from "lucide-react";
import { analytics } from "@/miniapp/utils/analytics";

export function DoctorDetailClient() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;
  const tg = useTelegram();
  const setBranch = useBookingStore((s) => s.setBranch);
  const setService = useBookingStore((s) => s.setService);
  const setDoctor = useBookingStore((s) => s.setDoctor);
  const [doctor, setDoctorData] = useState<Doctor | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    tg?.backButton.show();
    const handler = () => router.push("/miniapp/doctors");
    tg?.backButton.onClick(handler);

    mockApi.doctors.getBySlug(slug).then((res) => {
      if (!res.error && res.data) {
        setDoctorData(res.data);
        analytics.track("doctor_viewed", { doctorId: res.data.id });
      }
      setLoading(false);
    });

    return () => tg?.backButton.hide();
  }, [slug, tg, router]);

  const handleBook = () => {
    if (!doctor) return;
    const branchId = doctor.branchIds[0];
    const serviceId = doctor.serviceIds[0];
    if (branchId && serviceId) {
      setBranch(branchId);
      setService(serviceId);
      setDoctor(doctor.id);
      router.push("/miniapp/booking/select-slot");
    }
  };

  if (loading) {
    return (
      <div className="miniapp-page px-[var(--ma-page-px)] py-6">
        <div className="h-48 rounded-[var(--ma-card-radius)] bg-[var(--ma-bg-secondary)] animate-pulse mb-6" />
        <div className="h-8 w-48 bg-[var(--ma-bg-secondary)] animate-pulse rounded mb-4" />
        <div className="h-4 w-full bg-[var(--ma-bg-secondary)] animate-pulse rounded" />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="miniapp-page px-[var(--ma-page-px)] py-12 text-center">
        <p className="text-[var(--ma-hint)]">Врач не найден</p>
        <Link href="/miniapp/doctors" className="text-[var(--ma-primary)] font-medium mt-2 block">
          К списку врачей
        </Link>
      </div>
    );
  }

  const doctorServices = mockServices.filter((s) =>
    doctor.serviceIds.includes(s.id)
  );
  const doctorBranches = mockBranches.filter((b) =>
    doctor.branchIds.includes(b.id)
  );

  return (
    <div className="miniapp-page pb-24">
      <div className="h-48 bg-[var(--ma-primary-light)] flex items-center justify-center">
        <MA_Avatar
          src={doctor.photo}
          fallback={`${doctor.lastName} ${doctor.firstName}`}
          size="xl"
        />
      </div>
      <div className="px-[var(--ma-page-px)] py-6 -mt-4 space-y-6">
        <div>
          <h1 className="text-[var(--ma-text-h1)] font-bold text-[var(--ma-text)]">
            {doctor.lastName} {doctor.firstName}{" "}
            {doctor.middleName ? doctor.middleName : ""}
          </h1>
          <p className="text-[var(--ma-primary)] font-medium mt-1">
            {doctor.specialization.join(", ")}
          </p>
          <div className="flex items-center gap-3 mt-2 text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
            <span>{doctor.experience} лет опыта</span>
            {doctor.rating != null && (
              <span className="flex items-center gap-1">
                <Star size={14} className="fill-amber-400 text-amber-400" />
                {doctor.rating}
                {doctor.reviewCount != null && (
                  <> ({doctor.reviewCount})</>
                )}
              </span>
            )}
          </div>
        </div>

        {doctor.bio && (
          <MA_Card>
            <h2 className="font-semibold text-[var(--ma-text)] mb-2">
              О враче
            </h2>
            <p className="text-[var(--ma-text-body)] text-[var(--ma-hint)]">
              {doctor.bio}
            </p>
          </MA_Card>
        )}

        {doctor.education && doctor.education.length > 0 && (
          <MA_Card>
            <h2 className="font-semibold text-[var(--ma-text)] mb-2 flex items-center gap-2">
              <GraduationCap size={18} />
              Образование
            </h2>
            <ul className="space-y-1 text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
              {doctor.education.map((e, i) => (
                <li key={i}>
                  {e.institution}, {e.year}
                </li>
              ))}
            </ul>
          </MA_Card>
        )}

        {doctorServices.length > 0 && (
          <MA_Card>
            <h2 className="font-semibold text-[var(--ma-text)] mb-3">
              Услуги
            </h2>
            <div className="space-y-2">
              {doctorServices.map((s) => (
                <p
                  key={s.id}
                  className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]"
                >
                  {s.name}
                  {s.priceFrom != null && s.priceFrom > 0 && (
                    <> — от {s.priceFrom.toLocaleString("ru")} ₽</>
                  )}
                </p>
              ))}
            </div>
          </MA_Card>
        )}

        {doctorBranches.length > 0 && (
          <MA_Card>
            <h2 className="font-semibold text-[var(--ma-text)] mb-2">
              Филиалы
            </h2>
            {doctorBranches.map((b) => (
              <p
                key={b.id}
                className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]"
              >
                {b.name} — {b.address}
              </p>
            ))}
          </MA_Card>
        )}

        <div className="fixed bottom-0 left-0 right-0 px-[var(--ma-page-px)] py-4 bg-[var(--ma-bg)] z-40"
          style={{ paddingBottom: "calc(var(--ma-safe-bottom) + var(--ma-nav-height) + 16px)" }}
        >
          <MA_Button fullWidth onClick={handleBook}>
            Записаться к этому врачу
          </MA_Button>
        </div>
      </div>
    </div>
  );
}
