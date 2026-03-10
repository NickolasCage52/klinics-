import { MapPin, Phone, Clock } from "lucide-react";
import { clinicConfig } from "../../../clinic.config";

export function MapSection() {
  return (
    <section className="py-12 md:py-20 bg-surface">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-h2 font-bold text-foreground mb-6">
              Контакты
            </h2>
            <div className="space-y-4">
              <div className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
                <div>
                  <p className="font-medium text-foreground">{clinicConfig.address}</p>
                  <p className="text-muted text-sm">{clinicConfig.metro}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
                <a
                  href={`tel:${clinicConfig.phone}`}
                  className="text-foreground hover:text-primary font-medium"
                >
                  {clinicConfig.phoneDisplay}
                </a>
              </div>
              <div className="flex gap-3">
                <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
                <p className="text-muted">{clinicConfig.workingHours}</p>
              </div>
            </div>
            <div className="mt-6 flex gap-4">
              <a
                href={clinicConfig.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:underline"
              >
                Открыть в Яндекс.Картах
              </a>
              <a
                href={clinicConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:underline"
              >
                Открыть в Google Maps
              </a>
            </div>
          </div>
          <div className="aspect-video bg-surface-alt rounded-xl overflow-hidden">
            {clinicConfig.yandexMapsEmbed ? (
              <div
                className="w-full h-full"
                dangerouslySetInnerHTML={{
                  __html: clinicConfig.yandexMapsEmbed,
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted">
                Слот под карту Яндекс
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
