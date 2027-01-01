import type { Metadata } from "next";
import { courseListSchema, pageMetadata } from "@/lib/seo";
import { PageSchema, StructuredData } from "@/components/StructuredData";
import { ProgramsExplorer } from "@/components/ProgramsExplorer";

export const metadata: Metadata = pageMetadata({
  title: "Courses in Pune & Online | Evolve & Empower Academy",
  description: "Compare aviation, hospitality, corporate and personality courses in Pune, plus online wellbeing programmes. View fees, eligibility and course details.",
  path: "/courses",
});

export default function CoursesPage() {
  return (
    <>
      <PageSchema name="Courses in Pune & Online" path="/courses" type="CollectionPage" />
      <StructuredData data={courseListSchema} />
      <section className="relative bg-navy-950 text-ivory-50 pt-32 pb-16 lg:pt-36 lg:pb-20">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Short-Term Programs Built for{" "}
            <span className="italic font-normal text-ivory-200">Real Results</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory-200/80">
            Explore our Professional Excellence and online Wellbeing &amp; Personal Development
            programmes designed for real career and life readiness.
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
