"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

const STORAGE_KEY = "eea_cookie_consent";
const EVENT_NAME = "eea:cookie-consent";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "unavailable";
  }
}

function getServerSnapshot() {
  return "ssr";
}

export function CookieConsent() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (consent !== "") return null;

  const choose = (value: "accepted" | "declined") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage errors in private/restricted browsers
    }
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: value }));
  };

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed bottom-20 left-4 right-4 z-50 rounded-2xl border border-ivory-300 bg-ivory-50/95 p-5 text-navy-900 shadow-[0_20px_50px_-20px_rgba(14,51,40,0.35)] backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-900 text-ivory-50">
          <Cookie className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="space-y-2">
          <p className="font-display text-xl font-semibold leading-none text-navy-900">
            We use cookies
          </p>
          <p className="text-xs leading-relaxed text-ink-secondary">
            We use essential cookies and local storage to keep this site working smoothly and
            remember your preferences. Read our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-navy-900 underline underline-offset-2 hover:opacity-75"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="flex-1 cursor-pointer rounded-full bg-navy-900 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-ivory-50 transition-colors hover:bg-navy-800"
        >
          Allow Cookies
        </button>
        <button
          type="button"
          onClick={() => choose("declined")}
          className="cursor-pointer rounded-full border border-ivory-300 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-navy-900 transition-colors hover:bg-ivory-200"
        >
          Decline
        </button>
      </div>
    </aside>
  );
}
