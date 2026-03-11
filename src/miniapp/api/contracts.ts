import type {
  Appointment,
  AppointmentStatus,
  ApiResponse,
  Branch,
  Doctor,
  ScheduleDay,
  TimeSlot,
} from "../types";

export interface AppointmentAPI {
  create(params: {
    doctorId: string;
    serviceId: string;
    branchId: string;
    slotId: string;
    patientNotes?: string;
  }): Promise<ApiResponse<Appointment>>;

  getByPatient(params: {
    status?: AppointmentStatus;
    limit?: number;
    offset?: number;
  }): Promise<ApiResponse<Appointment[]>>;

  getById(id: string): Promise<ApiResponse<Appointment>>;

  reschedule(
    id: string,
    params: { slotId: string; reason?: string }
  ): Promise<ApiResponse<Appointment>>;

  cancel(id: string, params?: { reason?: string }): Promise<ApiResponse<Appointment>>;
}

export interface ScheduleAPI {
  getAvailableDates(params: {
    doctorId: string;
    branchId: string;
    serviceId: string;
    fromDate: string;
    toDate: string;
  }): Promise<ApiResponse<ScheduleDay[]>>;

  getSlots(params: {
    doctorId: string;
    branchId: string;
    serviceId: string;
    date: string;
  }): Promise<ApiResponse<TimeSlot[]>>;

  getNearest(params: {
    serviceId?: string;
    branchId?: string;
    limit?: number;
  }): Promise<
    ApiResponse<Array<{ slot: TimeSlot; doctor: Doctor; branch: Branch }>>
  >;
}
