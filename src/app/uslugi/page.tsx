import { ServiceCard } from "@/components/composites/ServiceCard";
import { services } from "@/data/services";

export const metadata = {
  title: "Услуги стоматологии",
  description:
    "Полный спектр стоматологических услуг: лечение, имплантация, ортодонтия, детская стоматология. Цены от клиники.",
};

export default function ServicesPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-4">Услуги</h1>
        <p className="text-muted mb-12 max-w-2xl">
          Мы предлагаем полный спектр стоматологических услуг для всей семьи
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
}
