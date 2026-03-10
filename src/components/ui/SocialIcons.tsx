"use client";

import { clinicConfig } from "../../../clinic.config";

/**
 * Social icons — Minimal Monochrome style (медицинский контекст).
 * Monochrome filled SVG, neutral color, hover → primary.
 * Только VK и Telegram (релевантны для РФ).
 */
const VKOutline = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.862-.525-2.049-1.727-1.033-1-1.49-1.273-1.744-1.273-.254 0-.33.087-.33.305v1.577c0 .219-.102.406-.66.406H9.396c-.525 0-.711-.177-.711-.66V7.777c0-.559.237-.727.746-.727h1.322c.423 0 .576.102.711.406.66 1.491 1.779 3.734 2.423 4.902.152.305.254.406.423.406.17 0 .254-.102.254-.474V8.373c0-.559-.085-.965.407-.965h2.338c.338 0 .474.152.474.5v3.172c0 .525.085.695.305.695.17 0 .339-.102.508-.406.66-1.322 1.779-3.644 2.254-4.643.119-.254.237-.406.525-.406h1.709c.508 0 .61.237.508.66-.203 1.017-2.423 4.07-2.423 4.07-.17.271-.237.39 0 .66.17.203.729.711 1.099 1.151.66.66 1.151 1.219 1.575 2.014.17.37-.085.66-.508.66z" />
  </svg>
);

const TelegramSimple = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.693-1.653-1.124-2.678-1.8-1.185-.781-.417-1.21.258-1.911.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.009-1.252-.242-1.865-.44-.751-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.015 3.333-1.386 4.025-1.627 4.477-1.635.099-.002.321.023.465.141.121.1.155.235.171.331.015.096.034.313.02.483z" />
  </svg>
);

const linkBase =
  "inline-flex items-center justify-center transition-all duration-[150ms] ease-out cursor-pointer focus-visible:outline-none focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 hover:translate-y-[-2px]";

export type SocialIconsVariant = "compact" | "footer" | "contact";

interface SocialIconsProps {
  variant?: SocialIconsVariant;
  className?: string;
}

export function SocialIcons({ variant = "footer", className = "" }: SocialIconsProps) {
  const links = [
    clinicConfig.vkUrl && { href: clinicConfig.vkUrl, label: "ВКонтакте", Icon: VKOutline },
    clinicConfig.telegramUrl && {
      href: clinicConfig.telegramUrl,
      label: "Telegram",
      Icon: TelegramSimple,
    },
  ].filter(Boolean) as Array<{ href: string; label: string; Icon: React.ComponentType<{ className?: string }> }>;

  if (links.length === 0) return null;

  if (variant === "compact") {
    return (
      <div className={`flex items-center gap-2 ${className}`} role="group" aria-label="Социальные сети">
        {links.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkBase} text-[var(--color-neutral-300)] hover:text-white w-7 h-7 min-w-[28px] min-h-[28px]`}
            aria-label={label}
          >
            <Icon className="w-4 h-4" />
          </a>
        ))}
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div className={`flex items-center gap-3 ${className}`} role="group" aria-label="Социальные сети">
        {links.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`${linkBase} w-9 h-9 min-w-[36px] min-h-[36px] rounded-[var(--radius-sm)] bg-white/10 text-[var(--color-footer-text)] hover:bg-white/20 hover:text-white`}
            aria-label={label}
          >
            <Icon className="w-[18px] h-[18px]" />
          </a>
        ))}
      </div>
    );
  }

  // contact / floating sidebar
  return (
    <div className={`flex items-center gap-4 ${className}`} role="group" aria-label="Социальные сети">
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkBase} w-11 h-11 min-w-[44px] min-h-[44px] rounded-[var(--radius-sm)] bg-[var(--color-neutral-100)] text-[var(--color-neutral-600)] hover:bg-[var(--color-primary-light)] hover:text-primary`}
          aria-label={label}
        >
          <Icon className="w-5 h-5" />
        </a>
      ))}
    </div>
  );
}
