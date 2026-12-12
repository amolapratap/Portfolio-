"use client";

import Link from "next/link";
import { ArrowLeft, Printer, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function ResumePrintToolbar() {
  return (
    <div className="no-print sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to amolpratap.com
        </Link>

        <div className="flex items-center gap-2.5">
          <ThemeSwitcher />

          {PROFILE.links.externalResumeUrl ? (
            <a
              href={PROFILE.links.externalResumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-xs text-ink transition-colors hover:border-accent/45"
            >
              External PDF
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : null}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 font-mono text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
}
