import type { Appointment } from "../../types";

export function getMockAppointmentsForPatient(): Appointment[] {
  const base = new Date();
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  const past = new Date(base);
  past.setDate(past.getDate() - 7);
  const future = new Date(base);
  future.setDate(future.getDate() + 3);

  return [
    {
      id: "apt-1",
      patientId: "pat-1",
      doctorId: "doc-1",
      serviceId: "svc-1",
      branchId: "branch-1",
      slotId: "slot-upcoming",
      date: fmt(future),
      startTime: "10:00",
      endTime: "10:30",
      status: "confirmed",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "apt-2",
      patientId: "pat-1",
      doctorId: "doc-4",
      serviceId: "svc-9",
      branchId: "branch-1",
      slotId: "slot-completed",
      date: fmt(past),
      startTime: "14:00",
      endTime: "15:00",
      status: "completed",
      createdAt: new Date(past.getTime() - 86400000 * 14).toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "apt-3",
      patientId: "pat-1",
      doctorId: "doc-3",
      serviceId: "svc-7",
      branchId: "branch-1",
      slotId: "slot-cancelled",
      date: fmt(new Date(base.getTime() - 86400000 * 3)),
      startTime: "11:00",
      endTime: "12:00",
      status: "cancelled",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];
}
