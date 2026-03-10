/**
 * Данные акций — TODO: replace with clinic data
 */

export interface Promotion {
  slug: string;
  title: string;
  description: string;
  condition: string;
  validUntil?: string;
  badge?: "Горячее предложение" | "Новинка" | "До конца месяца";
  ctaText?: string;
  link: string;
}

export const promotions: Promotion[] = [
  {
    slug: "consult-free",
    title: "Бесплатная консультация",
    description: "Первичный осмотр и составление плана лечения — бесплатно",
    condition: "При записи через сайт",
    badge: "Горячее предложение",
    ctaText: "Записаться",
    link: "/zapis",
  },
  {
    slug: "implant-discount",
    title: "Имплант + коронка",
    description: "Имплантация зуба под ключ по специальной цене",
    condition: "от 94 800 ₽",
    validUntil: "2024-03-31",
    badge: "До конца месяца",
    ctaText: "Подробнее",
    link: "/uslugi/implantatsiya-zubov",
  },
  {
    slug: "kids-checkup",
    title: "Детский осмотр бесплатно",
    description: "Профилактический осмотр для детей до 7 лет",
    condition: "При первом посещении",
    ctaText: "Записаться",
    link: "/zapis?service=kids",
  },
  {
    slug: "complex-clean",
    title: "Комплексная чистка со скидкой 10%",
    description: "Профессиональная гигиена полости рта",
    condition: "При записи до конца месяца",
    badge: "До конца месяца",
    ctaText: "Записаться",
    link: "/zapis",
  },
];
