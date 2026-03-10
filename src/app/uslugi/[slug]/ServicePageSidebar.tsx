"use client";

import { Button } from "@/components/ui/Button";
import { clinicConfig } from "../../../../clinic.config";
import { useAppointmentModal } from "@/contexts/AppointmentModalContext";
import type { Service } from "@/data/services";

interface ServicePageSidebarProps {
  service: Service;
  compact?: boolean;
}

export function ServicePageSidebar({ service, compact }: ServicePageSidebarProps) {
  const { openModal } = useAppointmentModal();
  const formatPrice = (n: number) =>
    new Intl.NumberFormat("ru-RU").format(n);

  if (compact) {
    return (
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Button size="lg" onClick={() => openModal()} className="min-w-[200px]">
          Записаться на приём
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => openModal("consult")}
          className="min-w-[200px]"
        >
          Задать вопрос
        </Button>
      </div>
    );
  }

  return (
    <div className="sticky top-[80px] space-y-6">
      <div className="rounded-[var(--radius-lg)] bg-background p-6 shadow-card border border-border">
        <h3 className="font-semibold text-foreground mb-4">
          Записаться на приём
        </h3>
        <p className="text-sm text-muted mb-4">
          Перезвоним в течение 15 минут
        </p>
        <Button fullWidth size="lg" onClick={() => openModal()} className="mb-4">
          Записаться на приём
        </Button>
        <Button
          variant="outline"
          fullWidth
          size="md"
          onClick={() => openModal("consult")}
        >
          Задать вопрос
        </Button>
        <a
          href={`tel:${clinicConfig.phone}`}
          className="block mt-4 text-center text-lg font-semibold text-primary hover:underline"
        >
          {clinicConfig.phoneDisplay}
        </a>
        <p className="mt-4 pt-4 border-t border-border text-foreground font-semibold">
          от {formatPrice(service.priceFrom)} ₽
        </p>
      </div>
    </div>
  );
}
