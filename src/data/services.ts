/**
 * Данные услуг — TODO: replace with clinic data
 */

export interface Service {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  shortDescription: string;
  priceFrom: number;
  image?: string;
  features: string[];
  indications: string[];
  steps: { title: string; description: string }[];
}

export const services: Service[] = [
  {
    slug: "implantatsiya-zubov",
    name: "Имплантация зубов",
    category: "Имплантация",
    categorySlug: "implantatsiya",
    description:
      "Современная имплантация зубов с использованием швейцарских имплантов. Пожизненная гарантия на имплант.",
    shortDescription: "Восстановление зубов имплантами премиум-класса",
    priceFrom: 45000,
    features: [
      "Консультация и диагностика",
      "3D-планирование",
      "Имплант премиум-класса",
      "Контрольные осмотры",
    ],
    indications: [
      "Отсутствие одного или нескольких зубов",
      "Нежелание обтачивать соседние зубы",
      "Потребность в надёжной конструкции",
    ],
    steps: [
      { title: "Диагностика", description: "КТ, план лечения" },
      { title: "Установка", description: "Имплантация под анестезией" },
      { title: "Остеоинтеграция", description: "3-6 месяцев" },
      { title: "Установка коронки", description: "Финишный этап" },
    ],
  },
  {
    slug: "lechenie-kariesa",
    name: "Лечение кариеса",
    category: "Лечение зубов",
    categorySlug: "lechenie-zubov",
    description:
      "Лечение кариеса с применением современных материалов и микроскопа для точности.",
    shortDescription: "Безболезненное лечение кариеса",
    priceFrom: 3500,
    features: [
      "Анестезия по протоколу",
      "Микроскоп при необходимости",
      "Светоотверждаемые материалы",
      "Гарантия на пломбу",
    ],
    indications: [
      "Начальная стадия кариеса",
      "Средний и глубокий кариес",
      "Профилактика осложнений",
    ],
    steps: [
      { title: "Осмотр", description: "Диагностика и план" },
      { title: "Анестезия", description: "Комфортное лечение" },
      { title: "Препарирование", description: "Удаление поражённых тканей" },
      { title: "Пломбирование", description: "Установка пломбы" },
    ],
  },
  {
    slug: "brekety",
    name: "Брекеты",
    category: "Ортодонтия",
    categorySlug: "ortodontiya",
    description:
      "Исправление прикуса брекет-системами. Металлические, керамические, сапфировые.",
    shortDescription: "Коррекция прикуса брекет-системами",
    priceFrom: 35000,
    features: [
      "Все виды брекетов",
      "Индивидуальный план",
      "Контроль каждые 6-8 недель",
      "Ретейнеры включены",
    ],
    indications: [
      "Неправильный прикус",
      "Скученность зубов",
      "Щели между зубами",
      "Асимметрия",
    ],
    steps: [
      { title: "Диагностика", description: "Слепки, КТ, план" },
      { title: "Установка", description: "Фиксация брекетов" },
      { title: "Коррекция", description: "Регулярные визиты" },
      { title: "Снятие и ретенция", description: "Фиксация результата" },
    ],
  },
  {
    slug: "detskaya-stomatologiya",
    name: "Детская стоматология",
    category: "Детская стоматология",
    categorySlug: "detskaya-stomatologiya",
    description:
      "Безопасное и комфортное лечение зубов у детей. Адаптация, лечение во сне при необходимости.",
    shortDescription: "Лечение зубов у детей без страха",
    priceFrom: 2500,
    features: [
      "Детские врачи",
      "Игровая зона",
      "Седация при необходимости",
      "Герметизация фиссур",
    ],
    indications: [
      "Кариес молочных зубов",
      "Профилактика",
      "Исправление прикуса у детей",
      "Травмы зубов",
    ],
    steps: [
      { title: "Знакомство", description: "Адаптация ребёнка" },
      { title: "Осмотр", description: "Диагностика" },
      { title: "Лечение", description: "Комфортная процедура" },
      { title: "Профилактика", description: "Рекомендации" },
    ],
  },
  {
    slug: "otbelivanie",
    name: "Отбеливание зубов",
    category: "Эстетика",
    categorySlug: "estetika",
    description:
      "Профессиональное отбеливание Zoom 4 или домашнее отбеливание. Безопасно для эмали.",
    shortDescription: "Осветление зубов на 5-10 тонов",
    priceFrom: 12000,
    features: [
      "Система Zoom 4",
      "Защита дёсен",
      "Реминерализация после",
      "Гарантия результата",
    ],
    indications: [
      "Жёлтые зубы",
      "Пятна от пищи и напитков",
      "Возрастные изменения",
      "Желание белой улыбки",
    ],
    steps: [
      { title: "Осмотр", description: "Оценка эмали" },
      { title: "Гигиена", description: "Чистка перед отбеливанием" },
      { title: "Отбеливание", description: "Процедура 60-90 мин" },
      { title: "Уход", description: "Рекомендации по поддержанию" },
    ],
  },
  {
    slug: "udalenie-zubov",
    name: "Удаление зубов",
    category: "Хирургия",
    categorySlug: "hirurgiya",
    description:
      "Атравматичное удаление зубов, в том числе зубов мудрости. Без боли и стресса.",
    shortDescription: "Безболезненное удаление зубов",
    priceFrom: 2500,
    features: [
      "Современная анестезия",
      "Атравматичная техника",
      "Сложное удаление",
      "Рекомендации по заживлению",
    ],
    indications: [
      "Зубы мудрости",
      "Неподдающиеся лечению зубы",
      "Ретинированные зубы",
      "Периостит, абсцесс",
    ],
    steps: [
      { title: "Диагностика", description: "КТ при необходимости" },
      { title: "Анестезия", description: "Полное обезболивание" },
      { title: "Удаление", description: "Атравматичная техника" },
      { title: "Контроль", description: "Заживление и рекомендации" },
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getServicesByCategory(categorySlug: string): Service[] {
  return services.filter((s) => s.categorySlug === categorySlug);
}

export const serviceCategories = [
  { slug: "all", name: "Все" },
  { slug: "implantatsiya", name: "Имплантация" },
  { slug: "lechenie-zubov", name: "Лечение" },
  { slug: "ortodontiya", name: "Ортодонтия" },
  { slug: "detskaya-stomatologiya", name: "Детям" },
  { slug: "hirurgiya", name: "Хирургия" },
  { slug: "estetika", name: "Эстетика" },
] as const;
