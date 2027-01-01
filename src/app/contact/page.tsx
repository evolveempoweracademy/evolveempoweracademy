import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site-data";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Free Consultation",
  description: `Visit ${SITE.name} at ${SITE.address} or call ${SITE.phoneDisplay} to book your free consultation.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="relative bg-navy-950 text-ivory-50 pt-32 pb-16 lg:pt-36 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 editorial-grid opacity-35 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="font-display text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Let&apos;s Begin Your{" "}
            <span className="italic font-normal text-ivory-200">Journey</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory-200/80">
            Book a free consultation, inquire about our 45-day flagship batch, or visit our campus
            in Amanora Park Town, Pune.
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-ivory-300 bg-white p-7 space-y-6">
                <h2 className="font-display text-3xl font-semibold text-navy-900">
                  Contact Details
                </h2>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory-200 text-navy-900">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Viman Nagar Center
                      </p>
                      <p className="mt-1 font-medium text-navy-900">{SITE.address}</p>
                      <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Hadapsar Center
                      </p>
                      <p className="mt-1 text-xs text-ink-secondary">{SITE.addressSecondary}</p>
                      <a
                        href={SITE.mapsLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:underline"
                      >
                        Open in Google Maps
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory-200 text-navy-900">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={`tel:${SITE.phoneRaw}`}
                        className="mt-1 block font-semibold text-navy-900 hover:text-navy-900"
                      >
                        {SITE.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory-200 text-navy-900">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Email
                      </p>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="mt-1 block break-all font-semibold text-navy-900 hover:text-navy-900"
                      >
                        {SITE.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory-200 text-navy-900">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        Hours
                      </p>
                      <p className="mt-1 font-medium text-navy-900">{SITE.hours}</p>
                    </div>
                  </div>
                </div>

                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sage-700 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-sage-600"
                >
                  Message Us on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-ivory-300 bg-white p-8 shadow-[0_24px_60px_-28px_rgba(22,42,54,0.18)]">
                <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
                  Request a Callback
                </h2>
                <p className="mt-2 mb-6 text-sm text-ink-secondary">
                  Share your contact details and goals — we&apos;ll prepare a personalized learning
                  plan with transparent fee details.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-ivory-300 bg-white shadow-sm">
            <iframe
              title="Evolve & Empower Academy Location Map"
              src={SITE.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[380px] w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
