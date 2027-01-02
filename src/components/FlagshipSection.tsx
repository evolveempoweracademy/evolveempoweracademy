"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COURSES } from "@/data/site-data";
import {
  StickyFeatureSection,
  type StickyScrollCardItem,
} from "./ui/sticky-scroll-cards-section";

const CARD_STYLE: Record<
  string,
  { position: string; tone: StickyScrollCardItem["tone"]; displayTitle?: string }
> = {
  "aviation-professional-excellence": {
    position: "50% 57%",
    tone: "ivory",
  },
  "hospitality-professional-excellence": {
    position: "44% 48%",
    tone: "navy",
  },
  "corporate-professional-excellence": {
    position: "55% 50%",
    tone: "linen",
  },
  "professional-readiness-programme-prp": {
    position: "50% 40%",
    tone: "slate",
    displayTitle: "Professional Readiness Programme (PRP)",
  },
  "personality-excellence-mastery": {
    position: "50% 50%",
    tone: "sage",
  },
};

const PROFESSIONAL_COURSES = COURSES.filter(
  (c) => c.category === "Professional Excellence"
);

const WELLBEING_COURSES = COURSES.filter(
  (c) => c.category === "Wellbeing & Personal Development"
);

const STICKY_ITEMS: StickyScrollCardItem[] = PROFESSIONAL_COURSES.map((course, i) => {
  const style = CARD_STYLE[course.slug] ?? { position: "50% 35%", tone: "ivory" as const };
  return {
    id: course.slug,
    index: String(i + 1).padStart(2, "0"),
    title: style.displayTitle ?? course.title,
    description: course.homeDescription ?? course.summary,
    meta: `${course.duration} · ${course.level}`,
    fee: course.fee,
    href: `/courses/${course.slug}`,
    image: course.image,
    imageAlt: course.imageAlt,
    imagePosition: style.position,
    tone: style.tone,
  };
});

export function FlagshipSection() {
  return (
    <>
      {/* Professional Excellence Programmes — Sticky Scroll Deck */}
      <section id="flagship" className="relative bg-navy-950 py-20 text-ivory-50 lg:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-14 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h2 className="font-display text-4xl font-semibold leading-[1.06] text-ivory-50 sm:text-5xl lg:text-[3.25rem]">
                Professional Excellence Programmes
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory-200/75 sm:text-[15px]">
                Industry-oriented learning that builds the skills, confidence and professional
                behaviour employers value.
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-200/80 transition-colors hover:text-ivory-50"
            >
              All 9 Programs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <StickyFeatureSection items={STICKY_ITEMS} />
        </div>
      </section>

      {/* Wellbeing & Personal Development Programmes — Online */}
      <section className="border-b border-ivory-300 bg-ivory-200/45 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold leading-[1.08] text-navy-900 sm:text-5xl">
              Wellbeing &amp; Personal Development Programmes
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              Practical online programmes that support healthier habits, emotional balance and
              personal growth.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {WELLBEING_COURSES.map((course, idx) => (
              <Link
                key={course.slug}
                href={`/courses/${course.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-ivory-300 bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-navy-900/35 hover:shadow-[0_18px_40px_-24px_rgba(18,63,50,0.2)] sm:p-8"
              >
                <div>
                  <p className="text-xs font-medium lining-nums tabular-nums text-ink-muted">
                    {String(idx + 6).padStart(2, "0")} · Online Programme
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-navy-900 sm:text-[1.8rem]">
                    {course.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {course.homeDescription ?? course.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-end justify-between gap-4 border-t border-ivory-200 pt-5">
                  <div>
                    <p className="text-xs text-ink-muted">
                      {course.duration} · {course.level}
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold lining-nums tabular-nums text-navy-900">
                      {course.fee}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-navy-900 opacity-75 transition-opacity group-hover:opacity-100">
                    Details
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
