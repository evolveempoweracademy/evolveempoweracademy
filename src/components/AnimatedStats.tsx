"use client";

import React, { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

interface StatItem {
  target: number;
  decimals?: number;
  formatComma?: boolean;
  suffix: string;
  isStar?: boolean;
  label: string;
}

const ANIMATED_STATS: StatItem[] = [
  { target: 10000, formatComma: true, suffix: "+", label: "Students Counselled" },
  { target: 98, suffix: "%", label: "Satisfaction Rate" },
  { target: 15, suffix: "+", label: "Years Experience" },
  { target: 5.0, decimals: 1, suffix: "", isStar: true, label: "Google Rating" },
];

function CounterValue({ item, start }: { item: StatItem; start: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!start) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setVal(item.target));
      return () => cancelAnimationFrame(id);
    }

    const duration = 1650;
    const t0 = performance.now();
    let raf = 0;

    const step = (now: number) => {
      const u = Math.min(1, (now - t0) / duration);
      // Smooth exponential ease-out for a weighty, crisp landing
      const eased = u === 1 ? 1 : 1 - Math.pow(2, -10 * u);
      setVal(item.target * eased);
      if (u < 1) raf = requestAnimationFrame(step);
      else setVal(item.target);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, item.target]);

  const formatted = item.decimals
    ? val.toFixed(item.decimals)
    : item.formatComma
      ? Math.round(val).toLocaleString("en-US")
      : String(Math.round(val));

  return (
    <span className="inline-flex items-baseline justify-center gap-0.5 tabular-nums tracking-[-0.045em] font-medium text-navy-900">
      <span>{formatted}</span>
      {item.suffix && (
        <span className="text-ink-muted font-normal text-[0.72em] leading-none">
          {item.suffix}
        </span>
      )}
      {item.isStar && (
        <Star
          aria-hidden="true"
          className="ml-1.5 h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 fill-navy-900 text-navy-900 self-center -translate-y-1"
        />
      )}
    </span>
  );
}

export function AnimatedStats() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Academy highlights"
      className="bg-ivory-100 border-b border-ivory-300"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
          {ANIMATED_STATS.map((item, i) => (
            <div
              key={item.label}
              className={`group flex flex-col items-center text-center transition-all duration-700 ease-out ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div
                className="text-5xl sm:text-6xl lg:text-[4.75rem] xl:text-[5.5rem] leading-none"
                style={{ fontFamily: 'var(--font-hanken-grotesk), "Hanken Grotesk", sans-serif' }}
              >
                <CounterValue item={item} start={visible} />
              </div>

              <span
                aria-hidden="true"
                className={`mt-5 h-px bg-navy-900/25 transition-all duration-700 ease-out ${
                  visible ? "w-10" : "w-0"
                }`}
                style={{ transitionDelay: `${i * 90 + 250}ms` }}
              />

              <p className="mt-3.5 text-sm font-medium text-ink-secondary">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
