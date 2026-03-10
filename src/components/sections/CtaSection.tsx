"use client";

import { AppointmentForm } from "@/components/forms/AppointmentForm";

export function CtaSection() {
  return (
    <section className="py-16 md:py-24 bg-primary">
      <div className="container mx-auto">
        <div className="max-w-xl mx-auto">
          <h2 className="text-h2 font-bold text-white mb-3 text-center">
            Запишитесь сегодня — первая консультация бесплатно
          </h2>
          <p className="text-white/90 text-center mb-8">
            Перезвоним в течение 15 минут в рабочее время
          </p>
          <div className="bg-white/10 backdrop-blur-sm p-6 md:p-8 rounded-xl border border-white/20">
            <AppointmentForm variant="full" />
          </div>
          <p className="text-xs text-white/70 mt-4 text-center">
            Имеются противопоказания. Необходима консультация специалиста.
          </p>
        </div>
      </div>
    </section>
  );
}
