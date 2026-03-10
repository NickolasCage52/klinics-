import { notFound } from "next/navigation";
import Link from "next/link";
import { getCaseBySlug, casesData } from "@/data/cases";
import { Button } from "@/components/ui/Button";
import { clinicConfig } from "../../../../clinic.config";

export function generateStaticParams() {
  return casesData.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseItem = getCaseBySlug(slug);
  if (!caseItem) return {};
  return {
    title: `${caseItem.title} | Кейсы | ${clinicConfig.name}`,
    description: caseItem.result,
  };
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const caseItem = getCaseBySlug(slug);
  if (!caseItem) notFound();

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <nav className="text-sm text-muted mb-6" aria-label="Хлебные крошки">
          <Link href="/" className="hover:text-primary">Главная</Link>
          {" / "}
          <Link href="/keisy" className="hover:text-primary">Кейсы</Link>
          {" / "}
          <span className="text-foreground">{caseItem.title}</span>
        </nav>

        <h1 className="text-2xl font-bold text-foreground mb-6">
          {caseItem.title}
        </h1>

        <div className="aspect-video bg-surface-alt rounded-xl mb-8 flex items-center justify-center">
          Слот под фото до/после
        </div>

        <dl className="space-y-4 mb-8">
          <div>
            <dt className="text-sm text-muted">Диагноз</dt>
            <dd className="font-medium">{caseItem.diagnosis}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Решение</dt>
            <dd className="font-medium">{caseItem.solution}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Результат</dt>
            <dd className="font-medium">{caseItem.result}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Срок</dt>
            <dd>{caseItem.duration}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Врач</dt>
            <dd>{caseItem.doctor}</dd>
          </div>
        </dl>

        <Link href="/zapis">
          <Button>Записаться на приём</Button>
        </Link>
      </div>
    </div>
  );
}
