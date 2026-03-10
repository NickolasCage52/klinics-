import * as React from "react";
import { Slot } from "@radix-ui/react-slot";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  fullWidth?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className = "",
      variant = "primary",
      size = "md",
      asChild = false,
      fullWidth,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = disabled || loading;

    const base =
      "inline-flex items-center justify-center gap-2 font-semibold rounded-[var(--radius-md)] transition-all duration-200 touch-target min-h-[44px] cursor-pointer " +
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 " +
      "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none " +
      "active:transform-none";

    const variants = {
      primary:
        "h-12 px-7 bg-primary text-[var(--color-text-inverse)] border-none " +
        "hover:bg-primary-dark hover:shadow-[0_4px_20px_rgba(26,107,138,0.35)] hover:-translate-y-px " +
        "active:translate-y-0 active:shadow-none " +
        "text-[var(--text-small)] tracking-[var(--tracking-wide)] whitespace-nowrap",
      secondary:
        "bg-surface text-foreground hover:bg-surface-alt border-none",
      outline:
        "h-12 px-7 bg-transparent text-primary border-[1.5px] border-primary " +
        "hover:bg-[var(--color-primary-light)] hover:border-primary-dark " +
        "active:translate-y-0",
      ghost: "text-foreground hover:bg-surface border-none",
    };

    const sizes = {
      sm: "px-4 py-2 text-[var(--text-small)] min-h-[40px]",
      md: "px-6 py-3 text-[var(--text-small)] min-h-[48px]",
      lg: "px-8 py-4 text-base min-h-[52px]",
    };

    return (
      <Comp
        ref={ref}
        className={`${base} ${variants[variant]} ${sizes[size]} ${
          fullWidth ? "w-full" : ""
        } ${loading ? "pointer-events-none relative" : ""} ${className}`}
        disabled={isDisabled}
        data-loading={loading ? "true" : undefined}
        aria-busy={loading ? "true" : undefined}
        {...props}
      >
        {loading ? (
          <>
            <span
              className="absolute inset-0 flex items-center justify-center text-inherit"
              aria-hidden
            >
              <span
                className="h-5 w-5 rounded-full border-2 border-current border-t-transparent animate-spin"
                aria-hidden
              />
            </span>
            <span className="invisible" aria-hidden>
              {children}
            </span>
          </>
        ) : (
          children
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button };
