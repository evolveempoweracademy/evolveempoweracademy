import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { COURSES, SITE } from "@/data/site-data";

export function Footer() {
  const year = 2027;
  return (
    <footer className="bg-navy-950 text-ivory-100 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              aria-label="Evolve & Empower Academy home"
              className="inline-flex items-center rounded-2xl bg-ivory-50 px-5 py-3 transition-opacity hover:opacity-90"
            >
              <Image
                src="/images/logo-trimmed.png"
                alt="Evolve & Empower Academy"
                width={312}
                height={263}
                className="h-[80px] w-auto object-contain"
              />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-ivory-200/75">
              Short-term, practical training designed to build genuine confidence, fluent
              communication, aviation readiness, and holistic well-being — led by Dr. Nabanita Dey.
            </p>

            <p className="font-display italic text-lg text-ivory-200/65">
              &ldquo;{SITE.tagline}&rdquo;
            </p>
          </div>

          {/* Programs Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory-200/65">
              Programs
            </h3>
            <ul className="mt-5 space-y-2.5">
              {COURSES.map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="text-sm text-ivory-200/75 transition-colors hover:text-ivory-50"
                  >
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Academy Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory-200/65">
              Academy
            </h3>
            <ul className="mt-5 space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/courses", label: "All Courses" },
                { href: "/career-readiness-centre", label: "Career Support" },
                { href: "/#flagship", label: "Professional Excellence" },
                { href: "/about", label: "About Dr. Dey" },
                { href: "/testimonials", label: "Google Reviews" },
                { href: "/contact", label: "Contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ivory-200/75 transition-colors hover:text-ivory-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory-200/65">
              Visit &amp; Connect
            </h3>
            <div className="space-y-3.5 text-sm text-ivory-200/75">
              <a
                href={SITE.mapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-ivory-50"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ivory-200/65" />
                <span>{SITE.address}</span>
              </a>
              <a
                href={`tel:${SITE.phoneRaw}`}
                className="flex items-center gap-3 transition-colors hover:text-ivory-50"
              >
                <Phone className="h-4 w-4 shrink-0 text-ivory-200/65" />
                <span>{SITE.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 break-all transition-colors hover:text-ivory-50"
              >
                <Mail className="h-4 w-4 shrink-0 text-ivory-200/65" />
                <span>{SITE.email}</span>
              </a>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ivory-200/65" />
                <span>{SITE.hours}</span>
              </div>
            </div>

            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ivory-50 transition-colors hover:bg-ivory-50 hover:text-navy-950"
            >
              Chat on WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ivory-200/55 sm:flex-row sm:items-center">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition-colors hover:text-ivory-50">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-ivory-50">
              Terms &amp; Conditions
            </Link>
            <span>{SITE.addressShort}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
