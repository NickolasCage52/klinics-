import { AppointmentDetailClient } from "./AppointmentDetailClient";

export function generateStaticParams() {
  return [{ id: "apt-1" }, { id: "apt-2" }, { id: "apt-3" }];
}

export default function AppointmentDetailPage() {
  return <AppointmentDetailClient />;
}
