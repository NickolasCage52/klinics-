import Link from "next/link";
import {
  ArrowRight,
  Stethoscope,
  Baby,
  Sparkles,
  Scissors,
  Smile,
} from "lucide-react";
import type { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
}

function getIconForCategory(categorySlug: string) {
  const map: Record<string, React.ComponentType<{ className?: string }>> = {
    "detskaya-stomatologiya": Baby,
    estetika: Sparkles,
    hirurgiya: Scissors,
    implantatsiya: Stethoscope,
    ortodontiya: Smile,
    "lechenie-zubov": Stethoscope,
  };
  return map[categorySlug] ?? Stethoscope;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat("ru-RU", {
    style: "decimal",
    minimumFractionDigits: 0,
  }).format(price);
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = getIconForCategory(service.categorySlug);

  return (
    <Link
      href={`/uslugi/${service.slug}`}
      className="group block h-full"
    >
      <div className="h-full flex flex-col bg-background rounded-[var(--radius-lg)] p-7 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 ease-out">
        <div className="w-10 h-10 rounded-[var(--radius-sm)] bg-primary/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" aria-hidden />
        </div>
        <h3 className="text-lg font-semibold text-foreground mt-4 mb-2">
          {service.name}
        </h3>
        <p className="text-sm text-muted leading-relaxed line-clamp-3 flex-1">
          {service.shortDescription}
        </p>
        <p className="text-sm font-semibold text-primary mt-3">
          от {formatPrice(service.priceFrom)} ₽
        </p>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-3 group-hover:underline">
          Подробнее
          <ArrowRight className="w-4 h-4" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
