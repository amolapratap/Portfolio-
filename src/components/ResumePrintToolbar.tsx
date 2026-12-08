"use client";

import Link from "next/link";
import { ArrowLeft, Printer, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ResumePrintToolbar() {
  return (
    <div className="no-print sticky top-0 z-40 border-b border-white/10 bg-[#08090b]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#a1a7b3] transition-colors hover:text-[#f4f5f7]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to amolpratap.com
        </Link>

        <div className="flex items-center gap-2.5">
          {PROFILE.links.externalResumeUrl ? (
            <a
              href={PROFILE.links.externalResumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0e1116] px-3 py-2 font-mono text-xs text-[#f4f5f7] transition-colors hover:border-[#c8ff2e]/40"
            >
              External PDF
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-md bg-[#c8ff2e] px-4 py-2 font-mono text-xs font-semibold text-[#08090b] transition-colors hover:bg-[#d8ff66]"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
}
