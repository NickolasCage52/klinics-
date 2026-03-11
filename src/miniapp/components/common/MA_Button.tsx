"use client";

import * as React from "react";
import { useTelegram } from "../../telegram/TelegramProvider";

type Variant = "primary" | "secondary" | "ghost" | "danger";

interface MA_ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  fullWidth?: boolean;
  loading?: boolean;
  haptic?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--ma-button)] text-[var(--ma-button-text)] hover:opacity-90 active:opacity-95",
  secondary:
    "bg-[var(--ma-bg-secondary)] text-[var(--ma-text)] border border-[var(--ma-bg)] hover:bg-[var(--ma-primary-light)]",
  ghost: "bg-transparent text-[var(--ma-link)] hover:bg-[var(--ma-primary-light)]",
  danger:
    "bg-[var(--color-error)] text-white hover:opacity-90 active:opacity-95",
};

export function MA_Button({
  variant = "primary",
  fullWidth,
  loading = false,
  disabled,
  haptic = true,
  children,
  className = "",
  onClick,
  ...props
}: MA_ButtonProps) {
  const tg = useTelegram();
  const isDisabled = disabled || loading;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (haptic && tg?.haptic) tg.haptic.impact("light");
    onClick?.(e);
  };

  return (
    <button
      type="button"
      className={`
        inline-flex items-center justify-center gap-2 font-semibold rounded-[14px]
        h-[var(--ma-btn-height)] min-h-[52px] px-4 text-base
        transition-all duration-200 touch-target cursor-pointer
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ma-primary)] focus-visible:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
        ${variants[variant]}
        ${fullWidth ? "w-full" : ""}
        ${loading ? "pointer-events-none relative" : ""}
        ${className}
      `}
      disabled={isDisabled}
      onClick={handleClick}
      aria-busy={loading}
      {...props}
    >
      {loading ? (
        <>
          <span className="absolute inset-0 flex items-center justify-center">
            <span
              className="h-5 w-5 rounded-full border-2 border-current border-t-transparent animate-spin"
              aria-hidden
            />
          </span>
          <span className="invisible">{children}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
