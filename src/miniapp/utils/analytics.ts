export type AnalyticsEvent =
  | "miniapp_open"
  | "booking_start"
  | "booking_branch_selected"
  | "booking_service_selected"
  | "booking_doctor_selected"
  | "booking_slot_selected"
  | "booking_confirmed"
  | "booking_success"
  | "booking_error"
  | "booking_abandoned"
  | "appointment_reschedule_start"
  | "appointment_cancelled"
  | "appointment_repeated"
  | "urgent_booking_start"
  | "fallback_shown"
  | "promo_viewed"
  | "doctor_viewed"
  | "service_viewed";

export const analytics = {
  track: (event: AnalyticsEvent, params?: Record<string, unknown>) => {
    if (process.env.NODE_ENV === "development") {
      // eslint-disable-next-line no-console
      console.info("[Analytics]", event, params);
    }
  },
};
