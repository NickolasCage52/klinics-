import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { clinicConfig } from "../../../clinic.config";
import { SocialIcons } from "@/components/ui/SocialIcons";

const footerLinks = {
  services: [
    { href: "/uslugi", label: "Услуги" },
    { href: "/tseny", label: "Цены" },
    { href: "/vrachi", label: "Врачи" },
    { href: "/aktsii", label: "Акции" },
  ],
  clinic: [
    { href: "/o-klinike", label: "О нас" },
    { href: "/vrachi", label: "Врачи" },
    { href: "/licenzii", label: "Лицензии" },
    { href: "/oborudovanie", label: "Оборудование" },
  ],
  patients: [
    { href: "/tseny", label: "Цены" },
    { href: "/aktsii", label: "Акции" },
    { href: "/keisy", label: "Кейсы" },
    { href: "/otzyvy", label: "Отзывы" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[var(--color-footer-bg)] text-[var(--color-footer-text)]">
      <div className="container mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Бренд + описание + соцсети */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-xl font-bold text-white block mb-4">
              {clinicConfig.name}
            </Link>
            <p className="text-sm text-[var(--color-footer-muted)] mb-4 leading-relaxed">
              {clinicConfig.tagline}
            </p>
            <SocialIcons variant="footer" className="gap-3" />
          </div>

          {/* Услуги */}
          <div>
            <h3 className="font-semibold text-white mb-4">Услуги</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-footer-text)] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Клиника */}
          <div>
            <h3 className="font-semibold text-white mb-4">Клиника</h3>
            <ul className="space-y-2">
              {footerLinks.clinic.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-footer-text)] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Пациентам */}
          <div>
            <h3 className="font-semibold text-white mb-4">Пациентам</h3>
            <ul className="space-y-2">
              {footerLinks.patients.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-footer-text)] hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Контакты */}
          <div>
            <h3 className="font-semibold text-white mb-4">Контакты</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${clinicConfig.phone}`}
                  className="flex items-center gap-2 text-white hover:underline"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden />
                  {clinicConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${clinicConfig.email}`}
                  className="flex items-center gap-2 hover:text-white hover:underline transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden />
                  {clinicConfig.email}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-[var(--color-footer-muted)] text-sm">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" aria-hidden />
                  <span>
                    {clinicConfig.address}
                    <br />
                    {clinicConfig.metro}
                    <br />
                    {clinicConfig.workingHours}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Нижняя часть */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs text-[var(--color-footer-muted)] mb-2">
            Имеются противопоказания. Необходима консультация специалиста.
          </p>
          <p className="text-xs text-[var(--color-footer-muted)] mb-4">
            © {new Date().getFullYear()} {clinicConfig.legalName} • ИНН{" "}
            {clinicConfig.inn} • ОГРН {clinicConfig.ogrn}
          </p>
          <Link
            href={clinicConfig.privacyPolicyUrl}
            className="text-sm hover:text-white transition-colors"
          >
            Политика конфиденциальности
          </Link>
        </div>
      </div>
    </footer>
  );
}
