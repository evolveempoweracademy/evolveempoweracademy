"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle2, ArrowUpRight, Loader2 } from "lucide-react";
import { useConsultation } from "./ConsultationContext";
import { COURSES, SITE } from "@/data/site-data";
import { captureLeadAttribution } from "@/lib/lead-attribution";
import { buildInquiryWhatsappUrl, ENQUIRY_CONFIRMATION_PATH } from "@/lib/inquiry";

export function ConsultationModal() {
  const { isOpen, selectedCourse, setSelectedCourse, closeModal } = useConsultation();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState(SITE.whatsappUrl);
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeModal]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    const fallbackWaUrl = buildInquiryWhatsappUrl({
      name,
      phone,
      email,
      program: selectedCourse,
      message,
    });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, program: selectedCourse, message, website, attribution: captureLeadAttribution() }),
      });
      const data = await res.json();
      setWhatsappUrl(data.whatsappUrl || fallbackWaUrl);
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Please double-check your details and try again.");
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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/75 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-ivory-300 bg-ivory-50 shadow-2xl"
          >
            <div className="bg-navy-900 px-7 py-6 text-ivory-50">
              <button
                type="button"
                aria-label="Close consultation modal"
                onClick={closeModal}
                className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-ivory-200 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <h2 className="font-display text-3xl font-semibold">
                Begin Your Transformation
              </h2>
              <p className="mt-1 text-sm text-ivory-200/75">
                Share your goals and our counsellors will craft a personalized roadmap for you.
              </p>
            </div>

            <div className="px-7 py-6">
              {status === "success" ? (
                <div className="py-6 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-sage-600" />
                  <h3 className="font-display text-2xl font-semibold text-navy-900">
                    {emailSent ? "Thank you! Request Sent." : "Ready to Send on WhatsApp"}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {emailSent
                      ? "Your enquiry has been received by our counselling team. You can also send it directly on WhatsApp below for a faster reply."
                      : "Tap below to send your pre-filled enquiry directly to our counsellor on WhatsApp."}
                  </p>
                  <div className="pt-2 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-sage-700 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-sage-600"
                    >
                      Send on WhatsApp
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle");
                        closeModal();
                      }}
                      className="cursor-pointer rounded-full border border-ivory-300 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy-900 hover:bg-ivory-200"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
                    <label htmlFor="modal-website">Website</label>
                    <input
                      id="modal-website"
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-navy-900"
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
                        className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-navy-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-navy-900"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900">
                      Program of Interest
                    </label>
                    <select
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-navy-900"
                    >
                      {COURSES.map((c) => (
                        <option key={c.slug} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                      <option value="Corporate Solutions">Corporate Solutions</option>
                      <option value="General Counselling">General Counselling / Not Sure Yet</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-navy-900">
                      Your Goal (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your upcoming interview, batch preference, or question..."
                      className="w-full rounded-xl border border-ivory-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition-colors focus:border-navy-900 resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-red-50 px-3.5 py-2 text-xs text-red-700">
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

                  <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50 transition-colors hover:bg-navy-800 disabled:opacity-60"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        "Request Free Callback"
                      )}
                    </button>
                    <a
                      href={SITE.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-sage-600/40 bg-sage-100 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-sage-700 transition-colors hover:bg-sage-200"
                    >
                      WhatsApp
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
