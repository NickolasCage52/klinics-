/**
 * Данные врачей — TODO: replace with clinic data
 */

export interface Doctor {
  slug: string;
  name: string;
  position: string;
  specialization: string[];
  experience: number;
  education: string[];
  certificates?: string[];
  image?: string;
  services: string[];
  schedule: { day: string; time: string }[];
}

export const doctors: Doctor[] = [
  {
    slug: "ivanov-ivan",
    name: "Иванов Иван Петрович",
    position: "Главный врач, стоматолог-терапевт",
    specialization: ["Терапия", "Эндодонтия"],
    experience: 18,
    education: [
      "МГМСУ им. А.И. Евдокимова, 2006",
      "Повышение квалификации по эндодонтии, 2018",
    ],
    services: ["lechenie-kariesa", "lechenie-pulpita"],
    schedule: [
      { day: "Пн, Ср, Пт", time: "9:00 — 18:00" },
      { day: "Вт, Чт", time: "14:00 — 21:00" },
    ],
  },
  {
    slug: "petrova-anna",
    name: "Петрова Анна Сергеевна",
    position: "Стоматолог-ортодонт",
    specialization: ["Ортодонтия"],
    experience: 12,
    education: [
      "МГМСУ им. А.И. Евдокимова, 2012",
      "Сертификат Invisalign, 2019",
    ],
    services: ["brekety", "elaynery"],
    schedule: [
      { day: "Вт, Чт", time: "10:00 — 19:00" },
      { day: "Сб", time: "10:00 — 15:00" },
    ],
  },
  {
    slug: "sidorov-dmitry",
    name: "Сидоров Дмитрий Викторович",
    position: "Стоматолог-имплантолог",
    specialization: ["Имплантация", "Хирургия"],
    experience: 15,
    education: [
      "МГМСУ им. А.И. Евдокимова, 2009",
      "Курсы Straumann, Nobel Biocare",
    ],
    services: ["implantatsiya-zubov", "udalenie-zubov"],
    schedule: [
      { day: "Пн, Ср", time: "9:00 — 18:00" },
      { day: "Пт", time: "10:00 — 16:00" },
    ],
  },
  {
    slug: "kozlovа-elena",
    name: "Козлова Елена Игоревна",
    position: "Стоматолог-терапевт, детский стоматолог",
    specialization: ["Детская стоматология", "Терапия"],
    experience: 10,
    education: [
      "МГМСУ им. А.И. Евдокимова, 2014",
      "Специализация по детской стоматологии, 2016",
    ],
    services: ["detskaya-stomatologiya", "lechenie-kariesa"],
    schedule: [
      { day: "Пн-Пт", time: "10:00 — 19:00" },
      { day: "Сб", time: "10:00 — 14:00" },
    ],
  },
];

export function getDoctorBySlug(slug: string): Doctor | undefined {
  return doctors.find((d) => d.slug === slug);
}

export function getDoctorsByServiceSlug(serviceSlug: string): Doctor[] {
  return doctors.filter((d) => d.services.includes(serviceSlug));
}
