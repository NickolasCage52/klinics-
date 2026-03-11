"use client";

/* eslint-disable @next/next/no-img-element */
type Size = "sm" | "md" | "lg" | "xl";

const sizes: Record<Size, string> = {
  sm: "w-8 h-8 text-xs",
  md: "w-12 h-12 text-sm",
  lg: "w-16 h-16 text-base",
  xl: "w-20 h-20 text-lg",
};

interface MA_AvatarProps {
  src?: string | null;
  alt?: string;
  fallback: string;
  size?: Size;
  className?: string;
}

export function MA_Avatar({
  src,
  alt,
  fallback,
  size = "md",
  className = "",
}: MA_AvatarProps) {
  const initials = fallback
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={`
        rounded-full overflow-hidden flex items-center justify-center
        bg-[var(--ma-primary-light)] text-[var(--ma-primary)]
        font-semibold shrink-0
        ${sizes[size]}
        ${className}
      `}
    >
      {src ? (
        <img
          src={src}
          alt={alt ?? fallback}
          className="w-full h-full object-cover"
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}
