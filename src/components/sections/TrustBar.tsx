import Link from "next/link";
import { clinicConfig } from "../../../clinic.config";

const factsWithRating = [
  ...clinicConfig.facts,
  { value: `${clinicConfig.yandexRating}★`, label: "средний рейтинг" },
];

export function TrustBar() {
  return (
    <section
      className="py-6 bg-surface border-y border-border"
      data-testid="trust-bar"
    >
      <div className="container mx-auto">
        <div className="flex flex-wrap justify-center items-stretch gap-0">
          {factsWithRating.map((fact, index) => (
            <div key={fact.label} className="flex items-center">
              {index > 0 && (
                <div
                  className="hidden sm:block w-px h-12 mx-4 md:mx-6 bg-border shrink-0"
                  aria-hidden
                />
              )}
              <div className="py-2 px-4 md:px-6 text-center min-w-[100px]">
                <p className="text-2xl md:text-3xl font-bold text-primary leading-tight">
                  {fact.value}
                </p>
                <p className="text-sm text-muted mt-0.5">{fact.label}</p>
              </div>
            </div>
          ))}
          {clinicConfig.licenseNumber && (
            <>
              <div
                className="hidden sm:block w-px h-12 mx-4 md:mx-6 bg-border shrink-0"
                aria-hidden
              />
              <div className="py-2 px-4 md:px-6 text-center">
                <p className="text-sm font-semibold text-foreground">Лицензия №</p>
                <p className="text-sm text-muted mt-0.5">
                  <Link href="/licenzii" className="text-primary hover:underline">
                    {clinicConfig.licenseNumber}
                  </Link>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
