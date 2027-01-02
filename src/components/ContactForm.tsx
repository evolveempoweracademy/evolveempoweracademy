"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, ArrowUpRight } from "lucide-react";
import { COURSES, SITE } from "@/data/site-data";
import { captureLeadAttribution } from "@/lib/lead-attribution";
import { buildInquiryWhatsappUrl, ENQUIRY_CONFIRMATION_PATH } from "@/lib/inquiry";

interface ContactFormProps {
  defaultProgram?: string;
  compact?: boolean;
}

export function ContactForm({
  defaultProgram = "General Consultation",
  compact = false,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState(defaultProgram);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState(SITE.whatsappUrl);
  const [emailSent, setEmailSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    const fallbackWaUrl = buildInquiryWhatsappUrl({ name, phone, email, program, message });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, program, message, website, attribution: captureLeadAttribution() }),
      });
      const data = await res.json();
      setWhatsappUrl(data.whatsappUrl || fallbackWaUrl);
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Please check your details and try again.");
        return;
      }
      if (data.leadSaved && data.confirmationPath === ENQUIRY_CONFIRMATION_PATH) {
        window.location.assign(ENQUIRY_CONFIRMATION_PATH);
        return;
      }
      setEmailSent(Boolean(data.emailSent || data.leadSaved));
      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setWhatsappUrl(fallbackWaUrl);
      setStatus("error");
      setErrorMsg("Unable to send right now. Please message us on WhatsApp.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-sage-200 bg-sage-100/70 p-8 text-center space-y-4">
        <CheckCircle2 className="mx-auto h-11 w-11 text-sage-700" />
        <h3 className="font-display text-2xl font-semibold text-navy-900">
          {emailSent ? "Inquiry Sent — Thank You!" : "Ready to Send on WhatsApp"}
        </h3>
        <p className="text-sm text-ink-secondary max-w-md mx-auto">
          {emailSent ? (
            <>
              We&apos;ve received your consultation request for <strong>{program}</strong>. Our team will follow up. You can also message us on WhatsApp below.
            </>
          ) : (
            <>
              Tap below to send your pre-filled enquiry for <strong>{program}</strong> directly to
              our counsellor on WhatsApp.
            </>
          )}
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-sage-700 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-sage-600"
          >
            Send on WhatsApp
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="cursor-pointer rounded-full border border-navy-900/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy-900 hover:bg-white"
          >
            Send Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div className={`grid grid-cols-1 gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-navy-900 focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-navy-900 focus:bg-white"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-navy-900 focus:bg-white"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900">
            Program
          </label>
          <select
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-navy-900 focus:bg-white"
          >
            {COURSES.map((c) => (
              <option key={c.slug} value={c.title}>
                {c.title}
              </option>
            ))}
            <option value="Corporate Solutions">Corporate Solutions</option>
            <option value="General Consultation">General Consultation</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900">
          Message (Optional)
        </label>
        <textarea
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your goals, preferred batch timing (Pune offline or online), or questions..."
          className="w-full rounded-xl border border-ivory-300 bg-ivory-50 px-4 py-3 text-sm text-navy-900 outline-none transition-colors focus:border-navy-900 focus:bg-white resize-none"
        />
      </div>

      {status === "error" && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-xs text-red-700">
          <span>{errorMsg}</span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-semibold underline"
          >
            Send on WhatsApp
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-ivory-50 transition-colors hover:bg-navy-800 disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting...
          </>
        ) : (
          "Request Free Consultation"
        )}
      </button>
    </form>
  );
}
