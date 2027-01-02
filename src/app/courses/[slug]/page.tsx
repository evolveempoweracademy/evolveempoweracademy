import { courseMetadata, courseQuestions, courseSchema, faqSchema } from "@/lib/seo";
import { PageSchema, StructuredData } from "@/components/StructuredData";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Clock,
  Compass,
  Heart,
  IndianRupee,
  Laptop,
  MapPin,
  MessageSquare,
  Plane,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { COURSES, FOUNDER, MOUSUMI_DEB, SITE } from "@/data/site-data";
import { ContactForm } from "@/components/ContactForm";

type SpotlightMedia = {
  lead: string;
  leadAlt: string;
  leadPosition?: string;
  join: string;
  joinAlt: string;
  joinPosition?: string;
};

const SPOTLIGHT_MEDIA: Record<string, SpotlightMedia> = {
  "aviation-professional-excellence": {
    // Pexels photos 17380464 and 8197545.
    lead: "/images/aviation-crew-briefing.jpg",
    leadAlt: "Two uniformed cabin crew members reading inside an aircraft",
    leadPosition: "50% 42%",
    join: "/images/aviation-postsecondary-learners.jpg",
    joinAlt: "Young adult students talking in a college lecture hall",
    joinPosition: "47% 48%",
  },
  "hospitality-professional-excellence": {
    // Pexels photos 29129767 and 6817137.
    lead: "/images/hospitality-restaurant-service.jpg",
    leadAlt: "A young restaurant server holding a tray of food",
    leadPosition: "50% 39%",
    join: "/images/hospitality-service-preparation.jpg",
    joinAlt: "A young server tying his apron before service",
    joinPosition: "50% 8%",
  },
  "corporate-professional-excellence": {
    // Pexels photos 8117540 and 6238028.
    lead: "/images/corporate-young-professionals.jpg",
    leadAlt: "Three young professionals seated together at an office table",
    leadPosition: "50% 40%",
    join: "/images/corporate-student-discussion.jpg",
    joinAlt: "Young adult classmates discussing an exercise around a table",
    joinPosition: "47% 48%",
  },
  "professional-readiness-programme-prp": {
    // Pexels photos 7129040 and 5756759.
    lead: "/images/career-readiness-working-session.jpg",
    leadAlt: "A young adult taking notes while working on a laptop",
    leadPosition: "53% 52%",
    join: "/images/career-readiness-adult-learners.jpg",
    joinAlt: "Adult learners of different ages taking part in a group discussion",
    joinPosition: "50% 67%",
  },
  "personality-excellence-mastery": {
    // Pexels photos 5756571 and 33714896.
    lead: "/images/personality-speaking-practice.jpg",
    leadAlt: "A speaker addressing a small seated audience",
    leadPosition: "50% 62%",
    join: "/images/personality-workshop-attendees.jpg",
    joinAlt: "Young adults listening together during a workshop",
    joinPosition: "56% 48%",
  },
  "digital-wellbeing-for-teens": {
    // Pexels photos 8499606 and 8472950.
    lead: "/images/digital-wellbeing-classmates-reading.jpg",
    leadAlt: "Three teenage students reading on a school staircase",
    leadPosition: "50% 50%",
    join: "/images/digital-wellbeing-teen-online.jpg",
    joinAlt: "A teenager using a laptop and study notes at home",
    joinPosition: "55% 50%",
  },
  "mindfulness-mental-resilience": {
    // Pexels photos 7241487 and 5537486.
    lead: "/images/mindfulness-teen-stretch.jpg",
    leadAlt: "A teenager pausing with eyes closed during a gentle stretch",
    leadPosition: "36% 48%",
    join: "/images/mindfulness-teen-learner.jpg",
    joinAlt: "A teenage student holding a workbook and pencil outdoors",
    joinPosition: "50% 34%",
  },
  "mental-resilience-wellbeing-skills": {
    // Pexels photos 33714873 and 5676744.
    lead: "/images/wellbeing-workshop-discussion.jpg",
    leadAlt: "A young adult speaking while other workshop participants listen",
    leadPosition: "50% 48%",
    join: "/images/wellbeing-college-learners.jpg",
    joinAlt: "A group of college students talking and studying together",
    joinPosition: "53% 38%",
  },
  "adolescent-self-care-toolkit": {
    // Pexels photos 5191189 and 16420352.
    lead: "/images/adolescent-self-care-movement.jpg",
    leadAlt: "A group of teenage girls moving together in a dance class",
    leadPosition: "43% 45%",
    join: "/images/adolescent-self-care-classmates.jpg",
    joinAlt: "Three teenage classmates reading together in a library",
    joinPosition: "51% 46%",
  },
};

function renderModuleIcon(label: string, index: number) {
  const lower = label.toLowerCase();
  const cls = "h-5 w-5 text-navy-900";
  if (lower.includes("aviation") || lower.includes("flight")) return <Plane className={cls} />;
  if (lower.includes("airport") || lower.includes("ground") || lower.includes("front office") || lower.includes("workplace"))
    return <Building2 className={cls} />;
  if (lower.includes("safety") || lower.includes("safe") || lower.includes("resilience"))
    return <ShieldCheck className={cls} />;
  if (lower.includes("passenger") || lower.includes("guest") || lower.includes("team") || lower.includes("friend"))
    return <Users className={cls} />;
  if (lower.includes("groom") || lower.includes("communication") || lower.includes("speaking"))
    return <MessageSquare className={cls} />;
  if (lower.includes("interview") || lower.includes("career") || lower.includes("job"))
    return <Briefcase className={cls} />;
  if (lower.includes("digital") || lower.includes("productivity") || lower.includes("social media"))
    return <Laptop className={cls} />;
  if (lower.includes("breath") || lower.includes("body") || lower.includes("mindful") || lower.includes("self-care") || lower.includes("emotion"))
    return <Heart className={cls} />;
  if (lower.includes("map") || lower.includes("know yourself") || lower.includes("moving forward"))
    return <Compass className={cls} />;
  if (lower.includes("think") || lower.includes("eq") || lower.includes("sq") || lower.includes("aq") || lower.includes("iq"))
    return <Target className={cls} />;

  const fallback = [BookOpen, Sparkles, Compass, Users, Briefcase, ShieldCheck];
  const Icon = fallback[index % fallback.length];
  return <Icon className={cls} />;
}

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
  const spotlight = SPOTLIGHT_MEDIA[course.slug] ?? {
    lead: course.image,
    leadAlt: course.imageAlt,
    join: "/images/eea-training-room.jpg",
    joinAlt: "Evolve & Empower Academy training room",
  };
  const outlineGridCols =
    course.highlights.length === 4 ? "sm:grid-cols-2 lg:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";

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

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-display text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-[4.1rem]">
                {course.title}
              </h1>
              <p className="font-display italic text-2xl text-ivory-200/85 sm:text-[1.85rem]">
                {course.headline}
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-ivory-200/85 sm:text-[1.125rem]">
                {course.description}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-3 sm:grid-cols-4">
                <div className="rounded-xl border border-white/12 bg-white/5 px-4 py-3.5">
                  <Clock className="h-4 w-4 text-ivory-200/80" />
                  <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-ivory-200/65">
                    Duration
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-ivory-50">{course.duration}</p>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/5 px-4 py-3.5">
                  <MapPin className="h-4 w-4 text-ivory-200/80" />
                  <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-ivory-200/65">
                    Format
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-ivory-50">{course.format}</p>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/5 px-4 py-3.5">
                  <Users className="h-4 w-4 text-ivory-200/80" />
                  <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-ivory-200/65">
                    Eligibility
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-ivory-50">{course.level}</p>
                </div>
                {course.fee && (
                  <div className="rounded-xl border border-white/12 bg-white/5 px-4 py-3.5">
                    <IndianRupee className="h-4 w-4 text-ivory-200/80" />
                    <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-ivory-200/65">
                      Programme Fee
                    </p>
                    <p className="mt-0.5 text-sm font-semibold lining-nums tabular-nums text-ivory-50">
                      {course.fee}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/3] w-full max-w-[460px] overflow-hidden rounded-3xl border border-white/15 shadow-2xl lg:ml-auto lg:mr-0">
                <Image
                  src={course.image}
                  alt={course.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Outline Spotlight */}
      <section className="border-b border-ivory-300/70 bg-ivory-100 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-center font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            Course Outline
          </h2>

          <ul
            className={`mt-10 grid grid-cols-1 gap-4 ${outlineGridCols}${course.highlights.length === 4 ? " mx-auto max-w-4xl" : ""}`}
          >
            {course.highlights.map((item, idx) => (
              <li
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-ivory-300 bg-white px-5 py-5 shadow-[0_12px_30px_-24px_rgba(18,63,50,0.22)]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ivory-200/80">
                  {renderModuleIcon(item, idx)}
                </span>
                <span className="h-8 w-px shrink-0 bg-ivory-300" aria-hidden="true" />
                <span className="text-[15px] font-semibold leading-snug text-navy-900 sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="grid grid-cols-1 overflow-hidden rounded-3xl border border-ivory-300 bg-ivory-200/45 shadow-[0_18px_40px_-28px_rgba(18,63,50,0.22)] sm:grid-cols-12">
              <div className="relative aspect-[4/3] w-full sm:col-span-5 sm:aspect-auto sm:min-h-[240px]">
                <Image
                  src={spotlight.lead}
                  alt={spotlight.leadAlt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  style={{ objectPosition: spotlight.leadPosition }}
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-8">
                <h3 className="font-display text-3xl font-semibold leading-tight text-navy-900">
                  Where it can lead
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary sm:text-base">
                  {course.outcome}
                </p>
              </div>
            </article>

            <article className="grid grid-cols-1 overflow-hidden rounded-3xl border border-ivory-300 bg-ivory-200/45 shadow-[0_18px_40px_-28px_rgba(18,63,50,0.22)] sm:grid-cols-12">
              <div className="relative aspect-[4/3] w-full sm:col-span-5 sm:aspect-auto sm:min-h-[240px]">
                <Image
                  src={spotlight.join}
                  alt={spotlight.joinAlt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 42vw, 100vw"
                  style={{ objectPosition: spotlight.joinPosition }}
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:col-span-7 sm:p-8">
                <h3 className="font-display text-3xl font-semibold leading-tight text-navy-900">
                  Who can join
                </h3>
                {course.idealFor.length === 1 ? (
                  <p className="mt-3 text-[15px] font-medium leading-relaxed text-ink-secondary sm:text-base">
                    {course.idealFor[0]}
                  </p>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {course.idealFor.map((who) => (
                      <span
                        key={who}
                        className="rounded-full border border-ivory-300 bg-white px-3.5 py-1.5 text-sm font-medium text-navy-900"
                      >
                        {who}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Main Details, Mentor, FAQs + Sticky Inquiry Form */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Detail Column */}
            <div className="lg:col-span-7 space-y-10">
              {/* Special 3-pillar breakdown (if present) */}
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

              {/* Lead Mentor Mini Card */}
              <div className="flex flex-col gap-5 rounded-2xl border border-ivory-300 bg-ivory-100/60 p-6 sm:flex-row sm:items-center">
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

              {/* Course FAQs */}
              <div aria-labelledby="course-faq-title">
                <h2 id="course-faq-title" className="font-display text-3xl font-semibold text-navy-900">
                  Questions about {course.shortTitle}
                </h2>
                <dl className="mt-6 divide-y divide-ivory-300">
                  {questions.map(({ q, a }) => (
                    <div key={q} className="py-5">
                      <dt className="font-semibold text-navy-900">{q}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-ink-secondary">{a}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right Sticky Inquiry Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 rounded-3xl border border-ivory-300 bg-ivory-50 p-7 shadow-[0_24px_60px_-28px_rgba(18,63,50,0.2)]">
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
