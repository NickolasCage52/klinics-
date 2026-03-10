import { DoctorCard } from "@/components/composites/DoctorCard";
import { doctors } from "@/data/doctors";

export const metadata = {
  title: "Врачи",
  description: "Наши специалисты — стоматологи с многолетним опытом",
};

export default function DoctorsPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-4">Наши врачи</h1>
        <p className="text-muted mb-12 max-w-2xl">
          Специалисты с опытом от 10 лет и регулярным повышением квалификации
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.slug} doctor={doctor} />
          ))}
        </div>
      </div>
    </div>
  );
}
