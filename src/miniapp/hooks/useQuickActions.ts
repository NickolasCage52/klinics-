"use client";

import { useMemo } from "react";
import { COPY } from "@/miniapp/copy";
import type { Appointment } from "@/miniapp/types";

export interface QuickAction {
  id: "book" | "myAppointment" | "repeat" | "urgent" | "diagnostics";
  label: string;
  href: string;
  icon: string;
  variant: "primary" | "secondary";
}

export function useQuickActions(
  upcomingAppointment: Appointment | null,
  lastAppointment: Appointment | null,
  hasUrgentSlots: boolean,
  monthsSinceLastVisit: number
): QuickAction[] {
  return useMemo(() => {
    const actions: QuickAction[] = [];

    actions.push({
      id: "book",
      label: COPY.quickActions.book,
      href: "/miniapp/booking/select-branch",
      icon: "📅",
      variant: "primary",
    });

    if (upcomingAppointment) {
      actions.push({
        id: "myAppointment",
        label: COPY.quickActions.myAppointment,
        href: `/miniapp/appointments/${upcomingAppointment.id}`,
        icon: "📋",
        variant: "secondary",
      });
    }

    if (lastAppointment && !upcomingAppointment) {
      actions.push({
        id: "repeat",
        label: COPY.quickActions.repeat,
        href: `/miniapp/booking/select-branch?repeatDoctor=${lastAppointment.doctorId}`,
        icon: "🔄",
        variant: "secondary",
      });
    }

    if (hasUrgentSlots) {
      actions.push({
        id: "urgent",
        label: COPY.quickActions.urgent,
        href: "/miniapp/booking/urgent",
        icon: "⚡",
        variant: "secondary",
      });
    }

    if (monthsSinceLastVisit >= 6) {
      actions.push({
        id: "diagnostics",
        label: COPY.quickActions.diagnostics,
        href: "/miniapp/booking/select-service?diagnostics=1",
        icon: "🔍",
        variant: "secondary",
      });
    }

    return actions.slice(0, 4);
  }, [
    upcomingAppointment,
    lastAppointment,
    hasUrgentSlots,
    monthsSinceLastVisit,
  ]);
}
