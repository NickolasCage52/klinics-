import { mockDoctors } from "@/miniapp/api/mock/doctors.mock";
import { DoctorDetailClient } from "./DoctorDetailClient";

export function generateStaticParams() {
  return mockDoctors.map((d) => ({ slug: d.slug }));
}

export default function DoctorDetailPage() {
  return <DoctorDetailClient />;
}
