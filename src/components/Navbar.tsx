"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { COURSES, SITE, type CourseCategory } from "@/data/site-data";
import { useConsultation } from "./ConsultationContext";

const CATEGORY_ORDER: CourseCategory[] = [
  "Career & Communication",
  "Aviation & Presence",
  "Holistic Wellness",
];

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { openModal } = useConsultation();
  const [scrolled, setScrolled] = useState(false);
  const [programsOpen, setProgramsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProgramsOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const overHero = false;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || programsOpen || mobileOpen
            ? "bg-ivory-100/95 backdrop-blur-md border-b border-ivory-300 shadow-[0_8px_30px_-20px_rgba(22,42,54,0.22)]"
            : "bg-ivory-100/80 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 py-1.5 transition-opacity hover:opacity-85"
            aria-label="Evolve & Empower Academy home"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/images/logo-trimmed.png"
              alt="Evolve & Empower Academy"
              width={312}
              height={263}
              priority
              className="h-[60px] w-auto object-contain sm:h-[66px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className={`text-sm font-medium transition-colors ${
                pathname === "/"
                  ? overHero
                    ? "text-ivory-50"
                    : "text-navy-900"
                  : overHero
                  ? "text-ivory-100/90 hover:text-white"
                  : "text-ink-secondary hover:text-navy-900"
              }`}
            >
              Home
            </Link>

            {/* Programs Mega Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setProgramsOpen(true)}
              onMouseLeave={() => setProgramsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProgramsOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer ${
                  pathname.startsWith("/courses")
                    ? overHero
                      ? "text-ivory-50"
                      : "text-navy-900"
                    : overHero
                    ? "text-ivory-100/90 hover:text-white"
                    : "text-ink-secondary hover:text-navy-900"
                }`}
              >
                Programs
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    programsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {programsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-4"
                  >
                    <div className="rounded-2xl border border-ivory-300 bg-ivory-50 p-6 shadow-[0_24px_60px_-20px_rgba(15,31,40,0.28)]">
                      <div className="grid grid-cols-3 gap-6">
                        {CATEGORY_ORDER.map((category) => {
                          const items = COURSES.filter((c) => c.category === category);
                          return (
                            <div key={category}>
                              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-900">
                                {category}
                              </p>
                              <ul className="space-y-1">
                                {items.map((course) => (
                                  <li key={course.slug}>
                                    <Link
                                      href={`/courses/${course.slug}`}
                                      onClick={() => setProgramsOpen(false)}
                                      className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-sm text-navy-900 transition-colors hover:bg-ivory-200/75"
                                    >
                                      <span className="font-medium">{course.title}</span>
                                      <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-navy-900 group-hover:opacity-100" />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-ivory-300 pt-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-700">
                            Flagship Intensive
                          </p>
                          <p className="text-sm text-navy-900">
                            45-Day Personality Development &amp; Employability Skills · ₹25,000
                          </p>
                        </div>
                        <Link
                          href="/courses"
                          onClick={() => setProgramsOpen(false)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-4 py-2 text-xs font-semibold text-ivory-50 transition-colors hover:bg-navy-800"
                        >
                          View All Programs
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    active
                      ? overHero
                        ? "text-ivory-50"
                        : "text-navy-900"
                      : overHero
                      ? "text-ivory-100/90 hover:text-white"
                      : "text-ink-secondary hover:text-navy-900"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${SITE.phoneRaw}`}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide transition-colors ${
                overHero
                  ? "text-ivory-100/90 hover:text-ivory-50"
                  : "text-navy-900 hover:text-navy-900"
              }`}
            >
              <Phone className="h-3.5 w-3.5" />
              {SITE.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => openModal()}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all ${
                overHero
                  ? "bg-ivory-50 text-navy-950 hover:bg-white"
                  : "bg-navy-900 text-ivory-50 hover:bg-navy-800"
              }`}
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              overHero
                ? "border-white/25 text-ivory-50 hover:bg-white/10"
                : "border-ivory-300 text-navy-900 hover:bg-ivory-200"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-navy-950/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="ml-auto flex h-full w-full max-w-sm flex-col overflow-y-auto bg-ivory-100 px-6 pb-8 pt-24 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-1 border-b border-ivory-300 pb-5">
                {[
                  { href: "/", label: "Home" },
                  { href: "/courses", label: "All Programs" },
                  { href: "/about", label: "About Dr. Nabanita Dey" },
                  { href: "/testimonials", label: "Google Reviews" },
                  { href: "/contact", label: "Contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-3 py-2.5 text-lg font-display font-semibold transition-colors ${
                      pathname === item.href
                        ? "bg-ivory-200 text-navy-900"
                        : "text-navy-900 hover:bg-ivory-200/70"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="py-5">
                <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-navy-900">
                  Our 9 Programs
                </p>
                <div className="grid grid-cols-1 gap-1">
                  {COURSES.map((course) => (
                    <Link
                      key={course.slug}
                      href={`/courses/${course.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-ink-secondary hover:bg-ivory-200/70 hover:text-navy-900"
                    >
                      <span>{course.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-auto space-y-3 border-t border-ivory-300 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openModal();
                  }}
                  className="w-full cursor-pointer rounded-full bg-navy-900 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50"
                >
                  Book Free Consultation
                </button>
                <a
                  href={`tel:${SITE.phoneRaw}`}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-navy-900/20 px-5 py-2.5 text-sm font-medium text-navy-900"
                >
                  <Phone className="h-4 w-4 text-navy-900" />
                  {SITE.phoneDisplay}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
