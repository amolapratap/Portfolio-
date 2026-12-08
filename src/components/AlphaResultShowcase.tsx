"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  FileCheck2,
  Globe,
  Layers,
  Lock,
  Smartphone,
  Calculator,
  BookOpen,
} from "lucide-react";
import { ALPHA_RESULT } from "@/data/portfolio";
import {
  HudCorners,
  Reveal,
  SectionHeading,
  StatusBadge,
} from "./MotionPrimitives";

type PreviewTab = "web" | "android" | "architecture";

const PREVIEW_TABS: {
  id: PreviewTab;
  label: string;
  shortLabel: string;
  icon: typeof Globe;
}[] = [
  { id: "web", label: "Web Platform", shortLabel: "Web", icon: Globe },
  { id: "android", label: "Android App", shortLabel: "Android", icon: Smartphone },
  {
    id: "architecture",
    label: "System Architecture",
    shortLabel: "Architecture",
    icon: Layers,
  },
];

export function AlphaResultShowcase() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("web");

  return (
    <section
      id="alpharesult"
      className="scroll-mt-20 border-b border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Flagship Production System"
            title="AlphaResult — Web & Android Academic Platform"
            description="Built and operated end-to-end for Bihar Engineering University (BEU) students across web and Google Play."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b0e13]">
            <HudCorners />

            {/* Top Case Study Banner */}
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-[#11161f]/80 px-5 py-5 sm:flex-row sm:items-center sm:px-8">
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge status={ALPHA_RESULT.status} />
                <span className="font-mono text-xs text-[#a1a7b3]">
                  {ALPHA_RESULT.category}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {ALPHA_RESULT.websiteUrl ? (
                  <a
                    href={ALPHA_RESULT.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#c8ff2e] px-4 py-2 text-xs font-semibold text-[#050608] transition-colors hover:bg-[#d8ff66]"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Visit alpharesult.in
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}

                {ALPHA_RESULT.playStoreUrl ? (
                  <a
                    href={ALPHA_RESULT.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#050608] px-4 py-2 text-xs font-medium text-[#f4f5f7] transition-colors hover:border-[#c8ff2e]/45 hover:text-[#c8ff2e]"
                  >
                    <Smartphone className="h-3.5 w-3.5 text-[#c8ff2e]" />
                    Google Play Store
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>
            </div>

            {/* Main 2-Column Case Study Body */}
            <div className="grid gap-10 p-5 sm:p-8 lg:grid-cols-12">
              {/* Left Narrative & Technical Breakdown */}
              <div className="min-w-0 space-y-7 lg:col-span-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#f4f5f7]">
                    Unified academic workflow from PYQs to automated PDFs
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#a1a7b3] sm:text-base">
                    {ALPHA_RESULT.description}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#050608]/80 p-4">
                  <p className="font-mono text-[11px] tracking-widest text-[#c8ff2e] uppercase">
                    Ownership & Scope
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#f4f5f7]/90">
                    {ALPHA_RESULT.role}
                  </p>
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-xs tracking-wider text-[#a1a7b3] uppercase">
                    Implemented Capabilities
                  </h4>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {ALPHA_RESULT.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#f4f5f7]/90 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c8ff2e]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-mono text-xs tracking-wider text-[#a1a7b3] uppercase">
                    Production Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {ALPHA_RESULT.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-[#11161f] px-2.5 py-1 font-mono text-[11px] text-[#f4f5f7]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Interactive Product & Architecture Preview */}
              <div className="flex min-w-0 flex-col lg:col-span-6">
                <div
                  role="tablist"
                  aria-label="AlphaResult product views"
                  className="mb-4 grid w-full grid-cols-3 gap-1 rounded-lg border border-white/10 bg-[#050608] p-1"
                >
                  {PREVIEW_TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex min-w-0 items-center justify-center gap-1.5 rounded-md px-2 py-2 font-mono text-[11px] transition-colors sm:px-3 sm:text-xs ${
                          active
                            ? "bg-[#11161f] font-semibold text-[#c8ff2e] shadow-sm"
                            : "text-[#a1a7b3] hover:text-[#f4f5f7]"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate sm:hidden">
                          {tab.shortLabel}
                        </span>
                        <span className="hidden truncate sm:inline">
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="bg-dot-matrix relative min-w-0 flex-1 rounded-xl border border-white/10 bg-[#050608] p-4 sm:p-5">
                  {activeTab === "web" ? <WebPreviewPanel /> : null}
                  {activeTab === "android" ? <AndroidPreviewPanel /> : null}
                  {activeTab === "architecture" ? (
                    <ArchitecturePreviewPanel />
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function WebPreviewPanel() {
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-[#0b0e13]">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#11161f] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="rounded bg-[#050608] px-3 py-0.5 font-mono text-[11px] text-[#a1a7b3]">
          https://alpharesult.in
        </div>
        <span className="font-mono text-[10px] text-[#c8ff2e]">WEB</span>
      </div>

      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <p className="font-display text-sm font-semibold text-[#f4f5f7]">
              AlphaResult Academic Hub
            </p>
            <p className="font-mono text-[11px] text-[#a1a7b3]">
              Bihar Engineering University (BEU) Resource Suite
            </p>
          </div>
          <span className="rounded border border-[#c8ff2e]/30 bg-[#c8ff2e]/10 px-2 py-0.5 font-mono text-[10px] text-[#c8ff2e]">
            Next.js + FastAPI
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-white/10 bg-[#11161f]/75 p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#f4f5f7]">
              <BookOpen className="h-3.5 w-3.5 text-[#c8ff2e]" />
              PYQs & Structured Solutions
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#a1a7b3]">
              Organized semester-wise previous year papers, syllabus modules, and
              annotated solutions.
            </p>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#11161f]/75 p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[#f4f5f7]">
              <Calculator className="h-3.5 w-3.5 text-[#c8ff2e]" />
              SGPA / CGPA & Marks Tools
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#a1a7b3]">
              University result lookup alongside SGPA, CGPA, marks, and
              attendance calculators.
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-[#050608] p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#f4f5f7]">
              <FileCheck2 className="h-3.5 w-3.5 text-[#c8ff2e]" />
              Admin CMS & PDF Watermarking Pipeline
            </div>
            <span className="font-mono text-[10px] text-[#a1a7b3]">
              PyMuPDF · PIL · Cloudinary
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-[10px] text-[#a1a7b3]">
            <span className="rounded bg-[#11161f] px-2 py-1">PDF Upload</span>
            <span aria-hidden="true">&rarr;</span>
            <span className="rounded bg-[#11161f] px-2 py-1">
              Watermark Stamp
            </span>
            <span aria-hidden="true">&rarr;</span>
            <span className="rounded bg-[#11161f] px-2 py-1">
              Cloudinary CDN
            </span>
            <span aria-hidden="true">&rarr;</span>
            <span className="rounded border border-[#c8ff2e]/30 bg-[#c8ff2e]/10 px-2 py-1 text-[#c8ff2e]">
              Student Download
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AndroidPreviewPanel() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
      <div className="w-full max-w-[260px] rounded-[28px] border-2 border-white/15 bg-[#0b0e13] p-3 shadow-2xl">
        <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-white/15" />
        <div className="space-y-2.5 rounded-2xl border border-white/10 bg-[#050608] p-3">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold text-[#f4f5f7]">
              AlphaResult
            </span>
            <span className="rounded bg-[#c8ff2e]/15 px-1.5 py-0.5 font-mono text-[9px] text-[#c8ff2e]">
              ANDROID
            </span>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#11161f] p-2.5">
            <p className="font-mono text-[10px] text-[#a1a7b3]">
              BEU Academic Modules
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {["PYQ Bank", "Solutions", "Syllabus", "Results"].map((item) => (
                <div
                  key={item}
                  className="rounded border border-white/10 bg-[#050608] px-2 py-1.5 text-center font-mono text-[10px] text-[#f4f5f7]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#11161f] p-2.5">
            <p className="font-mono text-[10px] text-[#c8ff2e]">
              Academic Utilities
            </p>
            <p className="mt-1 text-[10px] text-[#a1a7b3]">
              SGPA / CGPA Calculator · Attendance & Marks Tracker
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-3">
        <div className="rounded-lg border border-white/10 bg-[#0b0e13] p-3.5">
          <p className="font-mono text-[11px] tracking-wider text-[#c8ff2e] uppercase">
            Mobile Runtime
          </p>
          <p className="mt-1 text-sm font-medium text-[#f4f5f7]">
            React Native & Expo
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#a1a7b3]">
            Published on Google Play (`in.alpharesult.app`), sharing the FastAPI
            + MongoDB backend for synced academic resources.
          </p>
        </div>

        <a
          href={ALPHA_RESULT.playStoreUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-between rounded-lg border border-white/15 bg-[#11161f] px-3.5 py-2.5 font-mono text-xs text-[#f4f5f7] transition-colors hover:border-[#c8ff2e]/40 hover:text-[#c8ff2e]"
        >
          <span>Open Google Play Listing</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

function ArchitecturePreviewPanel() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] tracking-wider text-[#c8ff2e] uppercase">
          Full-Stack Topology
        </span>
        <span className="font-mono text-[11px] text-[#a1a7b3]">
          Shared API Architecture
        </span>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {ALPHA_RESULT.architectureLayers?.map((group, idx) => (
          <div
            key={group.layer}
            className="rounded-lg border border-white/10 bg-[#0b0e13] p-3.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold text-[#f4f5f7]">
                0{idx + 1} · {group.layer}
              </span>
              {idx === 2 ? (
                <Lock className="h-3.5 w-3.5 text-[#c8ff2e]" />
              ) : (
                <Cpu className="h-3.5 w-3.5 text-[#a1a7b3]" />
              )}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/10 bg-[#11161f] px-2 py-0.5 font-mono text-[10px] text-[#a1a7b3]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
