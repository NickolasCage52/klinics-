export const metadata = {
  title: "Публичная оферта",
  description: "Условия оказания стоматологических услуг",
};

export default function OfferPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          Публичная оферта
        </h1>
        <div className="prose prose-lg text-muted space-y-6">
          <p>
            Настоящий документ является публичной офертой на оказание
            стоматологических услуг.
          </p>
          <p>
            Акцептом оферты является осуществление пациентом действий по записи
            на приём, оставлению заявки, посещению клиники.
          </p>
          <p>
            Стоимость услуг указывается в прайс-листе клиники. Окончательная
            стоимость определяется после осмотра.
          </p>
        </div>
      </div>
    </div>
  );
}
