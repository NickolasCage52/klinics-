import { ReviewCard } from "@/components/composites/ReviewCard";
import { reviews } from "@/data/reviews";
import { clinicConfig } from "../../../clinic.config";

export const metadata = {
  title: "Отзывы пациентов",
  description: `Отзывы о стоматологии ${clinicConfig.name}. Рейтинг ${clinicConfig.yandexRating} на основе ${clinicConfig.reviewsCount}+ отзывов.`,
};

export default function ReviewsPage() {
  const avgRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Отзывы пациентов
        </h1>
        <p className="text-muted mb-8 max-w-2xl">
          Нам важно ваше мнение. Читайте отзывы на Яндекс.Картах и ПроДокторов
        </p>

        <div className="flex items-center gap-4 mb-12 p-6 rounded-xl bg-surface border border-border">
          <span className="text-4xl font-bold text-primary">{avgRating}</span>
          <div>
            <p className="font-medium">Средний рейтинг</p>
            <p className="text-sm text-muted">
              на основе {reviews.length} отзывов на сайте
            </p>
            <div className="flex gap-4 mt-2">
              <a
                href={clinicConfig.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
              >
                Яндекс.Карты
              </a>
              <a
                href={clinicConfig.prodoctorovUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline"
              >
                ПроДокторов
              </a>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </div>
  );
}
