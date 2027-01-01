"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { useConsultation } from "./ConsultationContext";

interface ConsultationTriggerProps {
  label: string;
  course?: string;
  variant?: "primary" | "gold" | "outline" | "outline-light";
  className?: string;
}

export function ConsultationTrigger({
  label,
  course,
  variant = "primary",
  className = "",
}: ConsultationTriggerProps) {
  const { openModal } = useConsultation();

  const styles =
    variant === "gold"
      ? "bg-ivory-50 text-navy-950 hover:bg-white"
      : variant === "outline-light"
      ? "border border-white/30 text-ivory-50 hover:border-ivory-50 hover:bg-white/10"
      : variant === "outline"
      ? "border border-navy-900/25 text-navy-900 hover:bg-navy-900 hover:text-ivory-50"
      : "bg-navy-900 text-ivory-50 hover:bg-navy-800";

  return (
    <button
      type="button"
      onClick={() => openModal(course)}
      className={`group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition-all ${styles} ${className}`}
    >
      {label}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </button>
  );
}
