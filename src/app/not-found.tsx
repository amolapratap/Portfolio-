import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-architectural-grid flex min-h-screen flex-col items-center justify-center bg-canvas px-4 text-center text-ink">
      <div className="max-w-md rounded-2xl border border-line bg-surface p-8">
        <p className="font-mono text-xs tracking-widest text-accent uppercase">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          The route you requested does not exist on amolpratap.com. Return to
          the main portfolio or view the printable CV.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-xs font-semibold text-accent-ink transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/resume"
            className="inline-flex items-center rounded-md border border-line-strong bg-elevated px-4 py-2.5 font-mono text-xs text-ink transition-colors hover:border-accent/45"
          >
            View CV
          </Link>
        </div>
      </div>
    </main>
  );
}
