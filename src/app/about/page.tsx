import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { FOUNDER, SITE, WHY_CHOOSE_US } from "@/data/site-data";
import { CertificatesGallery } from "@/components/CertificatesGallery";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";

export const metadata: Metadata = {
  title: "About Dr. Nabanita Dey",
  description: `Meet ${FOUNDER.name}, founder of ${SITE.name} — former Air India Flying Star Awardee, PhD in Yoga & Meditation, and dedicated mentor to 10,000+ learners.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="relative bg-navy-950 text-ivory-50 pt-32 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 editorial-grid opacity-35 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-6xl">
                {FOUNDER.name}
              </h1>
              <p className="text-sm font-semibold text-ivory-200/80">{FOUNDER.credentialsLine}</p>
              <blockquote className="border-l-2 border-white/40 pl-5 font-display italic text-2xl leading-snug text-ivory-50">
                &ldquo;{FOUNDER.quote}&rdquo;
              </blockquote>
              <div className="pt-2">
                <ConsultationTrigger label="Schedule a Session" variant="gold" />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] max-w-md lg:ml-auto overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
                <Image
                  src={FOUNDER.portraitAlt}
                  alt={FOUNDER.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="bg-ivory-100 py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-6">
          <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            Bridging Real-World Aviation Discipline with Holistic Well-Being
          </h2>
          <div className="space-y-5 text-base leading-relaxed text-ink-secondary">
            {FOUNDER.bio.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-2">
            {FOUNDER.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl border border-ivory-300 bg-white p-5"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                  {h.label}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-navy-900">{h.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-choose-us" className="bg-white border-y border-ivory-300 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
              Focused Mentorship That Respects Your Time
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-ivory-300 bg-ivory-50 p-7"
              >
                <CheckCircle2 className="h-5 w-5 text-sage-600" />
                <h3 className="mt-4 font-display text-2xl font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Certificates */}
      <section className="bg-ivory-100 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10">
            <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
              Awards, Diplomas &amp; Accreditations
            </h2>
          </div>
          <CertificatesGallery />
        </div>
      </section>
    </>
  );
}
