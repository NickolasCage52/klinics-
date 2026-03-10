import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getDoctorBySlug, doctors } from "@/data/doctors";
import { Button } from "@/components/ui/Button";
import { clinicConfig } from "../../../../clinic.config";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) return {};
  return {
    title: `${doctor.name} | Врачи | ${clinicConfig.name}`,
    description: `${doctor.position}, опыт ${doctor.experience} лет`,
  };
}

export default async function DoctorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);
  if (!doctor) notFound();

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <nav className="text-sm text-muted mb-6" aria-label="Хлебные крошки">
          <Link href="/" className="hover:text-primary">Главная</Link>
          {" / "}
          <Link href="/vrachi" className="hover:text-primary">Врачи</Link>
          {" / "}
          <span className="text-foreground">{doctor.name}</span>
        </nav>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="flex flex-col sm:flex-row gap-6 mb-8">
              <div className="w-48 h-64 rounded-xl bg-surface-alt flex items-center justify-center shrink-0">
                {doctor.image ? (
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    width={192}
                    height={256}
                    className="rounded-xl object-cover"
                  />
                ) : (
                  <span className="text-4xl text-muted">
                    {doctor.name.charAt(0)}
                  </span>
                )}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  {doctor.name}
                </h1>
                <p className="text-primary font-medium mb-2">
                  {doctor.position}
                </p>
                <p className="text-muted text-sm mb-4">
                  Опыт: {doctor.experience}{" "}
                  {doctor.experience === 1 ? "год" : "лет"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {doctor.specialization.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-1 rounded bg-primary/10 text-primary text-sm"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <section className="mb-10">
              <h2 className="text-xl font-semibold mb-4">Образование</h2>
              <ul className="space-y-2">
                {doctor.education.map((e) => (
                  <li key={e} className="text-muted">
                    {e}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-10">
              <h2 className="text-xl font-semibold mb-4">Расписание</h2>
              <div className="space-y-2">
                {doctor.schedule.map((s, i) => (
                  <p key={i} className="text-muted">
                    {s.day}: {s.time}
                  </p>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-24 rounded-xl bg-surface border border-border p-6">
              <Link href="/zapis">
                <Button fullWidth size="lg">
                  Записаться к врачу
                </Button>
              </Link>
              <a
                href={`tel:${clinicConfig.phone}`}
                className="block mt-4 text-center text-primary font-medium hover:underline"
              >
                {clinicConfig.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
