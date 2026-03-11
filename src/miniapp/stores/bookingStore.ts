import { create } from "zustand";
import type { BookingState, BookingStep } from "../types";

interface BookingStore extends BookingState {
  setStep: (step: BookingStep) => void;
  setBranch: (id: string) => void;
  setService: (id: string) => void;
  setDoctor: (id: string) => void;
  setSlot: (id: string, date: string, time: string) => void;
  setNotes: (notes: string) => void;
  reset: () => void;
  goBack: () => void;
  canProceed: () => boolean;
  completedSteps: () => BookingStep[];
}

const STEP_ORDER: BookingStep[] = [
  "branch",
  "service",
  "doctor",
  "slot",
  "confirm",
  "success",
];

const initialState: BookingState = {
  step: "branch",
  branchId: null,
  serviceId: null,
  doctorId: null,
  slotId: null,
  date: null,
  time: null,
  notes: undefined,
};

export const useBookingStore = create<BookingStore>((set, get) => ({
  ...initialState,

  setStep: (step) => set({ step }),
  setBranch: (branchId) => set({ branchId, step: "service" }),
  setService: (serviceId) => set({ serviceId, step: "doctor" }),
  setDoctor: (doctorId) => set({ doctorId, step: "slot" }),
  setSlot: (slotId, date, time) => set({ slotId, date, time, step: "confirm" }),
  setNotes: (notes) => set({ notes }),
  reset: () => set(initialState),

  goBack: () => {
    const { step } = get();
    const idx = STEP_ORDER.indexOf(step);
    if (idx > 0) {
      set({ step: STEP_ORDER[idx - 1] });
    }
  },

  canProceed: () => {
    const { step, branchId, serviceId, doctorId, slotId } = get();
    switch (step) {
      case "branch":
        return true;
      case "service":
        return !!branchId;
      case "doctor":
        return !!serviceId;
      case "slot":
        return !!doctorId;
      case "confirm":
        return !!slotId;
      default:
        return false;
    }
  },

  completedSteps: () => {
    const { step } = get();
    const idx = STEP_ORDER.indexOf(step);
    return STEP_ORDER.slice(0, idx);
  },
}));
