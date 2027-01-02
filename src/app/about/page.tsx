import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageSchema } from "@/components/StructuredData";
import Image from "next/image";
import { Brain, Check, Compass, HeartHandshake, Zap } from "lucide-react";
import {
  ABOUT_CONTENT,
  FOUNDER,
  MOUSUMI_DEB,
  TRAINER_EXPERIENCE_LOGOS,
} from "@/data/site-data";
import { CertificatesGallery } from "@/components/CertificatesGallery";
import { ConsultationTrigger } from "@/components/ConsultationTrigger";

export const metadata: Metadata = pageMetadata({
  title: "About Our Trainers | Evolve & Empower Academy Pune",
  description: "Meet Dr. Nabanita Dey and Mousumi Deb. Learn about our trainers, qualifications and approach to career and personality development in Pune.",
  path: "/about",
});

const INTELLIGENCE_ICONS: Record<string, typeof Brain> = {
  IQ: Brain,
  EQ: HeartHandshake,
  SQ: Compass,
  AQ: Zap,
};

export default function AboutPage() {
  return (
    <>
      <PageSchema name="About Our Trainers" path="/about" type="AboutPage" />
      {/* Hero */}
      <section className="relative bg-navy-950 pb-20 pt-32 text-ivory-50 lg:pb-24 lg:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-6xl">
              {ABOUT_CONTENT.heroTitle}
            </h1>
            <p className="mt-5 font-display text-2xl italic text-ivory-200 sm:text-3xl">
              {ABOUT_CONTENT.headline}
            </p>
            <div className="mt-8">
              <ConsultationTrigger label="Schedule a Session" variant="gold" />
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are + Vision & Mission */}
      <section className="bg-ivory-100 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl space-y-5 text-base leading-relaxed text-ink-secondary">
            {ABOUT_CONTENT.intro.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-ivory-300 pt-12 md:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="font-display text-3xl font-semibold text-navy-900">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {ABOUT_CONTENT.vision}
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl font-semibold text-navy-900">Our Mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {ABOUT_CONTENT.mission}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Intelligences Spotlight */}
      <section className="border-y border-ivory-300 bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-display text-4xl font-semibold leading-[1.08] text-navy-900 sm:text-5xl">
              Four Intelligences. One Complete Development.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              At the heart of our work are four connected intelligences. Every job role needs its
              own blend of these qualities, and we help you build the right balance for the career
              you want.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.intelligences.map((item, idx) => {
              const Icon = INTELLIGENCE_ICONS[item.code] ?? Brain;
              return (
                <article
                  key={item.code}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-ivory-300 border-t-4 border-t-navy-900 bg-ivory-50 p-7 shadow-[0_20px_50px_-28px_rgba(18,63,50,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-navy-900 hover:bg-navy-900 hover:shadow-[0_28px_60px_-24px_rgba(18,63,50,0.4)] sm:p-8"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-5 -right-2 select-none font-display text-[7.5rem] font-semibold leading-none text-navy-900/[0.045] transition-colors duration-300 group-hover:text-white/[0.06]"
                  >
                    {item.code}
                  </span>

                  <div className="relative flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-ivory-50 transition-colors duration-300 group-hover:bg-ivory-50 group-hover:text-navy-900">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold tracking-[0.2em] text-ink-muted transition-colors duration-300 group-hover:text-ivory-200/70">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <p className="font-display text-6xl font-semibold leading-none tracking-tight text-navy-900 transition-colors duration-300 group-hover:text-ivory-50 sm:text-7xl">
                      {item.code}
                    </p>
                    <div className="my-6 h-px w-full bg-navy-900/15 transition-colors duration-300 group-hover:bg-white/20" />
                    <p className="text-[15px] leading-relaxed text-ink-secondary transition-colors duration-300 group-hover:text-ivory-100/90">
                      {item.text}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mindfulness at the Core */}
      <section id="why-choose-us" className="bg-navy-900 py-20 text-ivory-50 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">
                Mindfulness at the Core
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-ivory-200/80 sm:text-[15px]">
                {ABOUT_CONTENT.mindfulnessText}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-ivory-200/75 sm:text-[15px]">
                {ABOUT_CONTENT.mindfulnessClosing}
              </p>
            </div>

            <div className="lg:col-span-5 border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <h3 className="font-display text-2xl font-semibold text-ivory-50">
                Our learning is practical.
              </h3>
              <ul className="mt-5 space-y-3.5">
                {ABOUT_CONTENT.practiceMethods.map((method) => (
                  <li key={method} className="flex items-center gap-3 text-sm text-ivory-100/90">
                    <Check className="h-4 w-4 shrink-0 text-ivory-200/70" />
                    <span>{method}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Trainers: Dr. Nabanita Dey & Mousumi Deb */}
      <section className="bg-ivory-100 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            Learn from Industry Experts
          </h2>

          <div className="mt-12 space-y-10">
            {/* Dr. Nabanita Dey — photo left, bio right */}
            <article className="grid grid-cols-1 gap-8 rounded-3xl border border-ivory-300 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="lg:col-span-4">
                <div className="relative mx-auto aspect-[4/4.2] w-full max-w-[320px] overflow-hidden rounded-2xl bg-ivory-200 lg:mx-0">
                  <Image
                    src={FOUNDER.portrait}
                    alt={FOUNDER.name}
                    fill
                    sizes="(min-width: 1024px) 320px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="lg:col-span-8 space-y-4">
                <div>
                  <h3 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
                    {FOUNDER.name}
                  </h3>
                  <p className="mt-1 text-sm italic text-ink-secondary">
                    {ABOUT_CONTENT.drNabanitaRole}
                  </p>
                </div>
                <p className="text-sm font-semibold text-navy-900">
                  {ABOUT_CONTENT.drNabanitaCredentials}
                </p>
                <div className="space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  {ABOUT_CONTENT.drNabanitaLiveBio.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </article>

            {/* Mousumi Deb — bio left, photo right */}
            <article className="grid grid-cols-1 gap-8 rounded-3xl border border-ivory-300 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="order-2 space-y-4 lg:order-1 lg:col-span-8">
                <div>
                  <h3 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
                    {MOUSUMI_DEB.name}
                  </h3>
                  <p className="mt-1 text-sm italic text-ink-secondary">{MOUSUMI_DEB.role}</p>
                </div>
                <p className="inline-block rounded-full bg-ivory-200 px-3.5 py-1.5 text-xs font-semibold text-navy-900">
                  {MOUSUMI_DEB.tagline}
                </p>
                <p className="text-sm font-semibold text-navy-900">{MOUSUMI_DEB.headline}</p>
                <div className="space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  <p>{MOUSUMI_DEB.bio}</p>
                  <p>{MOUSUMI_DEB.closing}</p>
                  <p className="font-medium text-navy-900">{MOUSUMI_DEB.motto}</p>
                </div>
              </div>
              <div className="order-1 lg:order-2 lg:col-span-4">
                <div className="relative mx-auto aspect-[4/4.2] w-full max-w-[320px] overflow-hidden rounded-2xl bg-ivory-200 lg:ml-auto lg:mr-0">
                  <Image
                    src={MOUSUMI_DEB.portrait}
                    alt={MOUSUMI_DEB.name}
                    fill
                    sizes="(min-width: 1024px) 320px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Trainer Experience */}
      <section className="border-t border-ivory-300 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="mb-10 text-center font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
            Trainer Experience
          </h2>
          <div className="grid grid-cols-2 gap-5 sm:gap-6 lg:grid-cols-4">
            {TRAINER_EXPERIENCE_LOGOS.map((brand) => (
              <div
                key={brand.id}
                className="flex h-28 items-center justify-center rounded-2xl border border-ivory-300 bg-white px-6 py-5 sm:h-32"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    sizes="(min-width: 1024px) 220px, 44vw"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Certificates (Logos) */}
      <section className="border-t border-ivory-300 bg-ivory-100 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="mb-12 text-center font-display text-4xl font-semibold text-navy-900 sm:text-5xl">
            Our Certificates
          </h2>
          <CertificatesGallery />
        </div>
      </section>
    </>
  );
}
