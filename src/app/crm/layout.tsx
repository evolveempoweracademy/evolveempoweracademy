import React from "react";
import "@/styles/crm.theme.css";

export const metadata = {
  title: { absolute: "Evolve CRM | Evolve & Empower Academy" },
  description: "Lead management for the Evolve & Empower Academy sales team",
  robots: { index: false, follow: false, noarchive: true },
  alternates: { canonical: null },
};

export default function RootCrmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="crm-root w-full min-h-screen bg-[#faf8f3] text-[#162a36]">{children}</div>;
}
