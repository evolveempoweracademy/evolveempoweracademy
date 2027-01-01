import { HOME_SEO, pageMetadata, faqSchema } from "@/lib/seo";
import { PageSchema, StructuredData } from "@/components/StructuredData";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { FAQS, FOUNDER, MOUSUMI_DEB, REVIEWS, SITE } from "@/data/site-data";
import { HeroSection } from "@/components/HeroSection";
import { FlagshipSection } from "@/components/FlagshipSection";
import { CertificatesGallery } from "@/components/CertificatesGallery";
import { FrequentlyAskedQuestions } from "@/components/sections/frequently-asked-questions/FrequentlyAskedQuestions";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata = pageMetadata(HOME_SEO);

export default function HomePage() {
  return (
    <>
      <PageSchema name={HOME_SEO.title} path="/" />
      <StructuredData data={faqSchema(FAQS, "/")} />
      {/* 1. Cabin To Sky Film Hero + Stats Bar */}
      <HeroSection />

      <section className="bg-ivory-100 py-12" aria-labelledby="academy-overview">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h2 id="academy-overview" className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            Aviation, personality and career training in Pune
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-secondary">
            Evolve &amp; Empower Academy offers classroom training in aviation, hospitality,
            corporate skills, career readiness and personality development in Viman Nagar, Pune.
            Online wellbeing programmes are also available for teens and young adults.
            Compare course fees, schedules and eligibility, or book a free consultation to discuss your goals.
          </p>
          <Link href="/courses" className="mt-5 inline-flex items-center gap-2 font-semibold text-navy-900 underline underline-offset-4">
            Explore courses and fees <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 2. Flagship 45-Day Program (Interactive Image Accordion) */}
      <FlagshipSection />

      {/* 3. Trainers (Dr. Nabanita Dey & Mousumi Deb) + Our Certificates */}
      <section className="bg-ivory-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
              Learn from Industry Experts
            </h2>
            <Link
              href="/about"
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-navy-900 hover:opacity-75"
            >
              About Academy
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-10">
            <Reveal>
              <article className="grid grid-cols-1 gap-8 rounded-3xl border border-ivory-300 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="lg:col-span-4">
                  <div className="relative mx-auto aspect-[4/4.2] w-full max-w-[300px] overflow-hidden rounded-2xl bg-ivory-200 lg:mx-0">
                    <Image
                      src={FOUNDER.portrait}
                      alt={FOUNDER.name}
                      fill
                      sizes="(min-width: 1024px) 300px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div className="lg:col-span-8 space-y-3.5">
                  <h3 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
                    {FOUNDER.name}
                  </h3>
                  <p className="text-sm italic text-ink-secondary">
                    Lead Trainer · Aviation · Hospitality · Soft Skills · Leadership
                  </p>
                  <p className="text-sm font-semibold text-navy-900">
                    PhD · MSc in Yoga · Yoga Alliance USA Certified, Child Psychology, Ayurvedic Nutrition
                  </p>
                  <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                    An Author, ex Air India Cabin Crew, Yoga Alliance USA Certified coach and Lead Trainer, with over 15 years of experience across aviation, hospitality and corporate training. Awarded by Air India.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.08}>
              <article className="grid grid-cols-1 gap-8 rounded-3xl border border-ivory-300 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                <div className="order-2 space-y-3.5 lg:order-1 lg:col-span-8">
                  <h3 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
                    {MOUSUMI_DEB.name}
                  </h3>
                  <p className="text-sm italic text-ink-secondary">{MOUSUMI_DEB.role}</p>
                  <p className="text-sm font-semibold text-navy-900">{MOUSUMI_DEB.headline}</p>
                  <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                    {MOUSUMI_DEB.bio}
                  </p>
                </div>
                <div className="order-1 lg:order-2 lg:col-span-4">
                  <div className="relative mx-auto aspect-[4/4.2] w-full max-w-[300px] overflow-hidden rounded-2xl bg-ivory-200 lg:ml-auto lg:mr-0">
                    <Image
                      src={MOUSUMI_DEB.portrait}
                      alt={MOUSUMI_DEB.name}
                      fill
                      sizes="(min-width: 1024px) 300px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          <div className="mt-20 border-t border-ivory-300 pt-14">
            <h3 className="mb-10 text-center font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
              Our Certificates
            </h3>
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
