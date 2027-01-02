import type { Metadata } from "next";
import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { ENQUIRY_CONFIRMATION_COOKIE } from "@/lib/inquiry";

export const metadata: Metadata = {
  title: "Enquiry Received | Evolve & Empower Academy",
  alternates: { canonical: null },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default async function EnquiryConfirmationPage() {
  const receipt = (await cookies()).get(ENQUIRY_CONFIRMATION_COOKIE);
  if (receipt?.value !== "1") redirect("/contact");

  return (
    <section className="mx-auto flex min-h-[60vh] w-full max-w-2xl items-center px-5 py-24 text-center sm:px-8">
      <div className="w-full rounded-3xl border border-sage-200 bg-sage-100/70 p-8 sm:p-12">
        <CheckCircle2 aria-hidden="true" className="mx-auto h-11 w-11 text-sage-700" />
        <h1 className="mt-5 font-display text-4xl font-semibold text-navy-900">
          Thank you for your enquiry
        </h1>
        <p className="mx-auto mt-4 max-w-md text-ink-secondary">
          We’ve received your consultation request. Our counselling team will be in touch.
        </p>
        <Link href="/courses" className="mt-7 inline-flex rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800">
          Explore programmes
        </Link>
      </div>
    </section>
  );
}
