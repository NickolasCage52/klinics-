import { clinicConfig } from "../../../clinic.config";

export const metadata = {
  title: "О клинике",
  description: `О стоматологии ${clinicConfig.name}. Наша история, команда, оборудование и подход к лечению.`,
};

export default function AboutPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-6">О клинике</h1>
        <div className="prose prose-lg text-muted space-y-6">
          <p>
            {clinicConfig.name} — современная стоматологическая клиника в{" "}
            {clinicConfig.seoCity}. Мы оказываем полный спектр стоматологических
            услуг для взрослых и детей.
          </p>
          <p>
            {/* TODO: replace with clinic data */}
            Наша клиника работает более {clinicConfig.facts[0]?.value ?? "20"} лет.
            За это время мы помогли тысячам пациентов обрести здоровую улыбку.
          </p>
          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
            Наши принципы
          </h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Индивидуальный подход к каждому пациенту</li>
            <li>Использование современных материалов и оборудования</li>
            <li>Прозрачность в лечении и ценах</li>
            <li>Гарантия на все виды работ</li>
          </ul>
          <h2 className="text-xl font-semibold text-foreground mt-8 mb-4">
            Контакты
          </h2>
          <p>
            Адрес: {clinicConfig.address}
            <br />
            Метро: {clinicConfig.metro}
            <br />
            Телефон:{" "}
            <a
              href={`tel:${clinicConfig.phone}`}
              className="text-primary hover:underline"
            >
              {clinicConfig.phoneDisplay}
            </a>
            <br />
            Режим работы: {clinicConfig.workingHours}
          </p>
        </div>
      </div>
    </div>
  );
}
