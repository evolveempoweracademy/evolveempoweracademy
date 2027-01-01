"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ConsultationProvider } from "./ConsultationContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ConsultationModal } from "./ConsultationModal";
import { WhatsAppButton } from "./WhatsAppButton";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ConsultationProvider>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ConsultationModal />
        <WhatsAppButton />
      </ConsultationProvider>
    </MotionConfig>
  );
}
