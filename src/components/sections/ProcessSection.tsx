import { Calendar, MessageCircle, ClipboardList, Stethoscope, Shield } from "lucide-react";

const steps = [
  {
    icon: Calendar,
    title: "Запись",
    text: "Онлайн или по телефону. Выберите удобное время",
  },
  {
    icon: MessageCircle,
    title: "Консультация",
    text: "Врач осмотрит и составит план лечения",
  },
  {
    icon: ClipboardList,
    title: "Диагностика",
    text: "КТ, снимки при необходимости",
  },
  {
    icon: Stethoscope,
    title: "Лечение",
    text: "Проводим процедуры по плану",
  },
  {
    icon: Shield,
    title: "Гарантия",
    text: "Контрольные осмотры и гарантия на работы",
  },
];

export function ProcessSection() {
  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-h2 font-bold text-foreground mb-4">
            Как мы работаем
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Простой и прозрачный путь от записи до здоровой улыбки
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-[var(--color-primary-light)] flex items-center justify-center mb-4 mx-auto">
                  <Icon className="w-7 h-7 text-primary" aria-hidden />
                </div>
                <span className="text-sm font-medium text-primary mb-1">
                  Шаг {i + 1}
                </span>
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted">{text}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-7 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
