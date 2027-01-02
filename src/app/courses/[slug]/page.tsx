import { courseMetadata, courseQuestions, courseSchema, faqSchema } from "@/lib/seo";
import { PageSchema, StructuredData } from "@/components/StructuredData";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  IndianRupee,
  MapPin,
  Users,
  Award,
} from "lucide-react";
import { COURSES, FOUNDER, MOUSUMI_DEB, SITE } from "@/data/site-data";
import { ContactForm } from "@/components/ContactForm";

export async function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) notFound();
  return courseMetadata(course);
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = COURSES.find((c) => c.slug === slug);
  if (!course) notFound();

  const questions = courseQuestions(course);
  const path = `/courses/${course.slug}`;

  const related = COURSES.filter((c) => c.slug !== course.slug).slice(0, 3);
  const isWellbeing = course.category === "Wellbeing & Personal Development";
  const mentor = isWellbeing
    ? { name: MOUSUMI_DEB.name, portrait: MOUSUMI_DEB.portrait, credentials: MOUSUMI_DEB.headline }
    : { name: FOUNDER.name, portrait: FOUNDER.portrait, credentials: FOUNDER.credentialsLine };

  return (
    <>
      <PageSchema name={course.title} path={path} course />
      <StructuredData data={courseSchema(course)} />
      <StructuredData data={faqSchema(questions, path)} />
      {/* Course Hero */}
      <section className="relative bg-navy-950 text-ivory-50 pt-28 pb-16 lg:pt-36 lg:pb-20">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory-200/75 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Programs
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-[3.6rem]">
                {course.title}
              </h1>
              <p className="font-display italic text-2xl text-ivory-200/80">{course.headline}</p>
              <p className="text-base leading-relaxed text-ivory-200/80 max-w-xl">
                {course.description}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-3 sm:grid-cols-4">
                <div className="rounded-xl border border-white/12 bg-white/5 px-4 py-3">
                  <Clock className="h-4 w-4 text-ivory-200/80" />
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-ivory-200/60">
                    Duration
                  </p>
                  <p className="text-xs font-semibold text-ivory-50">{course.duration}</p>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/5 px-4 py-3">
                  <MapPin className="h-4 w-4 text-ivory-200/80" />
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-ivory-200/60">
                    Format
                  </p>
                  <p className="text-xs font-semibold text-ivory-50">{course.format}</p>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/5 px-4 py-3">
                  <Users className="h-4 w-4 text-ivory-200/80" />
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-ivory-200/60">
                    Eligibility
                  </p>
                  <p className="text-xs font-semibold text-ivory-50">{course.level}</p>
                </div>
                {course.fee && (
                  <div className="rounded-xl border border-white/12 bg-white/5 px-4 py-3">
                    <IndianRupee className="h-4 w-4 text-ivory-200/80" />
                    <p className="mt-1.5 text-[10px] uppercase tracking-[0.14em] text-ivory-200/60">
                      Programme Fee
                    </p>
                    <p className="text-xs font-semibold lining-nums tabular-nums text-ivory-50">
                      {course.fee}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <Image
                  src={course.image}
                  alt={course.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar Inquiry Form */}
      <section className="bg-ivory-100 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Detail Column */}
            <div className="lg:col-span-7 space-y-12">
              {/* Course Outline */}
              <div>
                <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
                  Course Outline
                </h2>
                <ul className="mt-6 space-y-3.5">
                  {course.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3.5 rounded-xl border border-ivory-300 bg-white px-5 py-4 text-sm text-navy-900"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Special 3-pillar breakdown (e.g. Garbh Sanskar) */}
              {course.sections && course.sections.length > 0 && (
                <div className="space-y-5">
                  <h2 className="font-display text-3xl font-semibold text-navy-900">
                    Program Pillars
                  </h2>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                    {course.sections.map((sec) => (
                      <div
                        key={sec.title}
                        className="rounded-2xl border border-sage-200 bg-sage-100/55 p-5"
                      >
                        <h3 className="font-display text-xl font-semibold text-navy-900">
                          {sec.title}
                        </h3>
                        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-secondary">
                          {sec.points.map((pt) => (
                            <li key={pt} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-600" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Outcome Box */}
              <div className="rounded-2xl border border-ivory-300 bg-ivory-200/60 p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                  Where it can lead
                </p>
                <p className="mt-2 font-display text-2xl font-semibold leading-snug text-navy-900">
                  {course.outcome}
                </p>
              </div>

              {/* Ideal For */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted">
                  Who can join
                </h3>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {course.idealFor.map((who) => (
                    <span
                      key={who}
                      className="rounded-full border border-ivory-300 bg-white px-4 py-2 text-xs font-medium text-navy-900"
                    >
                      {who}
                    </span>
                  ))}
                </div>
              </div>

              {/* Lead Mentor Mini Card */}
              <div className="flex flex-col gap-5 rounded-2xl border border-ivory-300 bg-white p-6 sm:flex-row sm:items-center">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-navy-900">
                  <Image
                    src={mentor.portrait}
                    alt={mentor.name}
                    fill
                    sizes="96px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                    <Award className="h-3.5 w-3.5" />
                    Guided By
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-navy-900">
                    {mentor.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {mentor.credentials}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Sticky Inquiry Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 rounded-3xl border border-ivory-300 bg-white p-7 shadow-[0_24px_60px_-28px_rgba(18,63,50,0.2)]">
                <h2 className="font-display text-3xl font-semibold text-navy-900">
                  Enquire for {course.shortTitle}
                </h2>
                <p className="mt-2 mb-6 text-sm text-ink-secondary">
                  Share your goals and preferred schedule. Our team will reach out with upcoming
                  batch dates and fee details.
                </p>
                <ContactForm defaultProgram={course.title} compact />
                <div className="mt-5 border-t border-ivory-200 pt-4 text-center">
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage-700 hover:text-navy-900"
                  >
                    Prefer WhatsApp? Message {SITE.phoneDisplay}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16" aria-labelledby="course-faq-title">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 id="course-faq-title" className="font-display text-3xl font-semibold text-navy-900">
            Questions about {course.shortTitle}
          </h2>
          <dl className="mt-8 divide-y divide-ivory-300">
            {questions.map(({ q, a }) => (
              <div key={q} className="py-5">
                <dt className="font-semibold text-navy-900">{q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Related Programs */}
      <section className="bg-ivory-200/55 border-t border-ivory-300 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl font-semibold text-navy-900">
                Related Programs
              </h2>
            </div>
            <Link
              href="/courses"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-navy-900 hover:text-ink-muted"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/courses/${rel.slug}`}
                className="group overflow-hidden rounded-2xl border border-ivory-300 bg-white transition-all hover:-translate-y-1 hover:border-navy-900/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-navy-900">
                  <Image
                    src={rel.image}
                    alt={rel.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold text-navy-900 group-hover:text-ink-muted">
                    {rel.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
