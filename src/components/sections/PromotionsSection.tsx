"use client";

import Link from "next/link";
import { PromotionCard } from "@/components/composites/PromotionCard";
import { Button } from "@/components/ui/Button";
import { promotions } from "@/data/promotions";

export function PromotionsSection() {
  return (
    <section className="py-12 md:py-20 bg-[var(--color-surface-primary)]">
      <div className="container mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-h2 font-bold text-foreground mb-2">
              Акции и спецпредложения
            </h2>
            <p className="text-muted">Выгодные условия для наших пациентов</p>
          </div>
          <Link href="/aktsii">
            <Button variant="outline">Все акции</Button>
          </Link>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          {promotions.map((p) => (
            <div key={p.slug} className="snap-center flex-shrink-0">
              <PromotionCard promotion={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
