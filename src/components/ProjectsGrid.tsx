"use client";

import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  GitBranch,
  Globe,
  Layers,
  Newspaper,
  ScanFace,
  Terminal,
  X,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import {
  OPEN_SOURCE_HIGHLIGHTS,
  SECONDARY_PROJECTS,
  type ProjectItem,
} from "@/data/portfolio";
import {
  HudCorners,
  Reveal,
  SectionHeading,
  StatusBadge,
} from "./MotionPrimitives";

function ProjectVisualPreview({ projectId }: { projectId: string }) {
  if (projectId === "attendance-cv") {
    return (
      <div className="bg-dot-matrix relative overflow-hidden rounded-lg border border-amber-400/20 bg-[#050608] p-3.5">
        <div
          aria-hidden="true"
          className="animate-hud-scan pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-amber-400/15 to-transparent"
        />
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] text-amber-300">
          <span className="flex items-center gap-1.5">
            <ScanFace className="h-3.5 w-3.5" />
            CV RECOGNITION PIPELINE
          </span>
          <span>ONNX · TESTING</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5 font-mono text-[10px] text-[#a1a7b3]">
          {["Capture", "YuNet", "SFace", "Match"].map((step, i) => (
            <div
              key={step}
              className={`rounded border px-1.5 py-2 text-center ${
                i === 3
                  ? "border-amber-400/35 bg-amber-400/10 text-amber-200"
                  : "border-white/10 bg-[#11161f]"
              }`}
            >
              {step}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === "spatial-knowledge") {
    return (
      <div className="bg-dot-matrix relative overflow-hidden rounded-lg border border-violet-400/20 bg-[#050608] p-3.5">
        <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-violet-300">
          <span className="flex items-center gap-1.5">
            <GitBranch className="h-3.5 w-3.5" />
            SPATIAL GRAPH CONCEPT
          </span>
          <span>PLANNED 3D</span>
        </div>
        <svg viewBox="0 0 260 66" className="h-14 w-full" aria-hidden="true">
          <line
            x1="36"
            y1="33"
            x2="112"
            y2="16"
            stroke="rgba(167,139,250,0.45)"
            strokeWidth="1.2"
          />
          <line
            x1="36"
            y1="33"
            x2="118"
            y2="50"
            stroke="rgba(34,211,238,0.3)"
            strokeWidth="1.2"
          />
          <line
            x1="112"
            y1="16"
            x2="215"
            y2="30"
            stroke="rgba(200,255,46,0.45)"
            strokeWidth="1.2"
          />
          <line
            x1="118"
            y1="50"
            x2="215"
            y2="30"
            stroke="rgba(167,139,250,0.35)"
            strokeWidth="1.2"
          />
          <circle cx="36" cy="33" r="6" fill="#11161f" stroke="#a78bfa" />
          <circle cx="112" cy="16" r="7" fill="#11161f" stroke="#c8ff2e" />
          <circle cx="118" cy="50" r="5" fill="#11161f" stroke="#22d3ee" />
          <circle cx="215" cy="30" r="7" fill="#11161f" stroke="#a78bfa" />
        </svg>
      </div>
    );
  }

  if (projectId === "quiz-master") {
    return (
      <div className="bg-dot-matrix rounded-lg border border-cyan-400/20 bg-[#050608] p-3.5">
        <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] text-cyan-300">
          <span className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5" />
            ASSESSMENT ENGINE
          </span>
          <span>FLASK · REDIS</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px] text-[#a1a7b3]">
          <div className="rounded border border-white/10 bg-[#11161f] px-2 py-2 text-center">
            Quizzes
          </div>
          <div className="rounded border border-white/10 bg-[#11161f] px-2 py-2 text-center">
            Search
          </div>
          <div className="rounded border border-cyan-400/30 bg-cyan-400/10 px-2 py-2 text-center text-cyan-200">
            Celery Queue
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dot-matrix rounded-lg border border-sky-400/20 bg-[#050608] p-3.5">
      <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] text-sky-300">
        <span className="flex items-center gap-1.5">
          <Newspaper className="h-3.5 w-3.5" />
          MOBILE FEED CLIENT
        </span>
        <span>EXPO SDK 54</span>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between rounded border border-white/10 bg-[#11161f] px-2.5 py-1.5 font-mono text-[10px] text-[#f4f5f7]">
          <span>NewsData.io REST Feed</span>
          <span className="text-sky-300">JSON</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsGrid() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Systems & Builds"
            title="Active Development, Live Demos & Concepts"
            description="Every system below is tagged with its real lifecycle stage — from active testing deployments to planned 3D architecture and open-source repositories."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {SECONDARY_PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0b0e13] p-6 transition-colors hover:border-[#c8ff2e]/40">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StatusBadge status={project.status} />
                    <span className="font-mono text-[11px] text-[#6b7280]">
                      SYS.0{index + 2}
                    </span>
                  </div>

                  <p className="mt-4 font-mono text-[11px] tracking-wide text-[#a1a7b3]">
                    {project.category}
                  </p>

                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#f4f5f7] transition-colors group-hover:text-[#c8ff2e]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#a1a7b3]">
                    {project.shortDescription}
                  </p>

                  {project.importantNote ? (
                    <p className="mt-3 rounded-md border border-white/10 bg-[#050608] px-3 py-2 font-mono text-[11px] text-[#a1a7b3]">
                      {project.importantNote}
                    </p>
                  ) : null}

                  <div className="mt-5">
                    <ProjectVisualPreview projectId={project.id} />
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-[#11161f] px-2 py-0.5 font-mono text-[11px] text-[#a1a7b3]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-white/15 bg-[#050608] px-3.5 py-2.5 font-mono text-xs text-[#f4f5f7] transition-colors hover:border-[#c8ff2e]/45 hover:text-[#c8ff2e]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Inspect Spec
                    </button>

                    {project.websiteUrl ? (
                      <a
                        href={project.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#c8ff2e]/10 px-3.5 py-2.5 font-mono text-xs font-medium text-[#c8ff2e] ring-1 ring-[#c8ff2e]/35 transition-colors hover:bg-[#c8ff2e] hover:text-[#050608]"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        Live
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#11161f] px-3 py-2.5 font-mono text-xs text-[#a1a7b3] transition-colors hover:border-[#c8ff2e]/45 hover:text-[#f4f5f7]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        Code
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* GitHub Open Source & DSA Archive Bar */}
        <Reveal delay={0.1}>
          <div className="mt-8 rounded-xl border border-white/10 bg-[#0b0e13] p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-widest text-[#c8ff2e] uppercase">
              <Terminal className="h-4 w-4" />
              <span>More on GitHub</span>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {OPEN_SOURCE_HIGHLIGHTS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-lg border border-white/10 bg-[#050608] p-4 transition-colors hover:border-[#c8ff2e]/40"
                >
                  <div className="min-w-0 pr-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#f4f5f7] group-hover:text-[#c8ff2e]">
                        {repo.name}
                      </span>
                      <span className="rounded border border-white/10 bg-[#11161f] px-1.5 py-0.5 font-mono text-[10px] text-[#a1a7b3]">
                        {repo.language}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-[#a1a7b3]">
                      {repo.summary}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6b7280] group-hover:text-[#c8ff2e]" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Technical Spec Dialog */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0e13] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <HudCorners />

            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <StatusBadge status={selectedProject.status} />
                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-[#f4f5f7]"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#a1a7b3]">
                  {selectedProject.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="rounded-md border border-white/10 bg-[#11161f] p-2 text-[#a1a7b3] transition-colors hover:text-[#f4f5f7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <p className="text-sm leading-relaxed text-[#a1a7b3] sm:text-base">
                {selectedProject.description}
              </p>

              {selectedProject.role ? (
                <div className="rounded-lg border border-white/10 bg-[#050608] p-4">
                  <p className="font-mono text-[11px] tracking-wider text-[#c8ff2e] uppercase">
                    Role & Scope
                  </p>
                  <p className="mt-1 text-sm text-[#f4f5f7]">
                    {selectedProject.role}
                  </p>
                </div>
              ) : null}

              <div>
                <h4 className="mb-2.5 font-mono text-xs tracking-wider text-[#a1a7b3] uppercase">
                  {selectedProject.status === "Concept / Planned"
                    ? "Planned Capabilities"
                    : "Key Features & Workflow"}
                </h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#f4f5f7]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c8ff2e]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-2.5 font-mono text-xs tracking-wider text-[#a1a7b3] uppercase">
                  {selectedProject.status === "Concept / Planned"
                    ? "Planned Stack"
                    : "Technology Stack"}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/10 bg-[#11161f] px-2.5 py-1 font-mono text-xs text-[#f4f5f7]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.websiteUrl || selectedProject.githubUrl ? (
                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
                  {selectedProject.websiteUrl ? (
                    <a
                      href={selectedProject.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#c8ff2e] px-4 py-2.5 text-xs font-semibold text-[#050608]"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Open Live Site
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#11161f] px-4 py-2.5 font-mono text-xs text-[#f4f5f7]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      View Source on GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
