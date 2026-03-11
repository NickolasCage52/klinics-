import type { Branch } from "../../types";

export const mockBranches: Branch[] = [
  {
    id: "branch-1",
    name: "Центральный филиал",
    address: "г. Москва, ул. Примерная, д. 1",
    city: "Москва",
    phone: "+7 (900) 123-45-67",
    email: "info@clinic.ru",
    metro: "м. Площадь Революции",
    doctorIds: ["doc-1", "doc-2", "doc-3", "doc-4", "doc-5", "doc-7", "doc-8"],
    serviceIds: [
      "svc-1", "svc-2", "svc-3", "svc-4", "svc-5", "svc-6", "svc-7", "svc-8",
      "svc-9", "svc-10", "svc-11", "svc-12", "svc-13", "svc-14", "svc-15",
      "svc-16", "svc-17",
    ],
    workingHours: [
      { dayOfWeek: 0, open: "10:00", close: "18:00" },
      { dayOfWeek: 1, open: "09:00", close: "21:00" },
      { dayOfWeek: 2, open: "09:00", close: "21:00" },
      { dayOfWeek: 3, open: "09:00", close: "21:00" },
      { dayOfWeek: 4, open: "09:00", close: "21:00" },
      { dayOfWeek: 5, open: "09:00", close: "21:00" },
      { dayOfWeek: 6, open: "10:00", close: "18:00" },
    ],
    isActive: true,
  },
  {
    id: "branch-2",
    name: "Северный филиал",
    address: "г. Москва, пр. Северный, д. 15",
    city: "Москва",
    phone: "+7 (900) 123-45-68",
    metro: "м. Речной вокзал",
    doctorIds: ["doc-1", "doc-3", "doc-5", "doc-6", "doc-8"],
    serviceIds: [
      "svc-1", "svc-2", "svc-7", "svc-8", "svc-9", "svc-10",
      "svc-12", "svc-13", "svc-14", "svc-15",
    ],
    workingHours: [
      { dayOfWeek: 0, open: "10:00", close: "18:00", isClosed: false },
      { dayOfWeek: 1, open: "09:00", close: "20:00" },
      { dayOfWeek: 2, open: "09:00", close: "20:00" },
      { dayOfWeek: 3, open: "09:00", close: "20:00" },
      { dayOfWeek: 4, open: "09:00", close: "20:00" },
      { dayOfWeek: 5, open: "09:00", close: "20:00" },
      { dayOfWeek: 6, open: "10:00", close: "18:00" },
    ],
    isActive: true,
  },
];
