import { mockDelay } from "./mockDelay";
import { mockDoctors } from "./doctors.mock";
import { mockBranches } from "./branches.mock";
import { mockServices } from "./services.mock";
import { getSlotsForDate, getAvailableDates, getNearestSlots } from "./slots.mock";
import { getMockAppointmentsForPatient } from "./appointments.mock";
import type { ApiResponse } from "../../types";

const MOCK_ERROR_CHANCE = 0.1;

async function withMockBehavior<T>(fn: () => Promise<T>): Promise<ApiResponse<T>> {
  await mockDelay(200 + Math.random() * 300);

  if (Math.random() < MOCK_ERROR_CHANCE) {
    return { data: {} as T, error: "Временная ошибка. Попробуйте снова." };
  }

  try {
    const data = await fn();
    return { data };
  } catch (e) {
    return {
      data: {} as T,
      error: e instanceof Error ? e.message : "Неизвестная ошибка",
    };
  }
}

export const mockApi = {
  branches: {
    getAll: () =>
      withMockBehavior(async () => mockBranches.filter((b) => b.isActive)),
    getById: (id: string) =>
      withMockBehavior(async () => {
        const b = mockBranches.find((x) => x.id === id);
        if (!b) throw new Error("Филиал не найден");
        return b;
      }),
  },

  doctors: {
    getAll: () =>
      withMockBehavior(async () => mockDoctors.filter((d) => d.isActive)),
    getBySlug: (slug: string) =>
      withMockBehavior(async () => {
        const d = mockDoctors.find((x) => x.slug === slug);
        if (!d) throw new Error("Врач не найден");
        return d;
      }),
    getById: (id: string) =>
      withMockBehavior(async () => {
        const d = mockDoctors.find((x) => x.id === id);
        if (!d) throw new Error("Врач не найден");
        return d;
      }),
    getByServiceAndBranch: (serviceId: string, branchId: string) =>
      withMockBehavior(async () =>
        mockDoctors.filter(
          (d) =>
            d.serviceIds.includes(serviceId) &&
            d.branchIds.includes(branchId) &&
            d.isActive
        )
      ),
  },

  services: {
    getAll: () =>
      withMockBehavior(async () => mockServices.filter((s) => s.isActive)),
    getBySlug: (slug: string) =>
      withMockBehavior(async () => {
        const s = mockServices.find((x) => x.slug === slug);
        if (!s) throw new Error("Услуга не найдена");
        return s;
      }),
    getByBranch: (branchId: string) =>
      withMockBehavior(async () =>
        mockServices.filter(
          (s) => s.branchIds.includes(branchId) && s.isActive
        )
      ),
  },

  schedule: {
    getAvailableDates: (params: {
      doctorId: string;
      branchId: string;
      serviceId: string;
      fromDate: string;
      toDate: string;
    }) =>
      withMockBehavior(async () =>
        getAvailableDates(
          params.doctorId,
          params.branchId,
          params.serviceId,
          params.fromDate,
          params.toDate
        )
      ),
    getSlots: (params: {
      doctorId: string;
      branchId: string;
      serviceId: string;
      date: string;
    }) =>
      withMockBehavior(async () =>
        getSlotsForDate(
          params.doctorId,
          params.branchId,
          params.date,
          params.serviceId
        )
      ),
    getNearest: (serviceId?: string, branchId?: string, limit?: number) =>
      withMockBehavior(async () => getNearestSlots(serviceId, branchId, limit)),
  },

  appointments: {
    // telegramId kept for API contract compatibility
    getByPatient: (telegramId: number) =>
      withMockBehavior(async () => {
        void telegramId;
        return getMockAppointmentsForPatient();
      }),
    getById: (id: string) =>
      withMockBehavior(async () => {
        const apts = getMockAppointmentsForPatient();
        const a = apts.find((x) => x.id === id);
        if (!a) throw new Error("Запись не найдена");
        return a;
      }),
    create: (params: {
      doctorId: string;
      serviceId: string;
      branchId: string;
      slotId: string;
      patientNotes?: string;
    }) =>
      withMockBehavior(async () => ({
        id: "apt-new-" + Date.now(),
        patientId: "pat-1",
        doctorId: params.doctorId,
        serviceId: params.serviceId,
        branchId: params.branchId,
        slotId: params.slotId,
        date: "",
        startTime: "",
        endTime: "",
        status: "confirmed" as const,
        notes: params.patientNotes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })),
    cancel: (id: string, params?: { reason?: string }) =>
      withMockBehavior(async () => {
        void params;
        const apts = getMockAppointmentsForPatient();
        const a = apts.find((x) => x.id === id);
        if (!a) throw new Error("Запись не найдена");
        return { ...a, status: "cancelled" as const };
      }),
    reschedule: (id: string, slotId: string) =>
      withMockBehavior(async () => {
        const apts = getMockAppointmentsForPatient();
        const a = apts.find((x) => x.id === id);
        if (!a) throw new Error("Запись не найдена");
        return { ...a, slotId };
      }),
  },
};
