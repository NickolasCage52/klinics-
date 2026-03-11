/**
 * Конфигурация Mini App под конкретную клинику.
 * Адаптируйте при внедрении под другую клинику.
 */

export const clinicMiniAppConfig = {
  // Основное
  name: "Стоматология «Премьер»",
  tagline: "Запишитесь к врачу прямо сейчас",
  logo: "/images/logo.svg",

  // Контакты
  phone: "+7 (900) 123-45-67",
  email: "info@clinic.ru",
  // Trust block
  yearsInOperation: 15,
  doctorCount: 8,
  rating: "4.9",
  reviewCount: 500,

  // Telegram Bot
  botUsername: process.env.NEXT_PUBLIC_BOT_USERNAME ?? "@clinic_bot",

  // Функциональность
  features: {
    hasMultipleBranches: true,
    hasUrgentBooking: true,
    hasPromo: true,
    hasReviews: false,
    hasOnlinePayment: false,
  },

  // Аналитика
  yandexMetrikaId: process.env.NEXT_PUBLIC_METRIKA_ID ?? "",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL ?? "",

  // Юридическое
  privacyPolicyUrl: "/politika",
  offerUrl: "/oferta",
  licenseNumber: "ЛО-77-01-000000",
  legalName: "ООО «Премьер Дент»",
  inn: "7700000000",
  ogrn: "1187746000000",
} as const;

export type ClinicMiniAppConfig = typeof clinicMiniAppConfig;
