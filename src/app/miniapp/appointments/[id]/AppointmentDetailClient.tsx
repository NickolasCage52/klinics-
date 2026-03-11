"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useTelegram } from "@/miniapp/telegram/TelegramProvider";
import { MA_Card } from "@/miniapp/components/common/MA_Card";
import { MA_Button } from "@/miniapp/components/common/MA_Button";
import { MA_Avatar } from "@/miniapp/components/common/MA_Avatar";
import { MA_Badge } from "@/miniapp/components/common/MA_Badge";
import { mockApi } from "@/miniapp/api/mock";
import { mockDoctors } from "@/miniapp/api/mock/doctors.mock";
import { mockBranches } from "@/miniapp/api/mock/branches.mock";
import { mockServices } from "@/miniapp/api/mock/services.mock";
import { clinicMiniAppConfig } from "@/miniapp/config/clinic.miniapp.config";
import type { Appointment } from "@/miniapp/types";
import { MapPin, Phone } from "lucide-react";

export function AppointmentDetailClient() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  const tg = useTelegram();
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    tg?.backButton.show();
    const handler = () => router.push("/miniapp/appointments");
    tg?.backButton.onClick(handler);

    mockApi.appointments.getById(id).then((res) => {
      if (!res.error && res.data) setAppointment(res.data);
      setLoading(false);
    });

    return () => tg?.backButton.hide();
  }, [id, tg, router]);

  if (loading) {
    return (
      <div className="miniapp-page px-[var(--ma-page-px)] py-6 space-y-4">
        <div className="h-32 ma-skeleton-card rounded-[var(--ma-card-radius)]" />
        <div className="space-y-2">
          <div className="ma-skeleton-line ma-skeleton-wide h-4" />
          <div className="ma-skeleton-line ma-skeleton-narrow h-3" />
        </div>
      </div>
    );
  }

  if (!appointment) {
    return (
      <div className="miniapp-page px-[var(--ma-page-px)] py-12 text-center">
        <p className="text-[var(--ma-hint)] mb-4">Запись не найдена</p>
        <Link href="/miniapp/appointments">
          <MA_Button>К моим записям</MA_Button>
        </Link>
      </div>
    );
  }

  const doctor = mockDoctors.find((d) => d.id === appointment.doctorId);
  const branch = mockBranches.find((b) => b.id === appointment.branchId);
  const service = mockServices.find((s) => s.id === appointment.serviceId);
  const isUpcoming =
    appointment.status === "confirmed" || appointment.status === "pending";

  const mapUrl = branch?.location
    ? `https://yandex.ru/maps/?pt=${branch.location.lng},${branch.location.lat}&z=16`
    : `https://yandex.ru/maps/?text=${encodeURIComponent(branch?.address ?? "")}`;

  return (
    <div className="miniapp-page px-[var(--ma-page-px)] py-6 pb-32">
      <MA_Card className="space-y-4 mb-6">
        <div className="flex items-center justify-between">
          <MA_Badge status={appointment.status} variant="status" />
        </div>
        <div>
          <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
            Дата и время
          </p>
          <p className="font-semibold text-[var(--ma-text)]">
            {appointment.date} в {appointment.startTime}
          </p>
          {service && (
            <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)] mt-1">
              {service.duration} мин
            </p>
          )}
        </div>

        {doctor && (
          <div className="flex items-center gap-4">
            <MA_Avatar
              fallback={`${doctor.lastName} ${doctor.firstName}`}
              size="lg"
            />
            <div>
              <p className="font-semibold text-[var(--ma-text)]">
                {doctor.lastName} {doctor.firstName}
              </p>
              <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
                {doctor.specialization.join(", ")}
              </p>
            </div>
          </div>
        )}

        {service && (
          <div>
            <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
              Услуга
            </p>
            <p className="font-medium text-[var(--ma-text)]">{service.name}</p>
            {service.priceFrom != null && service.priceFrom > 0 && (
              <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
                от {service.priceFrom.toLocaleString("ru")} ₽
              </p>
            )}
          </div>
        )}

        {branch && (
          <div>
            <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
              Адрес
            </p>
            <p className="font-medium text-[var(--ma-text)]">{branch.address}</p>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--ma-primary)] text-[var(--ma-text-sm)] font-medium mt-1"
            >
              <MapPin size={14} />
              Открыть карту
            </a>
          </div>
        )}

        {appointment.notes && (
          <div>
            <p className="text-[var(--ma-text-sm)] text-[var(--ma-hint)]">
              Комментарий
            </p>
            <p className="text-[var(--ma-text)]">{appointment.notes}</p>
          </div>
        )}
      </MA_Card>

      {isUpcoming && (
        <div className="space-y-3">
          <Link href={`/miniapp/appointments/${id}/reschedule`}>
            <MA_Button variant="secondary" fullWidth>
              📝 Перенести запись
            </MA_Button>
          </Link>
          <Link href={`/miniapp/appointments/${id}/cancel`}>
            <MA_Button variant="ghost" fullWidth>
              ❌ Отменить запись
            </MA_Button>
          </Link>
          <a href={`tel:${clinicMiniAppConfig.phone.replace(/\D/g, "")}`}>
            <MA_Button variant="secondary" fullWidth>
              <Phone size={18} className="mr-2" />
              Связаться с клиникой
            </MA_Button>
          </a>
          <a href={mapUrl} target="_blank" rel="noopener noreferrer">
            <MA_Button variant="ghost" fullWidth>
              <MapPin size={18} className="mr-2" />
              Как добраться
            </MA_Button>
          </a>
        </div>
      )}

      {appointment.status === "completed" && (
        <div className="space-y-3">
          <Link href="/miniapp/booking/select-branch">
            <MA_Button variant="secondary" fullWidth>
              🔄 Записаться снова к этому врачу
            </MA_Button>
          </Link>
        </div>
      )}
    </div>
  );
}
