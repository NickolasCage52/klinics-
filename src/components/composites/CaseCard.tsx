"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { CaseItem } from "@/data/cases";

interface CaseCardProps {
  caseItem: CaseItem;
}

export function CaseCard({ caseItem }: CaseCardProps) {
  const [showAfter, setShowAfter] = useState(false);
  const hasImages = Boolean(caseItem.beforeImage || caseItem.afterImage);

  return (
    <div className="rounded-[var(--radius-lg)] bg-background overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-200">
      <div className="aspect-video bg-surface-alt relative overflow-hidden">
        {hasImages ? (
          <div className="relative w-full h-full">
            {caseItem.beforeImage && !showAfter && (
              <Image
                src={caseItem.beforeImage}
                alt={`До: ${caseItem.title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 300px"
              />
            )}
            {caseItem.afterImage && showAfter && (
              <Image
                src={caseItem.afterImage}
                alt={`После: ${caseItem.title}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 300px"
              />
            )}
            <div className="absolute bottom-2 left-2 right-2 flex gap-2">
              <button
                type="button"
                onClick={() => setShowAfter(false)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  !showAfter ? "bg-primary text-white" : "bg-white/90 text-muted"
                }`}
              >
                До
              </button>
              <button
                type="button"
                onClick={() => setShowAfter(true)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                  showAfter ? "bg-primary text-white" : "bg-white/90 text-muted"
                }`}
              >
                После
              </button>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-muted text-sm">
            {/* REPLACE: beforeImage, afterImage в data/cases */}
            До / После
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-2">{caseItem.title}</h3>
        <p className="text-sm text-muted mb-1">
          <strong>Диагноз:</strong> {caseItem.diagnosis}
        </p>
        <p className="text-sm text-muted mb-1">
          <strong>Решение:</strong> {caseItem.solution}
        </p>
        <p className="text-xs text-muted mb-3">Срок: {caseItem.duration}</p>
        <p className="text-xs text-muted mb-3">Врач: {caseItem.doctor}</p>
        <Link
          href={`/keisy/${caseItem.slug}`}
          className="text-primary font-medium text-sm hover:underline inline-flex items-center gap-1"
        >
          Подробнее
          <ArrowRight className="w-4 h-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
