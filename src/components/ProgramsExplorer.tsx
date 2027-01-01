"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COURSES, type CourseCategory } from "@/data/site-data";

type FilterOption = "All" | CourseCategory;

const FILTERS: FilterOption[] = [
  "All",
  "Career & Communication",
  "Aviation & Presence",
  "Holistic Wellness",
];

export function ProgramsExplorer() {
  const [active, setActive] = useState<FilterOption>("All");

  const filtered =
    active === "All" ? COURSES : COURSES.filter((c) => c.category === active);

  return (
    <div>
      {/* Clean Editorial Underline Tabs */}
      <div className="mb-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-ivory-300">
        {FILTERS.map((filter) => {
          const isActive = active === filter;
          const count =
            filter === "All"
              ? COURSES.length
              : COURSES.filter((c) => c.category === filter).length;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={`relative cursor-pointer pb-4 text-sm font-medium transition-colors ${
                isActive ? "text-navy-900" : "text-ink-muted hover:text-navy-900"
              }`}
            >
              <span>{filter}</span>
              <sup className={`ml-1 text-[10px] ${isActive ? "text-navy-900" : "text-ink-muted/70"}`}>
                {count}
              </sup>
              {isActive && (
                <motion.span
                  layoutId="programs-tab-underline"
                  className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-navy-900"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Borderless Full-Bleed Editorial Photo Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        <AnimatePresence mode="popLayout">
          {filtered.map((course) => (
            <motion.article
              layout
              key={course.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group relative"
            >
              <Link
                href={`/courses/${course.slug}`}
                className="relative block aspect-[4/4.6] w-full overflow-hidden rounded-2xl bg-navy-950"
              >
                <Image
                  src={course.image}
                  alt={course.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Smooth cinematic bottom scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/15 to-transparent transition-opacity duration-500 group-hover:from-navy-950/92" />

                {/* Top-right subtle arrow button */}
                <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-navy-950/25 text-ivory-50 backdrop-blur-sm transition-all duration-300 group-hover:border-ivory-50 group-hover:bg-ivory-50 group-hover:text-navy-950">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>

                {/* Bottom title only */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <h3 className="font-display text-3xl font-semibold leading-[1.08] text-ivory-50">
                    {course.title}
                  </h3>
                </div>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
