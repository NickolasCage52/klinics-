/**
 * Типы данных Mini App
 * Часть типов совместима с shared или расширяет данные сайта
 */

// ═══ КЛИНИКА И ФИЛИАЛЫ ═══
export interface Branch {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  email?: string;
  workingHours: WorkingHours[];
  location?: { lat: number; lng: number };
  doctorIds: string[];
  serviceIds: string[];
  metro?: string;
  isActive: boolean;
}

export interface WorkingHours {
  dayOfWeek: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  open: string;
  close: string;
  isClosed?: boolean;
}

// ═══ ВРАЧИ ═══
export interface Doctor {
  id: string;
  slug: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  specialization: string[];
  experience: number;
  photo?: string;
  bio?: string;
  education?: Education[];
  certificates?: string[];
  branchIds: string[];
  serviceIds: string[];
  rating?: number;
  reviewCount?: number;
  isActive: boolean;
}

export interface Education {
  institution: string;
  year: number;
  degree?: string;
}

// ═══ УСЛУГИ ═══
export interface Service {
  id: string;
  slug: string;
  name: string;
  category: ServiceCategory;
  description?: string;
  priceFrom?: number;
  priceTo?: number;
  duration: number;
  doctorIds: string[];
  branchIds: string[];
  isActive: boolean;
}

export type ServiceCategory =
  | "therapy"
  | "surgery"
  | "implants"
  | "orthodontics"
  | "prosthetics"
  | "children"
  | "whitening"
  | "diagnostics";

// ═══ РАСПИСАНИЕ И СЛОТЫ ═══
export interface TimeSlot {
  id: string;
  doctorId: string;
  branchId: string;
  date: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  serviceIds?: string[];
}

export interface Schedule {
  doctorId: string;
  branchId: string;
  dates: ScheduleDay[];
}

export interface ScheduleDay {
  date: string;
  hasAvailableSlots: boolean;
  slots?: TimeSlot[];
}

// ═══ ЗАПИСИ ═══
export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  serviceId: string;
  branchId: string;
  slotId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no_show";

// ═══ ПАЦИЕНТ ═══
export interface Patient {
  id: string;
  telegramId: number;
  firstName: string;
  lastName?: string;
  phone?: string;
  preferredBranchId?: string;
  favoriteDoctorIds?: string[];
  consentGiven: boolean;
  consentDate?: string;
  createdAt: string;
}

// ═══ BOOKING FLOW STATE ═══
export interface BookingState {
  step: BookingStep;
  branchId: string | null;
  serviceId: string | null;
  doctorId: string | null;
  slotId: string | null;
  date: string | null;
  time: string | null;
  notes?: string;
}

export type BookingStep =
  | "branch"
  | "service"
  | "doctor"
  | "slot"
  | "confirm"
  | "success";

// ═══ PROMO ═══
export interface Promo {
  id: string;
  slug: string;
  title: string;
  description: string;
  condition?: string;
  validUntil?: string;
  badge?: string;
  link: string;
}

// ═══ API RESPONSES ═══
export interface ApiResponse<T> {
  data: T;
  error?: string;
  meta?: { total?: number; page?: number; pageSize?: number };
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string>;
}
