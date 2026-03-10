/**
 * Токены темы — централизованные значения для дизайн-системы.
 * Импортируйте clinicConfig и применяйте colors при необходимости.
 */

export const theme = {
  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "24px",
    full: "9999px",
  },
  spacing: {
    section: "5rem", // 80px
    sectionMobile: "3rem", // 48px
  },
  typography: {
    fontFamily: {
      sans: "var(--font-manrope), system-ui, sans-serif",
      heading: "var(--font-manrope), system-ui, sans-serif",
    },
  },
  shadows: {
    sm: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
    md: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    lg: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    card: "0 2px 8px rgba(0, 0, 0, 0.06)",
  },
} as const;
