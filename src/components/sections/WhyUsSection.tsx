import {
  Shield,
  Stethoscope,
  Clock,
  Baby,
  Syringe,
  Microscope,
  CreditCard,
  Award,
} from "lucide-react";

const advantages = [
  {
    icon: Shield,
    title: "Гарантия на работы",
    text: "До 5 лет на импланты и коронки, до 2 лет на пломбы. Гарантия фиксируется в документах.",
  },
  {
    icon: Microscope,
    title: "Томограф и микроскоп",
    text: "КТ-диагностика в 3D, дентальный микроскоп для точного лечения каналов.",
  },
  {
    icon: Stethoscope,
    title: "Врачи-эксперты",
    text: "Специалисты с опытом от 10 лет, регулярное повышение квалификации.",
  },
  {
    icon: Syringe,
    title: "Безболезненное лечение",
    text: "Современная анестезия по протоколу, компьютеризированное введение.",
  },
  {
    icon: Award,
    title: "Стерилизация",
    text: "Автоклавирование инструментов по стандартам ЕС.",
  },
  {
    icon: Clock,
    title: "Удобный график",
    text: "Работаем в выходные, запись онлайн 24/7.",
  },
  {
    icon: Baby,
    title: "Детское направление",
    text: "Отдельные кабинеты, игровая зона, адаптация малышей.",
  },
  {
    icon: CreditCard,
    title: "Рассрочка и ДМС",
    text: "Рассрочка без процентов от 3 мес., работаем со страховыми.",
  },
];

export function WhyUsSection() {
  return (
    <section className="py-12 md:py-20 bg-surface">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-h2 font-bold text-foreground mb-4">
            Почему выбирают нас
          </h2>
          <p className="text-muted max-w-[65ch] mx-auto leading-[var(--leading-relaxed)]">
            Премиальный уровень обслуживания и внимания к каждому пациенту
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="rounded-[var(--radius-lg)] bg-background p-6 border border-border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-12 h-12 rounded-[var(--radius-md)] bg-[var(--color-primary-light)] flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-primary" aria-hidden />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
