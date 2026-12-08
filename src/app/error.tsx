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
    <main className="flex min-h-screen items-center justify-center bg-[#08090b] px-4 text-[#f4f5f7]">
      <div className="max-w-md rounded-2xl border border-white/10 bg-[#0e1116] p-8 text-center">
        <p className="font-mono text-xs tracking-widest text-[#c8ff2e] uppercase">
          Runtime Recovery
        </p>
        <h1 className="mt-3 font-display text-2xl font-bold">
          Something unexpected happened
        </h1>
        <p className="mt-2 text-sm text-[#a1a7b3]">
          Try reloading this view or returning to the homepage.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-md bg-[#c8ff2e] px-4 py-2 text-xs font-semibold text-[#08090b]"
          >
            Retry
          </button>
          <Link
            href="/"
            className="rounded-md border border-white/15 px-4 py-2 text-xs text-[#f4f5f7]"
          >
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
