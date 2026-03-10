import { Microscope, Scan, Camera, Syringe } from "lucide-react";

const equipment = [
  {
    icon: Microscope,
    name: "Дентальный микроскоп",
    description:
      "Позволяет проводить лечение корневых каналов с высочайшей точностью",
  },
  {
    icon: Scan,
    name: "Компьютерный томограф",
    description:
      "3D-диагностика для планирования имплантации и хирургических вмешательств",
  },
  {
    icon: Camera,
    name: "Интраоральная камера",
    description:
      "Визуализация полости рта для наглядной демонстрации пациентам",
  },
  {
    icon: Syringe,
    name: "Компьютеризированная анестезия",
    description:
      "Безболезненное введение анестетика с контролем дозировки",
  },
];

export const metadata = {
  title: "Оборудование и технологии",
  description: "Современное оборудование стоматологической клиники",
};

export default function EquipmentPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Оборудование и технологии
        </h1>
        <p className="text-muted mb-12 max-w-2xl">
          Мы используем современное оборудование ведущих мировых производителей
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {equipment.map(({ icon: Icon, name, description }) => (
            <div
              key={name}
              className="rounded-xl bg-surface border border-border p-6"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-primary" aria-hidden />
              </div>
              <h2 className="font-semibold text-foreground mb-2">{name}</h2>
              <p className="text-sm text-muted">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
