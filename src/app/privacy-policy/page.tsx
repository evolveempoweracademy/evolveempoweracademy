import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageSchema } from "@/components/StructuredData";
import { SITE } from "@/data/site-data";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Evolve & Empower Academy",
  description:
    "How Evolve & Empower Academy collects, uses, stores, and protects personal information shared through our website, enquiry forms, and communication channels.",
  path: "/privacy-policy",
});

const LAST_UPDATED = "2 January 2027";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageSchema name="Privacy Policy" path="/privacy-policy" />

      <section className="relative bg-navy-950 pb-16 pt-32 text-ivory-50 lg:pb-20 lg:pt-40">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <h1 className="font-display text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-6xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-ivory-200/75">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="bg-ivory-100 py-16 lg:py-24">
        <div className="mx-auto max-w-4xl space-y-10 px-5 text-sm leading-relaxed text-ink-secondary sm:px-8 sm:text-[15px]">
          <div className="space-y-3">
            <h2 className="font-display text-3xl font-semibold text-navy-900">1. Overview</h2>
            <p>
              {SITE.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) respects your
              privacy and is committed to protecting the personal information you share with us
              through{" "}
              <Link href="/" className="font-medium text-navy-900 underline underline-offset-4">
                {SITE.url.replace("https://", "")}
              </Link>
              , our enquiry forms, phone calls, email, and WhatsApp communication.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              2. Information We Collect
            </h2>
            <p>When you interact with our website or submit an enquiry, we may collect:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Contact details such as your name, phone number, and email address.</li>
              <li>Course or consultation preferences and any message you choose to share.</li>
              <li>
                Basic referral or campaign attribution details (such as landing page and source
                parameters) saved locally in your browser to help us understand how enquiries reach
                us.
              </li>
              <li>
                Your cookie consent choice stored locally in your browser under{" "}
                <code className="rounded bg-ivory-200 px-1.5 py-0.5 text-xs text-navy-900">
                  eea_cookie_consent
                </code>
                .
              </li>
            </ul>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              3. How We Use Your Information
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>To respond to consultation requests, course questions, and batch enquiries.</li>
              <li>To share programme schedules, eligibility notes, and fee information you asked for.</li>
              <li>To coordinate follow-ups by phone, email, or WhatsApp at your request.</li>
              <li>To maintain, secure, and improve our website and enquiry experience.</li>
            </ul>
            <p>We do not sell, rent, or trade your personal information to third parties.</p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              4. Cookies &amp; Browser Storage
            </h2>
            <p>
              Our website uses essential cookies and local browser storage to support core features
              such as form handling, session security, and remembering your cookie banner choice.
              When you choose <strong>Allow Cookies</strong> or <strong>Decline</strong>, we save
              that preference in your browser. You can clear cookies or local storage at any time
              from your browser settings.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              5. Third-Party Services
            </h2>
            <p>
              To operate this website and respond to enquiries, we rely on trusted third-party
              service providers, each governed by its own privacy terms:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Website hosting and infrastructure (Vercel).</li>
              <li>Email delivery for enquiry notifications (Resend).</li>
              <li>Direct messaging links when you choose to message us on WhatsApp.</li>
              <li>Embedded location maps on our Contact page (Google Maps).</li>
            </ul>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              6. Data Security &amp; Retention
            </h2>
            <p>
              We take reasonable administrative and technical measures to protect personal
              information submitted through our website against unauthorized access, loss, or
              misuse. Enquiry records are retained only for as long as needed to support your
              request, enrolment, or applicable legal obligations.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              7. Your Privacy Rights
            </h2>
            <p>
              In line with applicable Indian law, including the Digital Personal Data Protection
              Act, 2023, you may contact us to request access to, correction of, or deletion of the
              personal information you have shared with us, or to withdraw consent for follow-up
              communications.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              8. Programmes for Teens &amp; Minors
            </h2>
            <p>
              For online wellbeing programmes designed for learners under 18 years of age,
              enquiries, registrations, and sharing of personal information should be completed with
              the knowledge and consent of a parent or legal guardian.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">
              9. Updates to This Policy
            </h2>
            <p>
              We may revise this Privacy Policy occasionally to reflect operational or legal
              updates. The latest version will always be published on this page with the updated
              date shown above.
            </p>
          </div>

          <div className="space-y-3 border-t border-ivory-300 pt-8">
            <h2 className="font-display text-3xl font-semibold text-navy-900">10. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy or your personal data, reach us at:</p>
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
