"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { useAppointmentModal } from "@/contexts/AppointmentModalContext";
import type { Doctor } from "@/data/doctors";

interface DoctorCardProps {
  doctor: Doctor;
}

export function DoctorCard({ doctor }: DoctorCardProps) {
  const { openModal } = useAppointmentModal();
  const tags = doctor.specialization.slice(0, 2);

  return (
    <div
      className="rounded-[var(--radius-lg)] bg-background shadow-card overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200 ease-out doctor-card"
      data-testid="doctor-card"
    >
      <Link href={`/vrachi/${doctor.slug}`} className="block">
        <div className="aspect-[3/4] bg-surface-alt relative overflow-hidden">
          {doctor.image ? (
            <Image
              src={doctor.image}
              alt={doctor.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 75vw, 250px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted text-4xl font-light bg-primary/5">
              {/* REPLACE: real doctor photo */}
              {doctor.name.charAt(0)}
            </div>
          )}
        </div>
      </Link>
      <div className="p-5 md:p-6">
        <Link href={`/vrachi/${doctor.slug}`}>
          <h3 className="text-lg font-bold text-foreground hover:text-primary transition-colors">
            {doctor.name}
          </h3>
        </Link>
        <p className="text-sm text-primary font-medium mt-1">{doctor.position}</p>
        <p className="text-[13px] text-muted mt-1">
          Стаж {doctor.experience} {doctor.experience === 1 ? "год" : "лет"}
        </p>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-surface text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <Button
          variant="outline"
          size="sm"
          className="w-full mt-4 min-h-[44px]"
          onClick={() => openModal()}
        >
          Записаться
        </Button>
      </div>
    </div>
  );
}
