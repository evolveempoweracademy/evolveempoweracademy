"use client";

import React from "react";
import { useConsultation } from "./ConsultationContext";
import { CabinToSkyFilmHero } from "@/components/ui/cabin-to-sky-film-hero";
import { AnimatedStats } from "./AnimatedStats";

export function HeroSection() {
  const { openModal } = useConsultation();

  return (
    <div className="relative bg-ivory-100">
      <CabinToSkyFilmHero
        onBookClick={() => openModal("45-Day Employability & Personality Course")}
      />
      <AnimatedStats />
    </div>
  );
}
