import type { Metadata } from "next";
import {
  ACHIEVEMENTS,
  ALPHA_RESULT,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SECONDARY_PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { ResumePrintToolbar } from "@/components/ResumePrintToolbar";

export const metadata: Metadata = {
  title: "Resume / CV",
  description:
    "Printable technical CV for Amol Pratap — Full Stack Developer & Software Engineer.",
};

export default function ResumePage() {
  const allProjects = [ALPHA_RESULT, ...SECONDARY_PROJECTS];

  return (
    <div className="min-h-screen bg-[#050608] pb-16 text-[#f4f5f7] print:bg-white print:pb-0 print:text-gray-900">
      <ResumePrintToolbar />

      <main className="print-sheet mx-auto mt-8 max-w-4xl rounded-2xl border border-white/10 bg-[#0b0e13] p-6 shadow-2xl sm:p-10 print:mt-0 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b border-white/15 pb-5 print:border-gray-300">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#f4f5f7] print:text-gray-900">
                {PROFILE.fullName}
              </h1>
              <p className="mt-1 text-base font-medium text-[#c8ff2e] print:text-gray-800">
                {PROFILE.heroHeadline}
              </p>
              <p className="mt-1 text-xs text-[#a1a7b3] print:text-gray-600">
                {PROFILE.currentStatus} · {PROFILE.location} · Batch{" "}
                {PROFILE.collegeBatch}
              </p>
            </div>

            <div className="space-y-1 font-mono text-xs text-[#a1a7b3] sm:text-right print:text-gray-700">
              <p>
                <a
                  href={`mailto:${PROFILE.links.email}`}
                  className="hover:text-[#c8ff2e] print:text-gray-900"
                >
                  {PROFILE.links.email}
                </a>
              </p>
              <p>
                <a
                  href={PROFILE.links.portfolio}
                  className="hover:text-[#c8ff2e] print:text-gray-900"
                >
                  {PROFILE.domainLabel}
                </a>
              </p>
              <p>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c8ff2e] print:text-gray-900"
                >
                  {PROFILE.links.linkedinHandle}
                </a>
              </p>
              <p>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#c8ff2e] print:text-gray-900"
                >
                  {PROFILE.links.githubHandle}
                </a>
              </p>
            </div>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[#c8ff2e] uppercase print:text-gray-900">
            Engineering Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#a1a7b3] print:text-gray-800">
            {PROFILE.heroSupporting} {PROFILE.aboutNarrative}
          </p>
        </section>

        {/* Education */}
        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[#c8ff2e] uppercase print:text-gray-900">
            Education
          </h2>
          <div className="mt-3 space-y-3">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
              >
                <div>
                  <p className="text-sm font-semibold text-[#f4f5f7] print:text-gray-900">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-[#a1a7b3] print:text-gray-700">
                    {edu.degreeOrProgram} — {edu.status}
                  </p>
                </div>
                <span className="font-mono text-xs text-[#a1a7b3] print:text-gray-600">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[#c8ff2e] uppercase print:text-gray-900">
            Experience
          </h2>
          <div className="mt-3 space-y-4">
            {EXPERIENCE.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <p className="text-sm font-semibold text-[#f4f5f7] print:text-gray-900">
                    {exp.role} · {exp.organization}{" "}
                    <span className="font-normal text-[#a1a7b3] print:text-gray-600">
                      ({exp.type})
                    </span>
                  </p>
                  <span className="font-mono text-xs text-[#a1a7b3] print:text-gray-600">
                    {exp.duration}
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#a1a7b3] print:text-gray-800">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[#c8ff2e] uppercase print:text-gray-900">
            Projects
          </h2>
          <div className="mt-3 space-y-4">
            {allProjects.map((project) => (
              <div key={project.id}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <p className="text-sm font-semibold text-[#f4f5f7] print:text-gray-900">
                    {project.title}{" "}
                    <span className="font-mono text-[11px] font-normal text-[#c8ff2e] print:text-gray-700">
                      [{project.status}]
                    </span>
                  </p>
                  {project.websiteUrl ? (
                    <a
                      href={project.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#a1a7b3] underline print:text-gray-700"
                    >
                      {project.websiteUrl.replace("https://", "")}
                    </a>
                  ) : null}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#a1a7b3] print:text-gray-800">
                  {project.shortDescription}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#6b7280] print:text-gray-600">
                  Stack: {project.techStack.join(", ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold tracking-widest text-[#c8ff2e] uppercase print:text-gray-900">
            Technical Skills
          </h2>
          <div className="mt-2.5 space-y-1.5 text-xs">
            {SKILL_CATEGORIES.map((cat) => (
              <p
                key={cat.id}
                className="leading-relaxed text-[#a1a7b3] print:text-gray-800"
              >
                <strong className="text-[#f4f5f7] print:text-gray-900">
                  {cat.label}:
                </strong>{" "}
                {cat.skills
                  .map((s) =>
                    s.qualifier ? `${s.name} (${s.qualifier})` : s.name
                  )
                  .join(", ")}
              </p>
            ))}
          </div>
        </section>

        {/* Achievements & Certifications */}
        <section className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-widest text-[#c8ff2e] uppercase print:text-gray-900">
              Achievements
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[#a1a7b3] print:text-gray-800">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.id}>
                  <strong className="text-[#f4f5f7] print:text-gray-900">
                    {a.issuerOrEvent}:
                  </strong>{" "}
                  {a.details.join(", ")}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold tracking-widest text-[#c8ff2e] uppercase print:text-gray-900">
              Certifications
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[#a1a7b3] print:text-gray-800">
              {CERTIFICATIONS.map((c) => (
                <li key={c.id}>
                  <strong className="text-[#f4f5f7] print:text-gray-900">
                    {c.title}
                  </strong>{" "}
                  — {c.issuer}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
