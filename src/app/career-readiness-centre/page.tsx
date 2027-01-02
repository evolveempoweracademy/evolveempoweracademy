import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageSchema } from "@/components/StructuredData";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site-data";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = pageMetadata({
  title: "Career Support & Interview Preparation Pune | EEA",
  description: "Explore career counselling, CV preparation, mock interviews and placement assistance at Evolve & Empower Academy in Viman Nagar, Pune.",
  path: "/career-readiness-centre",
});

const SERVICES = [
  {
    index: "01",
    title: "Career Counseling & Guidance",
    description:
      "We help candidates identify their interests, strengths, abilities and career aspirations. Through individual counselling, we guide them towards suitable industries and professional roles.",
    tags: ["Career clarity", "Strength assessment", "Job role identification"],
  },
  {
    index: "02",
    title: "CV Development & Resume Building",
    description:
      "A well-presented CV creates the first professional impression. We guide candidates in creating structured, industry-relevant resumes that highlight their qualifications, skills, achievements and potential.",
    tags: ["Resume writing", "Profile development", "Professional presentation"],
  },
  {
    index: "03",
    title: "Interview Preparation & Mock Interviews",
    description:
      "We prepare candidates to face interviews with confidence through mock sessions, frequently asked questions, communication practice, body language training and constructive feedback.",
    tags: ["Mock interviews", "Answer framing", "Body language"],
  },
  {
    index: "04",
    title: "Personality & Workplace Readiness",
    description:
      "Professional success requires more than technical knowledge. We help candidates develop communication, etiquette, emotional intelligence, professional grooming, teamwork and workplace behaviour.",
    tags: ["Soft skills", "Professional etiquette", "Workplace confidence"],
  },
  {
    index: "05",
    title: "Job Search & Employer Connect",
    description:
      "We guide candidates in identifying relevant job openings, understanding employer expectations and approaching suitable organisations. Where opportunities are available, we facilitate employer interactions and referrals.",
    tags: ["Job search guidance", "Employer networking", "Interview referrals"],
  },
  {
    index: "06",
    title: "Post-Training Career Guidance",
    description:
      "Our support extends beyond classroom learning. We encourage candidates to continue improving their skills, preparing for opportunities and building confidence as they enter the workplace.",
    tags: ["Career mentoring", "Development feedback", "Progress guidance"],
  },
];

export default function CareerReadinessCentrePage() {
  return (
    <>
      <PageSchema name="Career Support & Interview Preparation Pune" path="/career-readiness-centre" type="WebPage" />
      {/* Hero */}
      <section className="relative bg-navy-950 pb-20 pt-32 text-ivory-50 lg:pb-28 lg:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-6xl">
              Build your career with{" "}
              <span className="font-normal italic text-ivory-200">confidence.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory-200/80 sm:text-lg">
              Your qualification may open the door. The right preparation helps you walk through
              it.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ivory-50 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-navy-950 transition-colors hover:bg-ivory-200"
              >
                Explore Career Support
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <ConsultationTrigger
                label="Start Your Career Journey"
                course="General Counselling"
                variant="outline-light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-ivory-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <Reveal className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-4xl font-semibold leading-[1.08] text-navy-900 sm:text-5xl">
                Career Support Philosophy
              </h2>

              <blockquote className="border-l-2 border-navy-900 pl-5 font-display text-2xl italic leading-snug text-navy-900">
                A qualification may open the door. The right preparation helps you walk through it.
              </blockquote>

              <div className="space-y-4 pt-1 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                <p>
                  Completing a course is an important milestone, but entering the professional
                  world requires much more than academic knowledge. Employers look for candidates
                  who can communicate effectively, demonstrate confidence, understand workplace
                  expectations and adapt to professional environments.
                </p>
                <p>
                  At EEA, our Career Support and Placement Assistance services are designed to
                  bridge this gap.
                </p>
                <p>
                  We guide learners from understanding their strengths and identifying suitable
                  career opportunities to preparing for interviews and approaching potential
                  employers.
                </p>
                <p className="font-medium text-navy-900">
                  Our objective is simple: to help every learner become confident, prepared and
                  employable.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-ivory-300 bg-navy-900 shadow-[0_28px_60px_-28px_rgba(18,63,50,0.25)]">
                <Image
                  src="/images/interview-prep.jpg"
                  alt="One-on-one career counselling and mock interview preparation at Evolve & Empower Academy"
                  fill
                  sizes="(min-width: 1024px) 580px, 100vw"
                  className="object-cover object-[60%_35%]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-ivory-300 bg-ivory-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-semibold leading-[1.08] text-navy-900 sm:text-5xl">
              Our Career Support Services
            </h2>
            <p className="mt-3 text-base text-ink-secondary">
              Professional guidance at every step of your career journey.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.index} delay={idx * 0.04}>
                <article className="flex h-full flex-col border-t border-navy-900/20 pt-6">
                  <span className="text-xs font-medium lining-nums tabular-nums text-ink-muted">
                    {service.index}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-navy-900 sm:text-[1.7rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {service.description}
                  </p>
                  <p className="mt-5 text-xs font-medium text-navy-900/75">
                    {service.tags.join(" · ")}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-navy-900 py-20 text-ivory-50 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Prepare Today. Succeed Tomorrow.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ivory-200/80 sm:text-base">
            Career readiness is built through practice, confidence and the right guidance.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ConsultationTrigger
              label="Start Your Career Journey"
              course="General Counselling"
              variant="gold"
            />
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-ivory-50 transition-colors hover:border-ivory-50 hover:bg-white/10"
            >
              WhatsApp
              <ArrowUpRight className="h-4 w-4 text-ivory-50" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
