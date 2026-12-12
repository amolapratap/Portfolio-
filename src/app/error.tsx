"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 text-ink">
      <div className="max-w-md rounded-2xl border border-line bg-surface p-8 text-center">
        <p className="font-mono text-xs tracking-widest text-accent uppercase">
          Runtime Recovery
        </p>
        <h1 className="mt-3 font-display text-2xl font-bold">
          Something unexpected happened
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Try reloading this view or returning to the homepage.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-md bg-accent px-4 py-2 text-xs font-semibold text-accent-ink"
          >
            Retry
          </button>
          <Link
            href="/"
            className="rounded-md border border-line-strong px-4 py-2 text-xs text-ink"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
