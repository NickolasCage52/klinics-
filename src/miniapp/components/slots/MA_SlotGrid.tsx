"use client";

import { useTelegram } from "../../telegram/TelegramProvider";
import type { TimeSlot } from "../../types";

interface MA_SlotGridProps {
  slots: TimeSlot[];
  selectedSlotId?: string | null;
  onSelect: (slot: TimeSlot) => void;
}

export function MA_SlotGrid({
  slots,
  selectedSlotId,
  onSelect,
}: MA_SlotGridProps) {
  const tg = useTelegram();

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
      {slots.map((slot) => {
        const isSelected = slot.id === selectedSlotId;
        const isDisabled = !slot.isAvailable;

        return (
          <button
            key={slot.id}
            type="button"
            disabled={isDisabled}
            onClick={() => {
              if (!slot.isAvailable) return;
              tg?.haptic?.impact("light");
              onSelect(slot);
            }}
            className={`
              py-3 px-2 rounded-[14px] text-[var(--ma-text-body)] font-medium
              transition-all duration-150 min-h-[44px]
              ${isDisabled ? "bg-[var(--ma-bg-secondary)] text-[var(--ma-hint)] cursor-not-allowed opacity-60" : ""}
              ${!isDisabled && isSelected ? "bg-[var(--ma-primary)] text-[var(--ma-button-text)]" : ""}
              ${!isDisabled && !isSelected ? "bg-[var(--ma-bg-secondary)] text-[var(--ma-text)] hover:bg-[var(--ma-primary-light)] active:scale-95" : ""}
            `}
          >
            {slot.startTime}
          </button>
        );
      })}
    </div>
  );
}
