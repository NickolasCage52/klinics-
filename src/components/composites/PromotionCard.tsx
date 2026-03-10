"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useAppointmentModal } from "@/contexts/AppointmentModalContext";
import type { Promotion } from "@/data/promotions";

interface PromotionCardProps {
  promotion: Promotion;
}

export function PromotionCard({ promotion }: PromotionCardProps) {
  const { openModal } = useAppointmentModal();

  return (
    <div className="rounded-[var(--radius-md)] bg-background border-l-4 border-accent p-6 min-w-[280px] max-w-[360px] flex-shrink-0 flex flex-col shadow-card">
      {promotion.badge && (
        <Badge variant="accent" className="mb-3 w-fit">
          {promotion.badge}
        </Badge>
      )}
      <h3 className="text-lg font-bold text-foreground mb-2">{promotion.title}</h3>
      <p className="text-muted text-sm mb-2 flex-1">{promotion.description}</p>
      <p className="text-primary font-medium text-sm mb-2">{promotion.condition}</p>
      {promotion.validUntil && (
        <p className="text-[var(--text-small)] text-[var(--color-error)] mb-4">до {promotion.validUntil}</p>
      )}
      <Button
        size="sm"
        className="w-full"
        onClick={() => openModal()}
      >
        Записаться по акции
      </Button>
    </div>
  );
}
