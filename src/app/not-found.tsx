import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center bg-ivory-100 px-5 pt-28 pb-20">
      <div className="max-w-lg text-center space-y-5">
        <p className="font-display text-7xl font-light text-navy-900">404</p>
        <h1 className="font-display text-4xl font-semibold text-navy-900">
          Page Not Found
        </h1>
        <p className="text-sm text-ink-secondary">
          The page you are looking for may have moved. Explore our programs or return home.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-ivory-50 hover:bg-navy-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return Home
          </Link>
          <Link
            href="/courses"
            className="inline-flex items-center rounded-full border border-navy-900/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-navy-900 hover:bg-ivory-200"
          >
            Explore Programs
          </Link>
        </div>
      </div>
    </section>
  );
}
