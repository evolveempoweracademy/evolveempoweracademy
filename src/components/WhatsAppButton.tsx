"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { SITE } from "@/data/site-data";

export function WhatsAppButton() {
  return (
    <a
      href={SITE.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Evolve & Empower Academy on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#1F6E5A] px-4 py-3 text-white shadow-[0_12px_32px_-6px_rgba(22,42,54,0.45)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#195a49]"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300/50" />
        <MessageCircle className="relative h-5 w-5" />
      </span>
      <span className="hidden text-xs font-semibold tracking-wide sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
