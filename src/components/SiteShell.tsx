"use client";

import React, { useEffect } from "react";
import { captureLeadAttribution } from "@/lib/lead-attribution";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { ConsultationProvider } from "./ConsultationContext";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ConsultationModal } from "./ConsultationModal";
import { WhatsAppButton } from "./WhatsAppButton";
import { CookieConsent } from "./CookieConsent";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    if (!pathname.startsWith("/crm")) captureLeadAttribution();
  }, [pathname]);
  if (pathname === "/crm" || pathname.startsWith("/crm/")) return <>{children}</>;
  return (
    <MotionConfig reducedMotion="user">
      <ConsultationProvider>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ConsultationModal />
        <WhatsAppButton />
        <CookieConsent />
      </ConsultationProvider>
    </MotionConfig>
  );
}
