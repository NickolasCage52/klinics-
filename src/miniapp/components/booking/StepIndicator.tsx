"use client";

import type { BookingStep } from "../../types";

const STEPS: BookingStep[] = ["branch", "service", "doctor", "slot", "confirm"];
interface StepIndicatorProps {
  currentStep: BookingStep;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const idx = STEPS.indexOf(currentStep);
  if (idx < 0 || currentStep === "success") return null;

  return (
    <div className="flex items-center gap-1 px-[var(--ma-page-px)] py-3">
      {STEPS.map((step, i) => {
        const isActive = i === idx;
        const isCompleted = i < idx;

        return (
          <div
            key={step}
            className="flex-1 flex flex-col items-center gap-1"
          >
            <div
              className={`
                w-full h-1.5 rounded-full transition-colors
                ${isCompleted ? "bg-[var(--ma-primary)]" : ""}
                ${isActive ? "bg-[var(--ma-primary)]" : ""}
                ${!isActive && !isCompleted ? "bg-[var(--ma-bg-secondary)]" : ""}
              `}
            />
            <span
              className={`
                text-[var(--ma-text-xs)] hidden sm:block
                ${isActive || isCompleted ? "text-[var(--ma-primary)] font-medium" : "text-[var(--ma-hint)]"}
              `}
            >
              {i + 1}
            </span>
          </div>
        );
      })}
    </div>
  );
}
