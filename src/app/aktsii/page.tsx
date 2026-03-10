import { PromotionCard } from "@/components/composites/PromotionCard";
import { promotions } from "@/data/promotions";

export const metadata = {
  title: "Акции и спецпредложения",
  description: "Выгодные предложения стоматологической клиники",
};

export default function PromotionsPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-4">Акции</h1>
        <p className="text-muted mb-12 max-w-2xl">
          Специальные предложения для наших пациентов
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {promotions.map((p) => (
            <PromotionCard key={p.slug} promotion={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
