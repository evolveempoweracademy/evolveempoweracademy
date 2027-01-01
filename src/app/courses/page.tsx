import type { Metadata } from "next";
import { SITE } from "@/data/site-data";
import { ProgramsExplorer } from "@/components/ProgramsExplorer";

export const metadata: Metadata = {
  title: "Programs & Courses",
  description: `Explore all 9 short-term training programs at ${SITE.name} — Cabin Crew Training, Personality Development, Spoken English, Interview Preparation, Group Discussion, Grooming, Leadership, Soft Skills, and Garbh Sanskar.`,
};

export default function CoursesPage() {
  return (
    <>
      <section className="relative bg-navy-950 text-ivory-50 pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 editorial-grid opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Short-Term Programs Built for{" "}
            <span className="italic font-normal text-ivory-200">Real Results</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory-200/80">
            Choose an individual skill track or join our flagship 45-day employability intensive
            covering personality, communication, grooming, and mock interviews.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ProgramsExplorer />
        </div>
      </section>
    </>
  );
}
