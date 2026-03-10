"use client";

import * as React from "react";
import { AppointmentModal } from "@/components/forms/AppointmentModal";

interface AppointmentModalContextValue {
  openModal: (service?: string) => void;
}

const AppointmentModalContext =
  React.createContext<AppointmentModalContextValue | null>(null);

export function AppointmentModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const [defaultService, setDefaultService] = React.useState<string | undefined>();

  const openModal = React.useCallback((service?: string) => {
    setDefaultService(service);
    setOpen(true);
  }, []);

  return (
    <AppointmentModalContext.Provider value={{ openModal }}>
      {children}
      <AppointmentModal
        open={open}
        onOpenChange={setOpen}
        defaultService={defaultService}
      />
    </AppointmentModalContext.Provider>
  );
}

export function useAppointmentModal() {
  const ctx = React.useContext(AppointmentModalContext);
  if (!ctx) {
    return { openModal: () => window.location.assign("/zapis") };
  }
  return ctx;
}
