import type { TimeSlot, ScheduleDay } from "../../types";
import { mockDoctors } from "./doctors.mock";
import { mockBranches } from "./branches.mock";

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00", "19:30", "20:00",
];

function getDateStr(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function randomBool(availableChance = 0.6): boolean {
  return Math.random() < availableChance;
}

const slotCache = new Map<string, TimeSlot[]>();

function generateSlotsForDate(
  dateStr: string,
  doctorId: string,
  branchId: string,
  serviceId?: string
): TimeSlot[] {
  const cacheKey = `${dateStr}-${doctorId}-${branchId}`;
  const cached = slotCache.get(cacheKey);
  if (cached) return cached;

  const date = new Date(dateStr + "T00:00:00");
  const dayOfWeek = date.getDay();

  const doctor = mockDoctors.find((d) => d.id === doctorId);
  const branch = mockBranches.find((b) => b.id === branchId);
  if (!doctor || !branch || !doctor.branchIds.includes(branchId)) return [];

  const wh = branch.workingHours.find((w) => w.dayOfWeek === dayOfWeek);
  if (!wh || wh.isClosed) return [];

  const [openH] = wh.open.split(":").map(Number);
  const [closeH] = wh.close.split(":").map(Number);

  const slots: TimeSlot[] = [];
  let idCounter = 0;

  for (const startTime of TIME_SLOTS) {
    const [h] = startTime.split(":").map(Number);
    if (h < openH || h >= closeH) continue;

    const isAvailable = randomBool(0.55);
    slots.push({
      id: `slot-${dateStr}-${doctorId}-${branchId}-${idCounter++}`,
      doctorId,
      branchId,
      date: dateStr,
      startTime,
      endTime: `${String(h).padStart(2, "0")}:30`,
      isAvailable,
      serviceIds: serviceId ? [serviceId] : undefined,
    });
  }

  slotCache.set(cacheKey, slots);
  return slots;
}

export function getSlotsForDate(
  doctorId: string,
  branchId: string,
  date: string,
  serviceId?: string
): TimeSlot[] {
  return generateSlotsForDate(date, doctorId, branchId, serviceId);
}

export function getAvailableDates(
  doctorId: string,
  branchId: string,
  serviceId: string,
  fromDate: string,
  toDate: string
): ScheduleDay[] {
  const result: ScheduleDay[] = [];
  const start = new Date(fromDate);
  const end = new Date(toDate);

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const dateStr = getDateStr(d);
    const slots = generateSlotsForDate(dateStr, doctorId, branchId, serviceId);
    const available = slots.filter((s) => s.isAvailable).length > 0;
    result.push({
      date: dateStr,
      hasAvailableSlots: available,
      slots: available ? slots : undefined,
    });
  }

  return result;
}

export function getNearestSlots(
  serviceId?: string,
  branchId?: string,
  limit = 5
): Array<{ slot: TimeSlot; doctorId: string; branchId: string }> {
  type Item = { slot: TimeSlot; doctorId: string; branchId: string };
  const result: Item[] = [];
  const today = getDateStr(new Date());

  const doctors = serviceId
    ? mockDoctors.filter((d) => d.serviceIds.includes(serviceId))
    : mockDoctors;
  const branches = branchId
    ? mockBranches.filter((b) => b.id === branchId)
    : mockBranches;

  for (const doctor of doctors) {
    for (const branch of branches) {
      if (!doctor.branchIds.includes(branch.id)) continue;

      const svcId = serviceId ?? doctor.serviceIds[0];
      if (!svcId) continue;

      for (let i = 0; i < 14; i++) {
        const d = new Date(today);
        d.setDate(d.getDate() + i);
        const dateStr = getDateStr(d);
        const slots = generateSlotsForDate(dateStr, doctor.id, branch.id, svcId);
        const available = slots.find((s) => s.isAvailable);
        if (available) {
          result.push({
            slot: available,
            doctorId: doctor.id,
            branchId: branch.id,
          });
          if (result.length >= limit) return result;
        }
      }
    }
  }

  return result;
}
