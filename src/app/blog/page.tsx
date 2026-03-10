import Link from "next/link";
import { blogPosts } from "@/data/blog";

export const metadata = {
  title: "Блог",
  description: "Статьи о стоматологии и здоровье зубов",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-foreground mb-4">Блог</h1>
        <p className="text-muted mb-12 max-w-2xl">
          Полезные статьи о стоматологии и здоровье полости рта
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-xl bg-surface border border-border p-6 hover:shadow-card-hover transition-shadow block"
            >
              <h2 className="font-semibold text-foreground mb-2">
                {post.title}
              </h2>
              <p className="text-muted text-sm mb-4">{post.excerpt}</p>
              <p className="text-xs text-muted">
                {formatDate(post.date)} • {post.readTime} мин
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
