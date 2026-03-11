"use client";

import * as React from "react";

type CardVariant = "default" | "clickable" | "selected";

const variants: Record<CardVariant, string> = {
  default: "border-transparent",
  clickable:
    "cursor-pointer active:scale-[0.98] hover:shadow-lg border-transparent",
  selected:
    "border-[2px] border-[var(--ma-primary)] shadow-[var(--ma-shadow-card)]",
};

const baseClass =
  "rounded-[var(--ma-card-radius)] bg-[var(--ma-bg)] p-[var(--ma-card-padding)] shadow-[var(--ma-shadow-card)] transition-all duration-200";

type MA_CardProps = {
  variant?: CardVariant;
  as?: "div" | "button";
  className?: string;
  children?: React.ReactNode;
} & (React.HTMLAttributes<HTMLDivElement> | React.ButtonHTMLAttributes<HTMLButtonElement>);

export function MA_Card({
  variant = "default",
  as: Comp = "div",
  className = "",
  children,
  ...props
}: MA_CardProps) {
  const cn = `${baseClass} ${variants[variant]} ${className}`;
  if (Comp === "button") {
    return (
      <button type="button" className={cn} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
        {children}
      </button>
    );
  }
  return (
    <div className={cn} {...(props as React.HTMLAttributes<HTMLDivElement>)}>
      {children}
    </div>
  );
}
