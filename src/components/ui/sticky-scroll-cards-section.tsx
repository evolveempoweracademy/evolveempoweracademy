"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

export interface StickyScrollCardItem {
  id: string;
  index: string;
  title: string;
  description: string;
  meta: string;
  fee?: string;
  href?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  tone: "ivory" | "navy" | "linen" | "slate" | "sage";
}

const TONE_CLASSES: Record<StickyScrollCardItem["tone"], string> = {
  ivory: "bg-ivory-100 text-navy-900 border-ivory-300",
  navy: "bg-navy-900 text-ivory-50 border-white/12",
  linen: "bg-ivory-200 text-navy-900 border-ivory-300",
  slate: "bg-navy-800 text-ivory-50 border-white/12",
  sage: "bg-sage-100 text-navy-900 border-sage-200",
};

function StickyCard({
  item,
  idx,
  total,
  progress,
  reducedMotion,
}: {
  item: StickyScrollCardItem;
  idx: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const start = idx / total;
  const targetScale = 1 - (total - 1 - idx) * 0.025;
  const scale = useTransform(progress, [start, 1], [1, reducedMotion ? 1 : targetScale]);

  return (
    <div
      style={{ top: `calc(var(--stack-base) + ${idx} * var(--stack-step))` }}
      className="sticky will-change-transform"
    >
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className={`grid overflow-hidden rounded-3xl border shadow-[0_-10px_40px_-20px_rgba(0,0,0,0.45)] md:h-[420px] md:grid-cols-12 lg:h-[440px] ${TONE_CLASSES[item.tone]}`}
      >
        {/* Text side */}
        <div className="flex flex-col justify-between p-7 sm:p-9 md:col-span-6 lg:p-11">
          <div className="flex items-center justify-between gap-4 text-xs font-medium lining-nums tabular-nums opacity-65">
            <span>{item.index}</span>
            <span>{item.meta}</span>
          </div>

          <div className="mt-8 md:mt-0">
            <h3 className="font-display text-3xl font-semibold leading-[1.08] sm:text-4xl lg:text-[2.5rem]">
              {item.title}
            </h3>
            <p className="mt-3.5 max-w-md text-sm leading-relaxed opacity-75 sm:text-[15px]">
              {item.description}
            </p>
            {(item.fee || item.href) && (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-current/15 pt-4">
                {item.fee && (
                  <p className="font-display text-2xl font-semibold lining-nums tabular-nums sm:text-3xl">
                    {item.fee}
                  </p>
                )}
                {item.href && (
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] opacity-85 transition-opacity hover:opacity-100"
                  >
                    View Details
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Full uncropped photo side */}
        <div className="p-3 pt-0 sm:p-4 sm:pt-0 md:col-span-6 md:p-4 lg:p-5">
          <div className="relative h-56 w-full overflow-hidden rounded-2xl bg-navy-950 sm:h-64 md:h-full">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(min-width: 1280px) 580px, (min-width: 768px) 48vw, 100vw"
              style={{ objectPosition: item.imagePosition ?? "50% 35%" }}
              className="object-cover"
              priority={idx === 0}
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function StickyFeatureSection({
  items,
  className = "",
}: {
  items: StickyScrollCardItem[];
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col gap-10 md:gap-16 lg:gap-20 [--stack-base:86px] [--stack-step:8px] md:[--stack-base:94px] md:[--stack-step:16px] ${className}`}
    >
      {items.map((item, idx) => (
        <StickyCard
          key={item.id}
          item={item}
          idx={idx}
          total={items.length}
          progress={scrollYProgress}
          reducedMotion={reducedMotion}
        />
      ))}
    </div>
  );
}
