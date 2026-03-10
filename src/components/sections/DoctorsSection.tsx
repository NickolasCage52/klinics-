import Link from "next/link";
import { DoctorCard } from "@/components/composites/DoctorCard";
import { Button } from "@/components/ui/Button";
import { doctors } from "@/data/doctors";

export function DoctorsSection() {
  const featuredDoctors = doctors.slice(0, 4);

  return (
    <section className="py-12 md:py-20 bg-surface">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-h2 font-bold text-foreground mb-4">
            Врачи, которым доверяют
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            Специалисты с многолетним опытом и регулярным повышением квалификации
          </p>
        </div>

        {/* Desktop: grid 4 карточки */}
        <div
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 doctors-grid"
          data-section="doctors"
        >
          {featuredDoctors.map((doctor) => (
            <DoctorCard key={doctor.slug} doctor={doctor} />
          ))}
        </div>

        {/* Mobile: горизонтальный snap-scroll */}
        <div className="md:hidden flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          {featuredDoctors.map((doctor) => (
            <div
              key={doctor.slug}
              className="snap-center flex-shrink-0 w-[75vw] max-w-[320px]"
            >
              <DoctorCard doctor={doctor} />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/vrachi">
            <Button variant="outline" size="lg">
              Все врачи →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
