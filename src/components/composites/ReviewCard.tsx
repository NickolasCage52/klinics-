import { Star } from "lucide-react";
import type { Review } from "@/data/reviews";

interface ReviewCardProps {
  review: Review;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n.charAt(0))
    .join("")
    .toUpperCase();
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="rounded-[var(--radius-lg)] bg-background p-6 shadow-card min-w-[300px] max-w-[380px] flex-shrink-0 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
            {getInitials(review.author)}
          </div>
          <span className="font-medium text-foreground">{review.author}</span>
        </div>
        <time className="text-sm text-muted" dateTime={review.date}>
          {formatDate(review.date)}
        </time>
      </div>
      <div className="flex gap-0.5 mb-3" aria-label={`Рейтинг: ${review.rating} из 5`}>
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i <= review.rating ? "fill-amber-500 text-amber-500" : "fill-gray-200 text-gray-200"
            }`}
            aria-hidden
          />
        ))}
      </div>
      <p className="text-[15px] text-foreground leading-relaxed line-clamp-4 flex-1">
        {review.text}
      </p>
      {review.service && (
        <span className="inline-block mt-4 px-2.5 py-1 rounded-full text-xs bg-surface text-muted w-fit">
          {review.service}
        </span>
      )}
    </div>
  );
}
