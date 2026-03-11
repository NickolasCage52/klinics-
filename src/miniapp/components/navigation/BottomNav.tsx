"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Stethoscope,
  Users,
  CalendarCheck,
  User,
} from "lucide-react";
import { useTelegram } from "../../telegram/TelegramProvider";

const navItems = [
  { href: "/miniapp", icon: Home, label: "Главная" },
  { href: "/miniapp/services", icon: Stethoscope, label: "Услуги" },
  { href: "/miniapp/doctors", icon: Users, label: "Врачи" },
  { href: "/miniapp/appointments", icon: CalendarCheck, label: "Записи", badge: true },
  { href: "/miniapp/profile", icon: User, label: "Профиль" },
];

export function BottomNav() {
  const pathname = usePathname();
  const tg = useTelegram();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-5"
      style={{
        height: "var(--ma-nav-height)",
        paddingBottom: "var(--ma-safe-bottom)",
        background: "var(--ma-bg)",
        boxShadow: "var(--ma-shadow-bottom-nav)",
      }}
    >
      {navItems.map(({ href, icon: Icon, label, badge }) => {
        const isActive =
          href === "/miniapp"
            ? pathname === "/miniapp" || pathname === "/miniapp/"
            : pathname.startsWith(href);
        const colorClass = isActive
          ? "text-[var(--ma-primary)]"
          : "text-[var(--ma-hint)]";

        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center justify-center gap-1 min-h-[56px] active:bg-[var(--ma-bg-secondary)] ${colorClass}`}
            onClick={() => tg?.haptic?.impact("light")}
          >
            <div className="relative">
              <Icon size={24} strokeWidth={2} />
              {badge && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[var(--ma-primary)]" />
              )}
            </div>
            <span className="text-[var(--ma-text-xs)] font-medium">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
