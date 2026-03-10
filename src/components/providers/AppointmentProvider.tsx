"use client";

import { AppointmentModalProvider } from "@/contexts/AppointmentModalContext";

export function AppointmentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppointmentModalProvider>{children}</AppointmentModalProvider>;
}
