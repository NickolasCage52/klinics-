import { clinicConfig } from "../../../clinic.config";

export const metadata = {
  title: "Лицензии и документы",
  description: `Лицензия на осуществление медицинской деятельности ${clinicConfig.name}`,
};

export default function LicensesPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Лицензии и документы
        </h1>
        <p className="text-muted mb-12 max-w-2xl">
          Клиника осуществляет деятельность на основании лицензии Министерства
          здравоохранения
        </p>

        <div className="space-y-8 max-w-2xl">
          <div className="rounded-xl bg-surface border border-border p-6">
            <h2 className="font-semibold text-foreground mb-2">
              Лицензия на осуществление медицинской деятельности
            </h2>
            <p className="text-muted mb-4">
              Номер: {clinicConfig.licenseNumber}
            </p>
            <div className="aspect-[4/3] max-w-md bg-surface-alt rounded-lg flex items-center justify-center">
              {/* TODO: replace with real license scan */}
              Слот под скан лицензии
            </div>
          </div>

          <div className="rounded-xl bg-surface border border-border p-6">
            <h2 className="font-semibold text-foreground mb-4">
              Реквизиты организации
            </h2>
            <dl className="space-y-2 text-muted">
              <div>
                <dt className="text-foreground font-medium">Юридическое лицо</dt>
                <dd>{clinicConfig.legalName}</dd>
              </div>
              <div>
                <dt className="text-foreground font-medium">ИНН</dt>
                <dd>{clinicConfig.inn}</dd>
              </div>
              <div>
                <dt className="text-foreground font-medium">ОГРН</dt>
                <dd>{clinicConfig.ogrn}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
