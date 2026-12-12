"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, FileText, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#alpharesult", label: "AlphaResult" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const resumeHref = PROFILE.links.externalResumeUrl || "/resume";
  const isExternalResume = Boolean(PROFILE.links.externalResumeUrl);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-canvas/85 shadow-lg backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-md py-1 focus-visible:outline-none"
          aria-label="Amol Pratap — Home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-accent/55 bg-surface font-display text-sm font-bold tracking-tight text-ink shadow-[0_0_16px_var(--accent-glow)] transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
            {PROFILE.initials}
          </span>
          <span className="font-mono text-xs tracking-wider text-ink-muted transition-colors group-hover:text-ink">
            {PROFILE.domainLabel}
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-line bg-surface/80 px-2 py-1 backdrop-blur-md lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 font-mono text-[11px] tracking-wide text-ink-muted transition-colors hover:bg-elevated hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeSwitcher />

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Amol Pratap on GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition-colors hover:border-accent/45 hover:text-accent"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Amol Pratap on LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition-colors hover:border-accent/45 hover:text-accent"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          {isExternalResume ? (
            <a
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-accent/45 bg-accent/10 px-3.5 font-mono text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accent-ink"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <Link
              href={resumeHref}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-accent/45 bg-accent/10 px-3.5 font-mono text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accent-ink"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume / CV
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface text-ink"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="border-b border-line bg-canvas/95 px-4 pb-6 pt-3 backdrop-blur-xl lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 font-mono text-sm text-ink-muted transition-colors hover:bg-elevated hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 border-t border-line pt-4">
            <ThemeSwitcher compact />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2.5 text-xs font-medium text-ink"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2.5 text-xs font-medium text-ink"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            {isExternalResume ? (
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-3 py-2.5 font-mono text-xs font-semibold text-accent-ink"
              >
                <FileText className="h-4 w-4" />
                Resume
              </a>
            ) : (
              <Link
                href={resumeHref}
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-3 py-2.5 font-mono text-xs font-semibold text-accent-ink"
              >
                <FileText className="h-4 w-4" />
                Resume / CV
              </Link>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
