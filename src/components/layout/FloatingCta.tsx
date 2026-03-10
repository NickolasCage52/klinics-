"use client";

import { useState, useEffect, useRef } from "react";
import { Phone, Calendar } from "lucide-react";
import { clinicConfig } from "../../../clinic.config";
import { useAppointmentModal } from "@/contexts/AppointmentModalContext";
import { SocialIcons } from "@/components/ui/SocialIcons";

export function FloatingCta() {
  const [show, setShow] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);
  const { openModal } = useAppointmentModal();

  useEffect(() => {
    footerRef.current = document.querySelector("footer");
    if (!footerRef.current) return;

    const handler = () => {
      const scrollY = window.scrollY;
      setShow(scrollY > 300);

      if (footerRef.current) {
        const rect = footerRef.current.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        setFooterVisible(rect.top < viewportHeight - 60);
      }
    };

    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const showMobileCta = show && !footerVisible;

  return (
    <>
      {/* Desktop: правый нижний угол */}
      <div
        className={`fixed bottom-6 right-6 z-40 hidden md:block transition-opacity duration-200 ${
          show ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <button
          type="button"
          onClick={() => openModal()}
          className="flex items-center gap-2 px-5 py-3 bg-primary text-white rounded-[var(--radius-full)] shadow-card-hover hover:bg-primary-dark transition-all duration-200 font-semibold min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 whitespace-nowrap"
          aria-label="Записаться на приём"
        >
          <Calendar className="w-5 h-5 shrink-0" aria-hidden />
          <span>Записаться</span>
        </button>
      </div>

      {/* Mobile: фиксированная нижняя панель 60px */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 md:hidden transition-transform duration-300 ease-out ${
          showMobileCta ? "translate-y-0" : "translate-y-full"
        }`}
        data-testid="mobile-booking-bar"
      >
        <button
          type="button"
          onClick={() => openModal()}
          className="w-full flex items-center justify-center gap-2 h-[60px] px-4 bg-primary text-white font-semibold text-base min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/50 whitespace-nowrap"
          aria-label="Записаться на приём"
        >
          <Calendar className="w-5 h-5 shrink-0" aria-hidden />
          Записаться на приём
        </button>
      </div>

      {/* Слева: телефон + соцсети — только десктоп, monochrome стиль */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:flex flex-col gap-3">
        <a
          href={`tel:${clinicConfig.phone}`}
          className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-neutral-100)] text-[var(--color-neutral-600)] hover:bg-[var(--color-primary-light)] hover:text-primary shadow-card transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label={`Позвонить: ${clinicConfig.phoneDisplay}`}
        >
          <Phone className="w-5 h-5" aria-hidden />
        </a>
        <SocialIcons variant="contact" className="!flex-col" />
      </div>
    </>
  );
}
