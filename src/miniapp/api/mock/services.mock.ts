import type { Service } from "../../types";

export const mockServices: Service[] = [
  { id: "svc-1", slug: "lechenie-kariesa", name: "Лечение кариеса", category: "therapy", duration: 60, priceFrom: 3500, doctorIds: ["doc-1", "doc-6"], branchIds: ["branch-1", "branch-2"], isActive: true },
  { id: "svc-2", slug: "lechenie-pulpita", name: "Лечение пульпита", category: "therapy", duration: 90, priceFrom: 8500, doctorIds: ["doc-1"], branchIds: ["branch-1", "branch-2"], isActive: true },
  { id: "svc-3", slug: "prof-gigiena", name: "Профессиональная гигиена", category: "therapy", duration: 60, priceFrom: 4500, doctorIds: ["doc-1", "doc-6"], branchIds: ["branch-1", "branch-2"], isActive: true },
  { id: "svc-4", slug: "udalenie-zubov", name: "Удаление зубов", category: "surgery", duration: 45, priceFrom: 2500, doctorIds: ["doc-2", "doc-8"], branchIds: ["branch-1", "branch-2"], isActive: true },
  { id: "svc-5", slug: "udalenie-zuba-mudrosti", name: "Удаление зуба мудрости", category: "surgery", duration: 60, priceFrom: 4500, doctorIds: ["doc-2", "doc-8"], branchIds: ["branch-1"], isActive: true },
  { id: "svc-6", slug: "plastika-desny", name: "Пластика десны", category: "surgery", duration: 90, priceFrom: 15000, doctorIds: ["doc-2"], branchIds: ["branch-1"], isActive: true },
  { id: "svc-7", slug: "brekety", name: "Брекеты", category: "orthodontics", duration: 60, priceFrom: 35000, doctorIds: ["doc-3"], branchIds: ["branch-1", "branch-2"], isActive: true },
  { id: "svc-8", slug: "elaynery", name: "Элайнеры", category: "orthodontics", duration: 45, priceFrom: 120000, doctorIds: ["doc-3"], branchIds: ["branch-1", "branch-2"], isActive: true },
  { id: "svc-9", slug: "implantatsiya-zubov", name: "Имплантация зубов", category: "implants", duration: 120, priceFrom: 45000, doctorIds: ["doc-4", "doc-7", "doc-8"], branchIds: ["branch-1", "branch-2"], isActive: true },
  { id: "svc-10", slug: "sinus-lifting", name: "Синус-лифтинг", category: "implants", duration: 90, priceFrom: 35000, doctorIds: ["doc-4", "doc-8"], branchIds: ["branch-1", "branch-2"], isActive: true },
  { id: "svc-11", slug: "koronki", name: "Коронки", category: "prosthetics", duration: 90, priceFrom: 15000, doctorIds: ["doc-4"], branchIds: ["branch-1"], isActive: true },
  { id: "svc-12", slug: "detskaya-stomatologiya", name: "Детская стоматология", category: "children", duration: 45, priceFrom: 2500, doctorIds: ["doc-5"], branchIds: ["branch-1", "branch-2"], isActive: true },
  { id: "svc-13", slug: "detskaya-profilaktika", name: "Детская профилактика", category: "children", duration: 30, priceFrom: 1500, doctorIds: ["doc-5"], branchIds: ["branch-1", "branch-2"], isActive: true },
  { id: "svc-14", slug: "geremetizatsiya-fissur", name: "Герметизация фиссур", category: "children", duration: 30, priceFrom: 1200, doctorIds: ["doc-5"], branchIds: ["branch-1", "branch-2"], isActive: true },
  { id: "svc-15", slug: "otbelivanie", name: "Отбеливание зубов", category: "whitening", duration: 90, priceFrom: 12000, doctorIds: ["doc-6"], branchIds: ["branch-2"], isActive: true },
  { id: "svc-16", slug: "lechenie-desen", name: "Лечение дёсен", category: "diagnostics", duration: 60, priceFrom: 3500, doctorIds: ["doc-7"], branchIds: ["branch-1"], isActive: true },
  { id: "svc-17", slug: "konsultatsiya", name: "Консультация", category: "diagnostics", duration: 30, priceFrom: 0, doctorIds: ["doc-1", "doc-2", "doc-3", "doc-4", "doc-5", "doc-6", "doc-7", "doc-8"], branchIds: ["branch-1", "branch-2"], isActive: true },
];
