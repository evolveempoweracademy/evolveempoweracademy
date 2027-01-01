"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Maximize2, X } from "lucide-react";
import { CERTIFICATES, type Certificate } from "@/data/site-data";

export function CertificatesGallery() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {CERTIFICATES.map((cert) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setSelected(cert)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-ivory-300 bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-navy-900/45 hover:shadow-[0_20px_40px_-20px_rgba(22,42,54,0.2)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory-200">
              <Image
                src={cert.image}
                alt={`${cert.title} certificate`}
                fill
                sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-navy-950/0 transition-colors group-hover:bg-navy-950/35 flex items-center justify-center">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory-50 text-navy-900 opacity-0 scale-90 transition-all group-hover:opacity-100 group-hover:scale-100 shadow-lg">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                <span className="inline-flex items-center gap-1">
                  <Award className="h-3 w-3" />
                  Verified
                </span>
                <span>{cert.year}</span>
              </div>
              <p className="mt-2 font-display text-lg font-semibold leading-snug text-navy-900">
                {cert.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted line-clamp-2">
                {cert.issuer}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/85 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full overflow-hidden rounded-3xl bg-ivory-50 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-navy-950/75 text-ivory-50 hover:bg-navy-950"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative aspect-[4/3] w-full bg-navy-950/5">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-contain p-3"
                />
              </div>
              <div className="border-t border-ivory-300 bg-white px-6 py-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                  {selected.issuer} · {selected.year}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-navy-900">
                  {selected.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-secondary">{selected.detail}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
