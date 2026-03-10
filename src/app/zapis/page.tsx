"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { clinicConfig } from "../../../clinic.config";

function AppointmentFormWrapper() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") ?? undefined;

  return (
    <AppointmentForm
      variant="full"
      defaultService={serviceParam || undefined}
    />
  );
}

export default function AppointmentPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Запись на приём
        </h1>
        <p className="text-muted mb-8 max-w-2xl">
          Оставьте заявку — мы перезвоним в течение 15 минут и подберём удобное
          время
        </p>

        <div className="max-w-lg">
          <Suspense fallback={<div className="h-64 animate-pulse bg-surface rounded-lg" />}>
            <AppointmentFormWrapper />
          </Suspense>
          <p className="text-xs text-muted mt-4">
            Или позвоните нам:{" "}
            <a
              href={`tel:${clinicConfig.phone}`}
              className="text-primary font-medium hover:underline"
            >
              {clinicConfig.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
