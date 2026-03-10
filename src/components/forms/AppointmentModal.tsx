"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { AppointmentForm } from "./AppointmentForm";

interface AppointmentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultService?: string;
}

export function AppointmentModal({
  open,
  onOpenChange,
  defaultService,
}: AppointmentModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/50 backdrop-blur-sm" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl bg-background p-6 shadow-2xl outline-none focus:outline-none modal"
          aria-describedby="appointment-form-description"
          data-testid="appointment-modal"
        >
          <div className="flex items-center justify-between mb-6">
            <Dialog.Title className="text-xl font-bold text-foreground">
              Записаться на приём
            </Dialog.Title>
            <Dialog.Close
              className="touch-target rounded-lg text-muted hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              aria-label="Закрыть"
            >
              <X className="w-5 h-5" aria-hidden />
            </Dialog.Close>
          </div>
          <p
            id="appointment-form-description"
            className="text-sm text-muted mb-6"
          >
            Перезвоним в течение 15 минут в рабочее время
          </p>
          <AppointmentForm
            defaultService={defaultService}
            onSuccess={() => onOpenChange(false)}
          />
          <p className="text-xs text-muted mt-4">
            Имеются противопоказания. Необходима консультация специалиста.
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
