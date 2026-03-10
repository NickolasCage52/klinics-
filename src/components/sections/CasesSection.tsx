import Link from "next/link";
import { CaseCard } from "@/components/composites/CaseCard";
import { Button } from "@/components/ui/Button";
import { casesData } from "@/data/cases";

export function CasesSection() {
  const featuredCases = casesData.slice(0, 4);

  return (
    <section className="py-12 md:py-20 bg-surface">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-h2 font-bold text-foreground mb-4">
            Кейсы до и после
          </h2>
          <p className="text-muted max-w-[65ch] mx-auto">
            Реальные результаты лечения наших пациентов
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {featuredCases.map((c) => (
            <CaseCard key={c.slug} caseItem={c} />
          ))}
        </div>
        <div className="text-center">
          <Link href="/keisy">
            <Button variant="outline" size="lg">
              Все кейсы →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
