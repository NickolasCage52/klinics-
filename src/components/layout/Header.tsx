"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { clinicConfig } from "../../../clinic.config";
import { useAppointmentModal } from "@/contexts/AppointmentModalContext";

const navLinks = [
  { href: "/uslugi", label: "Услуги", mega: true },
  { href: "/vrachi", label: "Врачи" },
  { href: "/tseny", label: "Цены" },
  { href: "/o-klinike", label: "О клинике" },
  { href: "/kontakty", label: "Контакты" },
];

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative flex flex-col items-center justify-center w-6 h-6" aria-hidden>
      <span
        className={`absolute w-[22px] h-0.5 bg-current rounded-full transition-all duration-200 ease-out ${
          open ? "rotate-45" : "translate-y-[-5px]"
        }`}
      />
      <span
        className={`absolute w-[22px] h-0.5 bg-current rounded-full transition-all duration-200 ease-out ${
          open ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`absolute w-[22px] h-0.5 bg-current rounded-full transition-all duration-200 ease-out ${
          open ? "-rotate-45" : "translate-y-[5px]"
        }`}
      />
    </span>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();
  const hamburgerRef = React.useRef<HTMLButtonElement>(null);
  const { openModal } = useAppointmentModal();
  const isZapisPage = pathname === "/zapis";

  React.useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  React.useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // Возврат фокуса на hamburger после закрытия drawer (не при первом рендере)
  const prevMobileOpen = React.useRef(false);
  React.useEffect(() => {
    if (prevMobileOpen.current && !mobileOpen) {
      hamburgerRef.current?.focus();
    }
    prevMobileOpen.current = mobileOpen;
  }, [mobileOpen]);

  const ctaButton = isZapisPage ? (
    <Button size="md" asChild className="!h-11 !px-6 !min-h-0">
      <Link href="/zapis">Записаться</Link>
    </Button>
  ) : (
    <Button size="md" onClick={() => openModal()} className="!h-11 !px-6 !min-h-0">
      Записаться
    </Button>
  );

  return (
    <header
      className={`sticky top-0 z-50 bg-background transition-[box-shadow] duration-200 ${
        scrolled ? "shadow-header header--sticky" : "border-b border-border"
      }`}
      data-testid="header"
    >
      {/* Topbar 36px — скрывается при sticky */}
      <div
        className={`overflow-hidden transition-all duration-200 ${
          scrolled ? "h-0 opacity-0" : "h-9 opacity-100"
        }`}
      >
        <div className="bg-[var(--color-neutral-800)] h-9">
          <div className="container mx-auto h-full">
            <div className="flex items-center justify-between h-full gap-4 px-4 text-[13px] text-[var(--color-neutral-300)]">
              <span>{clinicConfig.workingHours}</span>
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline truncate max-w-[200px]">{clinicConfig.address}</span>
                <SocialIcons variant="compact" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main header — фиксированная высота 72px (без layout shift) */}
      <div className="bg-background h-[72px]">
        <div className="container mx-auto h-full">
          <div className="flex items-center justify-between h-full gap-4">
            {/* Логотип 36px */}
            <Link
              href="/"
              className="flex items-center shrink-0 h-9"
              aria-label={clinicConfig.name}
            >
              {clinicConfig.logo ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                  src={clinicConfig.logo}
                  alt={clinicConfig.logoAlt}
                  className="h-9 w-auto object-contain"
                  width={144}
                  height={36}
                />
                </>
              ) : (
                <span className="text-xl font-bold text-primary leading-none">{clinicConfig.name}</span>
              )}
            </Link>

            {/* Desktop Nav — gap 32px, 14px, weight 500 */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Основная навигация">
              {navLinks.map((link) =>
                link.mega ? (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center gap-0.5 text-[14px] font-medium text-[var(--color-neutral-700)] hover:text-primary transition-colors duration-150"
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${servicesOpen ? "rotate-180" : ""}`}
                        aria-hidden
                      />
                    </Link>
                    {servicesOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          aria-hidden
                          onClick={() => setServicesOpen(false)}
                        />
                        <div
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-1 z-50 w-[600px] max-w-[90vw] p-4 bg-background rounded-[var(--radius-md)] shadow-lg border border-border"
                          role="menu"
                        >
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {clinicConfig.serviceCategories.map((cat) => (
                              <div key={cat.id}>
                                <Link
                                  href={`/uslugi?category=${cat.slug}`}
                                  className="block font-semibold text-foreground hover:text-primary transition-colors mb-2"
                                  onClick={() => setServicesOpen(false)}
                                >
                                  {cat.name}
                                </Link>
                                <ul className="space-y-1">
                                  {cat.services.slice(0, 3).map((svc) => (
                                    <li key={svc.slug}>
                                      <Link
                                        href={`/uslugi/${svc.slug}`}
                                        className="text-sm text-muted hover:text-primary transition-colors"
                                        onClick={() => setServicesOpen(false)}
                                      >
                                        {svc.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                                {cat.services.length > 3 && (
                                  <Link
                                    href={`/uslugi?category=${cat.slug}`}
                                    className="text-xs text-primary hover:underline mt-2 inline-block"
                                    onClick={() => setServicesOpen(false)}
                                  >
                                    Все услуги →
                                  </Link>
                                )}
                              </div>
                            ))}
                          </div>
                          <div className="mt-4 pt-4 border-t border-border flex justify-end">
                            <Link
                              href="/uslugi"
                              className="text-sm font-medium text-primary hover:underline"
                              onClick={() => setServicesOpen(false)}
                            >
                              Все услуги →
                            </Link>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-[14px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded px-1 ${
                      pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href))
                        ? "text-primary"
                        : "text-[var(--color-neutral-700)] hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>

            {/* Телефон + CTA — 15px, weight 600, margin-left 16px */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${clinicConfig.phone}`}
                className="flex items-center gap-2 text-[15px] font-semibold text-foreground hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                aria-label={`Позвонить: ${clinicConfig.phoneDisplay}`}
              >
                <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden />
                {clinicConfig.phoneDisplay}
              </a>
              <div className="ml-4">{ctaButton}</div>
            </div>

            {/* Mobile: Phone icon + Hamburger — tap target 44×44px */}
            <div className="flex lg:hidden items-center gap-1">
              <a
                href={`tel:${clinicConfig.phone}`}
                className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] text-primary rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                aria-label={`Позвонить: ${clinicConfig.phoneDisplay}`}
              >
                <Phone className="w-5 h-5" aria-hidden />
              </a>
              <button
                ref={hamburgerRef}
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] text-[var(--color-neutral-700)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 menu-toggle"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
                data-testid="hamburger-button"
              >
                <HamburgerIcon open={mobileOpen} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile drawer — справа, min(80vw, 320px) */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/30 lg:hidden mobile-drawer-overlay"
            aria-hidden
            onClick={() => setMobileOpen(false)}
            data-testid="mobile-drawer-overlay"
          />
          <div
            className="fixed top-0 right-0 bottom-0 w-[min(80vw,320px)] z-50 bg-background shadow-2xl lg:hidden overflow-y-auto animate-drawer-in mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Меню"
            data-testid="mobile-menu"
          >
            <div className="p-4 pt-6 flex flex-col min-h-full">
              <nav className="flex flex-col gap-1" aria-label="Мобильное меню">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 px-4 text-foreground font-medium rounded-lg hover:bg-surface transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto pt-6 space-y-3 border-t border-border">
                <a
                  href={`tel:${clinicConfig.phone}`}
                  className="block text-base font-semibold text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  {clinicConfig.phoneDisplay}
                </a>
                {isZapisPage ? (
                  <Button fullWidth className="min-h-[48px]" asChild>
                    <Link href="/zapis" onClick={() => setMobileOpen(false)}>
                      Записаться
                    </Link>
                  </Button>
                ) : (
                  <Button
                    fullWidth
                    className="min-h-[48px]"
                    onClick={() => {
                      openModal();
                      setMobileOpen(false);
                    }}
                  >
                    Записаться
                  </Button>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
