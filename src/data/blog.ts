/**
 * Данные блога — TODO: replace with clinic data / CMS
 */

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: number;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "kak-uhazhivat-za-zubami",
    title: "Как ухаживать за зубами после лечения",
    excerpt:
      "Рекомендации по уходу за полостью рта после стоматологических процедур.",
    content: "",
    author: "Иванов И.П.",
    date: "2024-01-15",
    readTime: 5,
  },
  {
    slug: "implantatsiya-pokazaniya",
    title: "Имплантация зубов: показания и противопоказания",
    excerpt:
      "Когда нужна имплантация и в каких случаях от неё лучше отказаться.",
    content: "",
    author: "Сидоров Д.В.",
    date: "2024-01-10",
    readTime: 7,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
