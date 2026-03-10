import Link from "next/link";
import { services } from "@/data/services";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "Цены на стоматологические услуги",
  description: "Прайс-лист стоматологии. Окончательная стоимость уточняется после осмотра.",
};

function formatPrice(n: number) {
  return new Intl.NumberFormat("ru-RU").format(n);
}

export default function PricesPage() {
  const byCategory = services.reduce<Record<string, typeof services>>(
    (acc, s) => {
      if (!acc[s.category]) acc[s.category] = [];
      acc[s.category].push(s);
      return acc;
    },
    {}
  );

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-4">Цены</h1>
        <p className="text-muted mb-4 max-w-2xl">
          Окончательная стоимость уточняется после осмотра. Указаны ориентировочные
          цены «от».
        </p>
        <p className="text-sm text-muted mb-12">
          Рассрочка без процентов от 3 до 12 месяцев. Работаем со страховыми
          компаниями (ДМС).
        </p>

        <div className="space-y-12">
          {Object.entries(byCategory).map(([category, items]) => (
            <section key={category}>
              <h2 className="text-xl font-semibold text-foreground mb-6 border-b border-border pb-2">
                {category}
              </h2>
              <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
                <table className="w-full min-w-[320px] sm:min-w-[400px]">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-medium">Услуга</th>
                      <th className="text-right py-3 px-4 font-medium">Цена от</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((s) => (
                      <tr
                        key={s.slug}
                        className="border-b border-border hover:bg-surface/50"
                      >
                        <td className="py-3 px-4">
                          <Link
                            href={`/uslugi/${s.slug}`}
                            className="text-primary hover:underline"
                          >
                            {s.name}
                          </Link>
                        </td>
                        <td className="py-3 px-4 text-right font-medium">
                          {formatPrice(s.priceFrom)} ₽
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-xl bg-primary/5 border border-primary/20">
          <p className="text-sm text-muted mb-4">
            Имеются противопоказания. Необходима консультация специалиста.
          </p>
          <Link href="/zapis">
            <Button>Записаться на бесплатную консультацию</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
