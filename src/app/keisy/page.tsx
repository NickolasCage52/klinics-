import { CaseCard } from "@/components/composites/CaseCard";
import { casesData } from "@/data/cases";

export const metadata = {
  title: "Кейсы до и после",
  description: "Реальные результаты лечения пациентов нашей стоматологии",
};

export default function CasesPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Кейсы до и после
        </h1>
        <p className="text-muted mb-12 max-w-2xl">
          Реальные результаты лечения наших пациентов
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {casesData.map((c) => (
            <CaseCard key={c.slug} caseItem={c} />
          ))}
        </div>
      </div>
    </div>
  );
}
