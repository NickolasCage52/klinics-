"use client";

import { useState } from "react";
import Link from "next/link";
import { ServiceCard } from "@/components/composites/ServiceCard";
import { Button } from "@/components/ui/Button";
import { services, serviceCategories } from "@/data/services";

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.categorySlug === activeCategory);
  const displayedServices = filteredServices.slice(0, 6);

  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-h2 font-bold text-foreground mb-4">
            Полный спектр стоматологической помощи
          </h2>
          <p className="text-[var(--text-body)] text-muted max-w-[65ch] mx-auto leading-[var(--leading-relaxed)]">
            От профилактики и лечения кариеса до имплантации, ортодонтии и детской стоматологии
          </p>
        </div>

        {/* Фильтры-вкладки */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {serviceCategories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat.slug
                  ? "bg-primary text-white"
                  : "border border-border text-foreground hover:border-primary/50 hover:text-primary"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div
          className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-12"
          data-section="services"
        >
          {displayedServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/uslugi">
            <Button variant="outline" size="lg">
              Все услуги и цены →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
