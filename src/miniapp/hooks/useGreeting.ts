"use client";

import { useMemo } from "react";
import { COPY } from "@/miniapp/copy";
import type { Appointment } from "@/miniapp/types";

export type GreetingScenario =
  | "withAppointment"
  | "afterLongAbsence"
  | "newUser"
  | "noAppointments";

export interface GreetingResult {
  scenario: GreetingScenario;
  headline: string;
  subline: string;
  ctaLabel: string;
  ctaFlow: "appointment" | "booking" | "booking-start";
}

export function useGreeting(
  firstName: string,
  upcomingAppointment: Appointment | null,
  lastCompletedAppointment: Appointment | null
): GreetingResult {
  return useMemo(() => {
    const name = firstName || "Гость";

    if (upcomingAppointment) {
      return {
        scenario: "withAppointment",
        headline: COPY.greeting.withAppointment(name),
        subline: COPY.greeting.sublines.withAppointment,
        ctaLabel: COPY.greeting.cta.withAppointment,
        ctaFlow: "appointment",
      };
    }

    if (lastCompletedAppointment) {
      const lastDate = new Date(lastCompletedAppointment.date).getTime();
      const now = Date.now();
      const monthsSince = (now - lastDate) / (30 * 24 * 60 * 60 * 1000);

      if (monthsSince >= 6) {
        return {
          scenario: "afterLongAbsence",
          headline: COPY.greeting.afterLongAbsence(name),
          subline: COPY.greeting.sublines.afterLongAbsence,
          ctaLabel: COPY.greeting.cta.afterLongAbsence,
          ctaFlow: "booking",
        };
      }
    }

    const hasAnyPast = lastCompletedAppointment != null;
    if (!hasAnyPast) {
      return {
        scenario: "newUser",
        headline: COPY.greeting.newUser,
        subline: COPY.greeting.sublines.newUser,
        ctaLabel: COPY.greeting.cta.newUser,
        ctaFlow: "booking-start",
      };
    }

    return {
      scenario: "noAppointments",
      headline: COPY.greeting.noAppointments(name),
      subline: COPY.greeting.sublines.noAppointments,
      ctaLabel: COPY.greeting.cta.noAppointments,
      ctaFlow: "booking-start",
    };
  }, [firstName, upcomingAppointment, lastCompletedAppointment]);
}
