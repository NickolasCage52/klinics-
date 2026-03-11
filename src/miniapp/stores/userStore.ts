import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Patient } from "../types";

interface UserStore {
  patient: Patient | null;
  isAuthorized: boolean;
  consentGiven: boolean;

  setPatient: (patient: Patient) => void;
  updatePatient: (updates: Partial<Patient>) => void;
  giveConsent: () => void;
  clear: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      patient: null,
      isAuthorized: false,
      consentGiven: false,

      setPatient: (patient) => set({ patient, isAuthorized: true }),
      updatePatient: (updates) =>
        set((state) => ({
          patient: state.patient ? { ...state.patient, ...updates } : null,
        })),
      giveConsent: () => set({ consentGiven: true }),
      clear: () => set({ patient: null, isAuthorized: false }),
    }),
    { name: "miniapp-user" }
  )
);
