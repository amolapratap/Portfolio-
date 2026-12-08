"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  Mail,
  Layers,
  GraduationCap,
  Cpu,
  Award,
  Radio,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { HudCorners } from "./MotionPrimitives";
import { SciFiCanvas } from "./SciFiCanvas";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const resumeHref = PROFILE.links.externalResumeUrl || "/resume";
  const isExternalResume = Boolean(PROFILE.links.externalResumeUrl);

  const containerMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 1, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
      };

  const cardMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 1, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: {
          duration: 0.35,
          delay: 0.04,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      };

  return (
    <section className="relative overflow-hidden border-b border-white/10 pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Interactive sci-fi orbital mesh + architectural grid + scanlines */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_82%)]"
      />
      <SciFiCanvas />
      <div
        aria-hidden="true"
        className="bg-hud-scanlines pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,255,46,0.1)_0%,rgba(34,211,238,0.05)_42%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Futuristic editorial introduction */}
          <motion.div {...containerMotion} className="lg:col-span-7">
            <div className="mb-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-lg border border-[#c8ff2e]/25 bg-[#0b0e13]/90 px-3 py-1.5 font-mono text-[10px] tracking-wider text-[#a1a7b3] uppercase shadow-[0_0_24px_rgba(200,255,46,0.06)] sm:rounded-full sm:px-3.5 sm:text-[11px]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c8ff2e]" />
              <span className="text-[#c8ff2e]">SYS // ONLINE</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>B.Tech CSE {PROFILE.collegeBatch}</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="text-[#f4f5f7]">{PROFILE.location}</span>
            </div>

            <p className="font-mono text-sm font-medium tracking-wide text-[#c8ff2e] sm:text-base">
              {PROFILE.heroGreeting}
            </p>

            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#f4f5f7] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {PROFILE.heroHeadline}
            </h1>

            <blockquote className="mt-5 border-l-2 border-[#c8ff2e] pl-4 font-display text-xl font-medium tracking-tight text-[#f4f5f7]/95 sm:text-2xl">
              &ldquo;{PROFILE.heroQuote}&rdquo;
            </blockquote>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a1a7b3] sm:text-lg">
              {PROFILE.heroSupporting}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-[#c8ff2e] px-5 py-3 text-sm font-semibold text-[#050608] shadow-[0_0_28px_rgba(200,255,46,0.22)] transition-all hover:bg-[#d8ff66]"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#0b0e13]/90 px-5 py-3 text-sm font-medium text-[#f4f5f7] transition-colors hover:border-[#c8ff2e]/45 hover:bg-[#11161f]"
              >
                Get In Touch
              </a>

              {isExternalResume ? (
                <a
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-transparent px-4 py-3 font-mono text-xs font-medium text-[#a1a7b3] transition-colors hover:border-[#c8ff2e]/40 hover:text-[#f4f5f7]"
                >
                  <FileText className="h-4 w-4 text-[#c8ff2e]" />
                  Resume
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <Link
                  href={resumeHref}
                  className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-transparent px-4 py-3 font-mono text-xs font-medium text-[#a1a7b3] transition-colors hover:border-[#c8ff2e]/40 hover:text-[#f4f5f7]"
                >
                  <FileText className="h-4 w-4 text-[#c8ff2e]" />
                  View / Print CV
                </Link>
              )}
            </div>

            {/* Direct Profile Links */}
            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a1a7b3] transition-colors hover:text-[#c8ff2e]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{PROFILE.links.githubHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a1a7b3] transition-colors hover:text-[#c8ff2e]"
              >
                <LinkedInIcon className="h-4 w-4" />
                <span>{PROFILE.links.linkedinHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={`mailto:${PROFILE.links.email}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a1a7b3] transition-colors hover:text-[#c8ff2e]"
              >
                <Mail className="h-4 w-4" />
                <span>{PROFILE.links.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Sci-Fi HUD Engineering Telemetry Panel */}
          <motion.aside
            {...cardMotion}
            aria-label="Engineering System Profile"
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#0b0e13]/92 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-6">
              <HudCorners />

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-[#c8ff2e] uppercase">
                    <Radio className="h-3 w-3 animate-pulse" />
                    Telemetry // System Profile
                  </p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-[#f4f5f7]">
                    Active Build Matrix
                  </h2>
                </div>
                <span className="rounded border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-300">
                  {PROFILE.domainLabel}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-white/[0.07]">
                <div className="flex items-start gap-3.5 py-3.5">
                  <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#c8ff2e]" />
                  <div className="min-w-0 flex-1">
                    <dt className="font-mono text-[10px] tracking-wider text-[#6b7280] uppercase">
                      Deployed Flagship
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#f4f5f7]">
                      AlphaResult — Web & Google Play Android
                    </dd>
                    <dd className="mt-1 font-mono text-[11px] text-[#a1a7b3]">
                      alpharesult.in · Testing: digitalattendance.online
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-3.5">
                  <Layers className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <div className="min-w-0 flex-1">
                    <dt className="font-mono text-[10px] tracking-wider text-[#6b7280] uppercase">
                      Primary Stack
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {[
                        "Next.js",
                        "React Native",
                        "TypeScript",
                        "Python",
                        "FastAPI",
                        "MongoDB",
                      ].map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-[#11161f] px-2 py-0.5 font-mono text-[11px] text-[#f4f5f7]"
                        >
                          {tech}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 py-3.5">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#c8ff2e]" />
                  <div className="min-w-0 flex-1">
                    <dt className="font-mono text-[10px] tracking-wider text-[#6b7280] uppercase">
                      Academic Track
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#f4f5f7]">
                      B.Tech CSE · KEC Katihar ({PROFILE.collegeBatch})
                    </dd>
                    <dd className="mt-0.5 text-xs text-[#a1a7b3]">
                      IIT Madras BS (Ongoing) — Diplomas in Data Science &
                      Programming Completed
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3.5">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#c8ff2e]" />
                  <div className="min-w-0 flex-1">
                    <dt className="font-mono text-[10px] tracking-wider text-[#6b7280] uppercase">
                      Honors
                    </dt>
                    <dd className="mt-0.5 text-xs leading-relaxed text-[#a1a7b3]">
                      NPTEL Believer (IIT Kharagpur) · Multi-event technical
                      winner (Techfusion&apos;25, TechFest&apos;24,
                      Techfusion&apos;24)
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <a
                  href="#alpharesult"
                  className="font-mono text-xs font-medium text-[#c8ff2e] transition-opacity hover:opacity-80"
                >
                  Inspect Flagship Build &rarr;
                </a>
                <Link
                  href="/resume"
                  className="font-mono text-xs text-[#a1a7b3] underline decoration-white/20 underline-offset-4 transition-colors hover:text-[#f4f5f7]"
                >
                  Printable CV
                </Link>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
