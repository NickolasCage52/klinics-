import { notFound } from "next/navigation";
import Link from "next/link";
import { getPostBySlug, blogPosts } from "@/data/blog";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4 max-w-3xl">
        <nav className="text-sm text-muted mb-6" aria-label="Хлебные крошки">
          <Link href="/" className="hover:text-primary">Главная</Link>
          {" / "}
          <Link href="/blog" className="hover:text-primary">Блог</Link>
          {" / "}
          <span className="text-foreground">{post.title}</span>
        </nav>

        <article>
          <h1 className="text-3xl font-bold text-foreground mb-4">
            {post.title}
          </h1>
          <p className="text-muted mb-8">
            {post.author} • {formatDate(post.date)} • {post.readTime} мин чтения
          </p>

          <div className="prose prose-lg text-foreground max-w-none">
            {post.content ? (
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            ) : (
              <p className="text-muted">Содержание статьи — TODO: добавить контент</p>
            )}
          </div>
        </article>

        <Link href="/blog" className="inline-block mt-8 text-primary hover:underline">
          ← Все статьи
        </Link>
      </div>
    </div>
  );
}
