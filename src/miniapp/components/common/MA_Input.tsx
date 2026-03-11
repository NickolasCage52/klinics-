"use client";

import * as React from "react";

interface MA_InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const MA_Input = React.forwardRef<HTMLInputElement, MA_InputProps>(
  ({ label, error, id, className = "", ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-[var(--ma-text-sm)] font-medium text-[var(--ma-text)] mb-1"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            w-full h-[var(--ma-input-height)] min-h-[52px] px-4
            text-base rounded-[14px] bg-[var(--ma-bg-secondary)]
            text-[var(--ma-text)] placeholder:text-[var(--ma-hint)]
            focus:outline-none focus:ring-2 focus:ring-[var(--ma-primary)]
            disabled:opacity-50 transition-all duration-150
            ${error ? "ring-2 ring-[var(--color-error)]" : "border-none"}
            ${className}
          `}
          aria-invalid={!!error}
          {...props}
        />
        {error && (
          <p className="mt-1 text-[var(--ma-text-sm)] text-[var(--color-error)]" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

MA_Input.displayName = "MA_Input";
