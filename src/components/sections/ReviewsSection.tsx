"use client";

import Link from "next/link";
import { Star, ExternalLink } from "lucide-react";
import { ReviewCard } from "@/components/composites/ReviewCard";
import { Button } from "@/components/ui/Button";
import { reviews } from "@/data/reviews";
import { clinicConfig } from "../../../clinic.config";

export function ReviewsSection() {
  const avgRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <section className="py-12 md:py-20 bg-background">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <h2 className="text-h2 font-bold text-foreground mb-2">
              Отзывы пациентов
            </h2>
            <p className="text-muted">
              Читайте отзывы на платформах и нашем сайте
            </p>
          </div>
          {/* Агрегированный рейтинг */}
          <div className="flex items-center gap-4">
            <div className="flex items-baseline gap-2">
              <span className="text-4xl md:text-5xl font-bold text-foreground">
                {avgRating}
              </span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i <= Math.floor(parseFloat(avgRating))
                        ? "fill-amber-500 text-amber-500"
                        : "fill-gray-200 text-gray-200"
                    }`}
                    aria-hidden
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-muted">
              на основе {clinicConfig.reviewsCount}+ отзывов
            </p>
            <div className="flex gap-2">
              <a
                href={clinicConfig.yandexMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary hover:underline flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
              >
                Яндекс <ExternalLink className="w-3 h-3 shrink-0" aria-hidden />
              </a>
              <a
                href={clinicConfig.prodoctorovUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary hover:underline flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
              >
                ПроДокторов <ExternalLink className="w-3 h-3" aria-hidden />
              </a>
            </div>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          {reviews.map((review) => (
            <div key={review.id} className="snap-center flex-shrink-0">
              <ReviewCard review={review} />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/otzyvy">
            <Button variant="outline" size="lg">
              Все отзывы →
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
