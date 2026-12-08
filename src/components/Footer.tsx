import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050608] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[#f4f5f7]">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-[#6b7280]">{PROFILE.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[#a1a7b3]">
          <a
            href={`mailto:${PROFILE.links.email}`}
            className="transition-colors hover:text-[#c8ff2e]"
          >
            {PROFILE.links.email}
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#c8ff2e]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#c8ff2e]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.links.alphaResult}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#c8ff2e]"
          >
            AlphaResult
          </a>
          <Link
            href="/resume"
            className="transition-colors hover:text-[#c8ff2e]"
          >
            Resume / CV
          </Link>
        </div>
      </div>
    </footer>
  );
}
