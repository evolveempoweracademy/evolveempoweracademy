import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { FOUNDER, REVIEWS, SITE } from "@/data/site-data";
import { HeroSection } from "@/components/HeroSection";
import { FlagshipSection } from "@/components/FlagshipSection";
import { CertificatesGallery } from "@/components/CertificatesGallery";
import { FrequentlyAskedQuestions } from "@/components/sections/frequently-asked-questions/FrequentlyAskedQuestions";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";
import { Reveal } from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <>
      {/* 1. Cabin To Sky Film Hero + Stats Bar */}
      <HeroSection />

      {/* 2. Flagship 45-Day Program (Interactive Image Accordion) */}
      <FlagshipSection />

      {/* 4. Founder + Verified Credentials */}
      <section className="bg-ivory-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/4.8] max-w-md overflow-hidden rounded-3xl border border-ivory-300 bg-navy-900 shadow-[0_28px_60px_-28px_rgba(22,42,54,0.28)]">
                <Image
                  src={FOUNDER.portrait}
                  alt={FOUNDER.name}
                  fill
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
                {FOUNDER.name}
              </h2>
              <p className="text-sm font-medium text-sage-700">
                Former Air India Flying Star Awardee · PhD in Yoga &amp; Meditation
              </p>

              <blockquote className="border-l-2 border-navy-900 pl-5 font-display italic text-2xl leading-snug text-navy-900">
                &ldquo;{FOUNDER.quote}&rdquo;
              </blockquote>

              <p className="text-base leading-relaxed text-ink-secondary max-w-xl">
                {FOUNDER.bio[0]}
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-ivory-50 transition-colors hover:bg-navy-800"
                >
                  Full Profile
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="mt-20 pt-14 border-t border-ivory-300">
            <div className="mb-8 flex items-end justify-between gap-4">
              <h3 className="font-display text-3xl font-semibold text-navy-900">
                Verified Credentials
              </h3>
              <span className="text-xs text-ink-muted hidden sm:inline">Click to enlarge</span>
            </div>
            <CertificatesGallery />
          </div>
        </div>
      </section>

      {/* 5. Google Reviews */}
      <section className="bg-navy-950 text-ivory-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-10 flex items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-semibold text-ivory-50 sm:text-5xl">
              Google Reviews
            </h2>
            <Link
              href="/testimonials"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-200 hover:text-white"
            >
              All Reviews
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEWS.slice(0, 3).map((review) => (
              <div
                key={review.id}
                className="flex flex-col rounded-2xl border border-white/12 bg-navy-900/75 p-7"
              >
                <div className="flex items-center gap-1 text-ivory-50">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-ivory-100/90">
                  &ldquo;{review.text}&rdquo;
                </p>
                <p className="mt-6 border-t border-white/10 pt-4 text-sm font-semibold text-ivory-50">
                  {review.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQs */}
      <FrequentlyAskedQuestions />

      {/* 7. Simple Final CTA */}
      <section className="bg-navy-900 text-ivory-50 py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Start with a free consultation.
          </h2>
          <p className="mx-auto mt-3 text-sm text-ivory-200/75">
            {SITE.addressShort} · {SITE.hours}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ConsultationTrigger label="Book Consultation" variant="gold" />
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
