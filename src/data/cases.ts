/**
 * Данные кейсов до/после — TODO: replace with clinic data
 */

export interface CaseItem {
  slug: string;
  title: string;
  diagnosis: string;
  solution: string;
  result: string;
  duration: string;
  doctor: string;
  service: string;
  beforeImage?: string;
  afterImage?: string;
}

export const casesData: CaseItem[] = [
  {
    slug: "implant-peredniy-zub",
    title: "Восстановление переднего зуба",
    diagnosis: "Потеря зуба вследствие травмы",
    solution: "Установка импланта и циркониевой коронки",
    result: "Полное восстановление эстетики и функции",
    duration: "4 месяца",
    doctor: "Сидоров Д.В.",
    service: "Имплантация",
  },
  {
    slug: "brekety-anomalii-prikusa",
    title: "Исправление прикуса брекетами",
    diagnosis: "Глубокий прикус, скученность",
    solution: "Лечение на металлических брекетах 18 месяцев",
    result: "Ровные зубы, правильный прикус",
    duration: "18 месяцев",
    doctor: "Петрова А.С.",
    service: "Ортодонтия",
  },
  {
    slug: "viniry-4-zuba",
    title: "Виниры на 4 верхних зуба",
    diagnosis: "Щели между зубами, неровный край",
    solution: "4 керамических винира E-max",
    result: "Идеальная улыбка",
    duration: "2 недели",
    doctor: "Иванов И.П.",
    service: "Эстетика",
  },
  {
    slug: "lechenie-kariesa-mnogochislenniy",
    title: "Множественный кариес",
    diagnosis: "Кариес 6 зубов",
    solution: "Комплексное лечение под микроскопом",
    result: "Все зубы сохранены, пломбы незаметны",
    duration: "4 визита",
    doctor: "Иванов И.П.",
    service: "Терапия",
  },
];

export function getCaseBySlug(slug: string): CaseItem | undefined {
  return casesData.find((c) => c.slug === slug);
}
