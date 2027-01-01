"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { FLAGSHIP_COURSE } from "@/data/site-data";
import { useConsultation } from "./ConsultationContext";
import {
  StickyFeatureSection,
  type StickyScrollCardItem,
} from "./ui/sticky-scroll-cards-section";

const MODULE_MEDIA: Record<
  string,
  {
    image: string;
    alt: string;
    position: string;
    tone: StickyScrollCardItem["tone"];
  }
> = {
  "01": {
    image: "/images/program-personality.jpg",
    alt: "Small-group personality development workshop in a sunlit Pune classroom",
    position: "52% 48%",
    tone: "ivory",
  },
  "02": {
    image: "/images/orbit-grooming.jpg",
    alt: "Poised Indian woman refining personal grooming before a studio mirror",
    position: "62% 22%",
    tone: "navy",
  },
  "03": {
    image: "/images/spoken-english.jpg",
    alt: "Two professionals practicing fluent spoken English conversation",
    position: "50% 35%",
    tone: "linen",
  },
  "04": {
    image: "/images/interview-prep.jpg",
    alt: "Supportive one-on-one mock interview session across a wooden desk",
    position: "60% 35%",
    tone: "slate",
  },
  "05": {
    image: "/images/leadership-coaching.jpg",
    alt: "Executive mentor leading a leadership skills session around a table",
    position: "50% 32%",
    tone: "sage",
  },
  "06": {
    image: "/images/orbit-speaking.jpg",
    alt: "Young Indian professionals engaged in a lively group discussion",
    position: "46% 35%",
    tone: "navy",
  },
  "07": {
    image: "/images/program-soft-skills.jpg",
    alt: "Three young professionals collaborating during a soft skills session",
    position: "50% 54%",
    tone: "ivory",
  },
};

const STICKY_ITEMS: StickyScrollCardItem[] = FLAGSHIP_COURSE.modules.map((mod) => ({
  id: mod.index,
  index: mod.index,
  title: mod.name,
  description: mod.topics,
  meta: mod.hours,
  image: MODULE_MEDIA[mod.index].image,
  imageAlt: MODULE_MEDIA[mod.index].alt,
  imagePosition: MODULE_MEDIA[mod.index].position,
  tone: MODULE_MEDIA[mod.index].tone,
}));

export function FlagshipSection() {
  const { openModal } = useConsultation();
  const [tab, setTab] = useState<"included" | "outcomes">("included");

  const activeList = tab === "included" ? FLAGSHIP_COURSE.included : FLAGSHIP_COURSE.outcomes;

  return (
    <section
      id="flagship"
      className="relative bg-navy-950 py-20 text-ivory-50 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Clean Editorial Header */}
        <div className="mb-14 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="font-display text-4xl font-semibold leading-[1.06] text-ivory-50 sm:text-5xl lg:text-[3.25rem]">
              {FLAGSHIP_COURSE.title}
            </h2>
            <p className="mt-4 text-sm text-ivory-200/70">
              {FLAGSHIP_COURSE.duration}
              <span className="mx-2.5 text-ivory-200/35">·</span>
              {FLAGSHIP_COURSE.schedule}
              <span className="mx-2.5 text-ivory-200/35">·</span>
              {FLAGSHIP_COURSE.totalHours}
            </p>
          </div>

          <div className="lg:text-right">
            <p className="font-display text-4xl font-semibold lining-nums tabular-nums text-ivory-50 sm:text-5xl">
              {FLAGSHIP_COURSE.fee}
              <span className="ml-0.5 text-lg font-normal text-ivory-200/55">/-</span>
            </p>
            <p className="mt-1 text-xs text-ivory-200/65">All-inclusive · placement support</p>
          </div>
        </div>

        {/* Sticky Scroll Stacking Cards */}
        <StickyFeatureSection items={STICKY_ITEMS} />

        {/* Unboxed Included / Outcomes Strip + Actions */}
        <div className="mt-16 border-t border-white/12 pt-10 lg:mt-20">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-8 border-b border-white/12">
              {(
                [
                  { id: "included", label: "Included in Fees" },
                  { id: "outcomes", label: "Your Outcomes" },
                ] as const
              ).map((option) => {
                const isActive = tab === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setTab(option.id)}
                    className={`relative cursor-pointer pb-3.5 text-sm font-medium transition-colors ${
                      isActive ? "text-ivory-50" : "text-ivory-200/55 hover:text-ivory-50"
                    }`}
                  >
                    {option.label}
                    {isActive && (
                      <motion.span
                        layoutId="sticky-flagship-tab"
                        className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-ivory-50"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-5 self-start sm:self-auto">
              <Link
                href="/courses"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-200/80 transition-colors hover:text-ivory-50"
              >
                All 9 Programs
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => openModal("45-Day Employability & Personality Course")}
                className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-ivory-50 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-ivory-200"
              >
                Reserve Your Seat
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeList.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-ivory-100/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-ivory-200/65" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
