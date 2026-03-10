/**
 * КОНФИГУРАЦИЯ КЛИНИКИ
 * Измените этот файл для адаптации шаблона под вашу стоматологическую клинику.
 * Все текстовые слоты помечены TODO: replace with clinic data
 */

export const clinicConfig = {
  // Бренд
  name: "Стоматология «Премьер»",
  tagline: "Здоровые зубы — красивая улыбка на всю жизнь",
  logo: "/images/logo.svg",
  logoAlt: "Логотип стоматологической клиники",

  // Контакты
  phone: "+79001234567",
  phoneDisplay: "+7 (900) 123-45-67",
  email: "info@clinic.ru",
  address: "г. Москва, ул. Примерная, д. 1",
  city: "Москва",
  district: "Центральный район",
  metro: "м. Площадь Революции",
  workingHours: "Пн-Пт: 9:00-21:00, Сб-Вс: 10:00-18:00",

  // Соцсети и карты
  yandexMapsUrl: "https://yandex.ru/maps/",
  googleMapsUrl: "https://maps.google.com/",
  vkUrl: "https://vk.com/clinic",
  telegramUrl: "",
  yandexMapsEmbed: "",

  // Рейтинги
  prodoctorovUrl: "https://prodoctorov.ru/",
  yandexRating: 4.9,
  prodoctorovRating: 4.9,
  reviewsCount: 1200,

  // Аналитика
  yandexMetrikaId: "",
  googleAnalyticsId: "",

  // Цвета бренда (переопределяют дефолтные)
  colors: {
    primary: "#1A6B8A",
    primaryLight: "#E8F4F8",
    primaryDark: "#134D63",
    accent: "#F4A300",
    accentLight: "#FFF4E0",
  },

  // Ключевые факты для hero/trust bar
  facts: [
    { value: "20+", label: "лет работы" },
    { value: "15", label: "врачей" },
    { value: "50 000+", label: "пациентов" },
    { value: "5 лет", label: "гарантия" },
  ],

  // SEO
  seoCity: "Москва",
  defaultMetaDescription:
    "Стоматологическая клиника в Москве. Лечение зубов, имплантация, ортодонтия, детская стоматология. Запишитесь на приём онлайн.",

  // Юридическая информация
  legalName: "ООО «Премьер Дент»",
  inn: "7700000000",
  ogrn: "1187746000000",
  licenseNumber: "ЛО-77-01-000000",
  licenseScan: "/images/license.jpg",

  // Политика и документы
  privacyPolicyUrl: "/politika",
  offerUrl: "/oferta",

  // Навигация (мегаменю услуг)
  serviceCategories: [
    {
      id: "implants",
      name: "Имплантация",
      slug: "implantatsiya",
      services: [
        { name: "Имплантация зубов", slug: "implantatsiya-zubov" },
        { name: "Синус-лифтинг", slug: "sinus-lifting" },
      ],
    },
    {
      id: "ortho",
      name: "Ортодонтия",
      slug: "ortodontiya",
      services: [
        { name: "Брекеты", slug: "brekety" },
        { name: "Элайнеры", slug: "elaynery" },
      ],
    },
    {
      id: "therapy",
      name: "Лечение зубов",
      slug: "lechenie-zubov",
      services: [
        { name: "Лечение кариеса", slug: "lechenie-kariesa" },
        { name: "Лечение пульпита", slug: "lechenie-pulpita" },
      ],
    },
    {
      id: "kids",
      name: "Детская стоматология",
      slug: "detskaya-stomatologiya",
      services: [
        { name: "Профилактика", slug: "detskaya-profilaktika" },
        { name: "Лечение зубов детям", slug: "lechenie-zubov-detyam" },
      ],
    },
    {
      id: "prosthetics",
      name: "Протезирование",
      slug: "protezirovanie",
      services: [
        { name: "Коронки", slug: "koronki" },
        { name: "Съёмные протезы", slug: "semnye-protezy" },
      ],
    },
    {
      id: "surgery",
      name: "Хирургия",
      slug: "hirurgiya",
      services: [
        { name: "Удаление зубов", slug: "udalenie-zubov" },
        { name: "Пластика десны", slug: "plastika-desny" },
      ],
    },
  ],
} as const;

export type ClinicConfig = typeof clinicConfig;
