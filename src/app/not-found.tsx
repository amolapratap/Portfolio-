import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-architectural-grid flex min-h-screen flex-col items-center justify-center bg-[#08090b] px-4 text-center text-[#f4f5f7]">
      <div className="max-w-md rounded-2xl border border-white/10 bg-[#0e1116] p-8">
        <p className="font-mono text-xs tracking-widest text-[#c8ff2e] uppercase">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#a1a7b3]">
          The route you requested does not exist on amolpratap.com. Return to
          the main portfolio or view the printable CV.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#c8ff2e] px-4 py-2.5 text-xs font-semibold text-[#08090b] transition-colors hover:bg-[#d8ff66]"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/resume"
            className="inline-flex items-center rounded-md border border-white/15 bg-[#141820] px-4 py-2.5 font-mono text-xs text-[#f4f5f7] transition-colors hover:border-white/30"
          >
            View CV
          </Link>
        </div>
      </div>
    </main>
  );
}
