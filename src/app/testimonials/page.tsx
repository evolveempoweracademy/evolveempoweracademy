import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageSchema } from "@/components/StructuredData";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { REVIEWS } from "@/data/site-data";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";

export const metadata: Metadata = pageMetadata({
  title: "Student Reviews | Evolve & Empower Academy Pune",
  description: "Read learner feedback about Evolve & Empower Academy in Pune and explore classroom photos, training experiences and student stories.",
  path: "/testimonials",
});

const GALLERY = [
  { src: "/images/eea-classroom-lecture.jpg", caption: "Aviation Classroom Lecture" },
  { src: "/images/eea-cohort-session.jpg", caption: "Graduating Cabin Crew Cohort" },
  { src: "/images/grooming-workshop.jpg", caption: "Hands-On Grooming Workshop" },
  { src: "/images/group-discussion.jpg", caption: "Live Group Discussion Lab" },
  { src: "/images/personality-cohort.jpg", caption: "Corporate & Personality Cohort" },
  { src: "/images/eea-training-room.jpg", caption: "Practical Safety & Response Drill" },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageSchema name="Student Reviews" path="/testimonials" type="CollectionPage" />
      <section className="relative bg-navy-950 text-ivory-50 pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 editorial-grid opacity-35 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="font-display text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Real Stories, Real{" "}
            <span className="italic font-normal text-ivory-50">Transformation</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory-200/80">
            Honest feedback from learners who trained at Evolve &amp; Empower Academy in Pune.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="flex flex-col rounded-2xl border border-ivory-300 bg-white p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-navy-900">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-ivory-300" />
                </div>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-ink-secondary">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-ivory-200 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-ivory-50">
                    {review.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">{review.name}</p>
                    <p className="text-xs text-ink-muted">
                      {review.source} · {review.date}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Classroom Moments */}
          <div className="mt-20 pt-16 border-t border-ivory-300">
            <div className="mb-10">
              <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
                Moments From Our Cohorts
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY.map((item) => (
                <figure
                  key={item.src}
                  className="overflow-hidden rounded-2xl border border-ivory-300 bg-white"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-navy-900">
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-xs font-semibold text-navy-900">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-16 rounded-3xl bg-navy-900 p-10 text-center text-ivory-50">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Ready to Write Your Own Story?
            </h2>
            <p className="mt-3 text-sm text-ivory-200/80 max-w-lg mx-auto">
              Book a free counselling call to explore the right program and upcoming batch dates.
            </p>
            <div className="mt-6">
              <ConsultationTrigger label="Book Free Consultation" variant="gold" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
