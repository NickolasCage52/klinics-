"use client";

import type { AppointmentStatus } from "../../types";

const statusLabels: Record<AppointmentStatus, string> = {
  pending: "Ожидает",
  confirmed: "Подтверждена",
  completed: "Завершена",
  cancelled: "Отменена",
  no_show: "Не явка",
};

const statusColors: Record<AppointmentStatus, string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-green-100 text-green-800",
  completed: "bg-slate-100 text-slate-700",
  cancelled: "bg-red-100 text-red-700",
  no_show: "bg-slate-100 text-slate-500",
};

interface MA_BadgeProps {
  status?: AppointmentStatus;
  label?: string;
  variant?: "status" | "tag";
}

export function MA_Badge({ status, label, variant = "tag" }: MA_BadgeProps) {
  const text =
    variant === "status" && status ? statusLabels[status] : label ?? "";
  const color =
    variant === "status" && status ? statusColors[status] : "bg-[var(--ma-primary-light)] text-[var(--ma-primary)]";

  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full
        text-[var(--ma-text-xs)] font-medium
        ${color}
      `}
    >
      {text}
    </span>
  );
}
