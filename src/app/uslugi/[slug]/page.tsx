import { notFound } from "next/navigation";
import Link from "next/link";
import { Check } from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { getDoctorsByServiceSlug } from "@/data/doctors";
import { casesData } from "@/data/cases";
import { reviews } from "@/data/reviews";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { clinicConfig } from "../../../../clinic.config";
import { ServicePageSidebar } from "./ServicePageSidebar";
import { DoctorCard } from "@/components/composites/DoctorCard";
import { CaseCard } from "@/components/composites/CaseCard";
import { ReviewCard } from "@/components/composites/ReviewCard";
import { Shield } from "lucide-react";
import { ServicePageFaq } from "./ServicePageFaq";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.name} — ${clinicConfig.name} | Цена от ${new Intl.NumberFormat("ru-RU").format(service.priceFrom)} ₽`,
    description: `${service.shortDescription}. ${clinicConfig.seoCity}. Запишитесь на приём онлайн.`,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const formatPrice = (n: number) =>
    new Intl.NumberFormat("ru-RU").format(n);

  const breadcrumbItems = [
    { name: "Главная", url: "/" },
    { name: "Услуги", url: "/uslugi" },
    { name: service.name, url: `/uslugi/${service.slug}` },
  ];

  const serviceDoctors = getDoctorsByServiceSlug(slug);
  const serviceCases = casesData.filter(
    (c) => c.service.toLowerCase().includes(service.category.toLowerCase())
  );
  const serviceReviews = reviews.filter(
    (r) => r.service && r.service.toLowerCase().includes(service.name.toLowerCase())
  );
  const displayReviews = serviceReviews.length >= 2 ? serviceReviews.slice(0, 3) : reviews.slice(0, 3);
  const displayCases = serviceCases.length >= 2 ? serviceCases.slice(0, 3) : casesData.slice(0, 3);

  return (
    <div className="py-12 md:py-16 bg-background">
      <BreadcrumbSchema items={breadcrumbItems} />

      <div className="container mx-auto px-4">
        {/* Breadcrumbs */}
        <nav className="text-sm text-muted mb-8" aria-label="Хлебные крошки">
          <Link href="/" className="hover:text-primary">
            Главная
          </Link>
          {" / "}
          <Link href="/uslugi" className="hover:text-primary">
            Услуги
          </Link>
          {" / "}
          <span className="text-foreground">{service.name}</span>
        </nav>

        <div className="grid lg:grid-cols-[1fr_360px] gap-12">
          {/* Основная колонка */}
          <div>
            <h1 className="text-h1 font-bold text-foreground mb-4">
              {service.name}
            </h1>
            <p className="text-lg text-muted mb-8 leading-relaxed">
              {service.description}
            </p>

            {/* Что включает */}
            <section className="mb-12">
              <h2 className="text-h2 font-bold text-foreground mb-6">
                Что включает
              </h2>
              <ul className="space-y-3">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-primary" aria-hidden />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </section>

            {/* Кому подходит */}
            <section className="mb-12">
              <h2 className="text-h2 font-bold text-foreground mb-6">
                Кому подходит
              </h2>
              <ul className="space-y-3">
                {service.indications.map((i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-primary" aria-hidden />
                    </span>
                    {i}
                  </li>
                ))}
              </ul>
            </section>

            {/* Этапы лечения */}
            <section className="mb-12">
              <h2 className="text-h2 font-bold text-foreground mb-6">
                Этапы лечения
              </h2>
              <ol className="space-y-6">
                {service.steps.map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shrink-0">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{step.title}</p>
                      <p className="text-muted text-sm mt-0.5">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Стоимость */}
            <section className="mb-12">
              <h2 className="text-h2 font-bold text-foreground mb-6">
                Стоимость
              </h2>
              <div className="rounded-[var(--radius-lg)] border border-border overflow-hidden">
                <table className="w-full">
                  <tbody>
                    <tr className="border-b border-border hover:bg-surface/50 transition-colors">
                      <td className="py-4 px-4 font-medium">{service.name}</td>
                      <td className="py-4 px-4 text-right text-primary font-semibold">
                        от {formatPrice(service.priceFrom)} ₽
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Врачи по направлению */}
            {serviceDoctors.length > 0 && (
              <section className="mb-12">
                <h2 className="text-h2 font-bold text-foreground mb-6">
                  Наши врачи по этому направлению
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {serviceDoctors.slice(0, 3).map((doc) => (
                    <DoctorCard key={doc.slug} doctor={doc} />
                  ))}
                </div>
              </section>
            )}

            {/* Результаты до/после */}
            <section className="mb-12">
              <h2 className="text-h2 font-bold text-foreground mb-6">
                Результаты — до и после
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayCases.map((c) => (
                  <CaseCard key={c.slug} caseItem={c} />
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section className="mb-12">
              <h2 className="text-h2 font-bold text-foreground mb-6">
                Вопросы и ответы
              </h2>
              <ServicePageFaq />
            </section>

            {/* Отзывы по услуге */}
            <section className="mb-12">
              <h2 className="text-h2 font-bold text-foreground mb-6">
                Отзывы по этой услуге
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayReviews.map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
              </div>
            </section>

            {/* Гарантии */}
            <section className="mb-12">
              <h2 className="text-h2 font-bold text-foreground mb-6">
                Гарантии
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Гарантия на все работы от 2 до 5 лет",
                  "Фиксация гарантийных обязательств в договоре",
                  "Бесплатные контрольные осмотры в рамках гарантии",
                  "Качественные материалы и проверенные технологии",
                ].map((text, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-4 rounded-[var(--radius-md)] bg-surface border border-border"
                  >
                    <Shield className="w-5 h-5 text-primary shrink-0" aria-hidden />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* CTA блок */}
            <section className="rounded-[var(--radius-xl)] bg-primary/10 border border-primary/20 p-8 md:p-10 text-center">
              <h2 className="text-h2 font-bold text-foreground mb-4">
                Запишитесь прямо сейчас
              </h2>
              <p className="text-muted mb-6 max-w-lg mx-auto">
                Оставьте заявку — мы перезвоним в течение 15 минут и подберём удобное время
              </p>
              <ServicePageSidebar service={service} compact />
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <ServicePageSidebar service={service} />
          </aside>
        </div>
      </div>
    </div>
  );
}
