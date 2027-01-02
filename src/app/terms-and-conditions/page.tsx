import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageSchema } from "@/components/StructuredData";
import { SITE } from "@/data/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions | Evolve & Empower Academy",
  description:
    "Terms and conditions governing the use of the Evolve & Empower Academy website, consultations, training programmes, fees, conduct, and intellectual property.",
  path: "/terms-and-conditions",
});

const LAST_UPDATED = "2 January 2027";

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageSchema name="Terms & Conditions" path="/terms-and-conditions" />

      <section className="relative bg-navy-950 pb-16 pt-32 text-ivory-50 lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h1 className="font-display text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-6xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 text-sm text-ivory-200/75">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="bg-ivory-100 py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-10 px-5 text-sm leading-relaxed text-ink-secondary sm:px-8 sm:text-[15px]">
          <div className="space-y-3">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the website of {SITE.name} (
              <Link href="/" className="font-medium text-navy-900 underline underline-offset-4">
                {SITE.url.replace("https://", "")}
              </Link>
              ) or enrolling in any of our classroom or online programmes, you agree to be bound by
              these Terms &amp; Conditions and our{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-navy-900 underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              2. Programmes, Eligibility &amp; Enrolment
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Programme details, durations, formats, and eligibility guidelines shown on our
                website are accurate to the best of our knowledge and may be updated for upcoming
                batches.
              </li>
              <li>
                Enrolment is confirmed only after consultation, verification of eligibility where
                applicable, and receipt of the agreed fee payment.
              </li>
              <li>
                For learners under 18 years of age, enrolment requires consent from a parent or
                legal guardian.
              </li>
            </ul>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              3. Fees, Payments &amp; Cancellations
            </h2>
            <p>
              Programme fees displayed on course pages serve as a guide for standard batches. Exact
              payment schedules, applicable taxes (if any), batch transfer options, and any
              cancellation or refund terms are confirmed directly in writing prior to enrolment.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              4. Attendance &amp; Code of Conduct
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Learners are expected to attend classroom and online sessions punctually and treat
                trainers, staff, and fellow participants with courtesy and respect.
              </li>
              <li>
                Recording, redistributing, or sharing live online sessions, training materials, or
                handouts without prior written permission is not permitted.
              </li>
              <li>
                {SITE.name} reserves the right to pause or discontinue participation where conduct
                repeatedly disrupts the learning environment.
              </li>
            </ul>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              5. Career Support &amp; Placement Guidance
            </h2>
            <p>
              Through our Career Readiness Centre, we provide practical interview preparation,
              communication coaching, grooming guidance, and job readiness support. Final hiring
              decisions, selection outcomes, and compensation packages rest solely with external
              employers, airlines, hotels, and organisations; {SITE.name} does not guarantee
              employment or a specific job offer.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              6. Intellectual Property
            </h2>
            <p>
              All text, course outlines, curriculum materials, graphics, brand names, logos, and
              media published on this website or shared during training belong to {SITE.name} or
              its licensors and may not be copied, modified, republished, or used commercially
              without written consent.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              7. Third-Party Links &amp; Tools
            </h2>
            <p>
              Our website may include links to external services such as WhatsApp and Google Maps
              for convenience. We do not control and are not responsible for the content, availability,
              or policies of third-party websites or platforms.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              8. Limitation of Liability
            </h2>
            <p>
              While we strive to keep website information accurate and uninterrupted, {SITE.name} is
              not liable for indirect or consequential losses arising from reliance on general
              website content, temporary site unavailability, or third-party service interruptions.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              9. Changes to These Terms
            </h2>
            <p>
              We may update these Terms &amp; Conditions from time to time. Continued use of the
              website after changes are posted constitutes acceptance of the revised terms.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              10. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              These Terms &amp; Conditions are governed by the laws of India. Any disputes arising
              in connection with this website or our programmes shall be subject to the exclusive
              jurisdiction of the competent courts in Pune, Maharashtra.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">11. Contact Us</h2>
            <div className="rounded-2xl border border-ivory-300 bg-white p-6 text-navy-900">
              <p className="font-display text-2xl font-semibold">{SITE.name}</p>
              <p className="mt-2 text-sm text-ink-secondary">{SITE.address}</p>
              <p className="mt-2 text-sm">
                Email:{" "}
                <a href={`mailto:${SITE.email}`} className="underline underline-offset-4">
                  {SITE.email}
                </a>{" "}
                /{" "}
                <a href={`mailto:${SITE.emailAlt}`} className="underline underline-offset-4">
                  {SITE.emailAlt}
                </a>
              </p>
              <p className="mt-1 text-sm">
                Phone:{" "}
                <a href={`tel:${SITE.phoneRaw}`} className="underline underline-offset-4">
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p className="mt-1 text-sm text-ink-secondary">{SITE.hours}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
