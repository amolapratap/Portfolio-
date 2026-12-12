import { Briefcase, GraduationCap, ShieldAlert } from "lucide-react";
import { EDUCATION, EXPERIENCE } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function ExperienceEducationSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-line py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Background"
            title="Experience & Academic Credentials"
            description="Hands-on independent product shipping, structured internship experience, and dual academic grounding in Computer Science and Data Science."
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Experience Track */}
          <Reveal>
            <div>
              <div className="mb-5 flex items-center gap-2.5 font-mono text-xs tracking-widest text-accent uppercase">
                <Briefcase className="h-4 w-4" />
                <span>Experience</span>
              </div>

              <div className="space-y-5">
                {EXPERIENCE.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-line bg-surface p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-accent">
                          {item.organization}
                        </p>
                      </div>
                      <span className="rounded border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] text-ink-muted">
                        {item.duration}
                      </span>
                    </div>

                    <p className="mt-2 font-mono text-[11px] text-ink-dim uppercase">
                      {item.type}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-line pt-4">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {item.stack ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-line bg-elevated px-2 py-0.5 font-mono text-[11px] text-ink"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Education Track */}
          <Reveal delay={0.08}>
            <div id="education" className="scroll-mt-24">
              <div className="mb-5 flex items-center gap-2.5 font-mono text-xs tracking-widest text-accent uppercase">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>

              <div className="space-y-5">
                {EDUCATION.map((edu) => (
                  <article
                    key={edu.id}
                    className="rounded-xl border border-line bg-surface p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-ink/90">
                          {edu.degreeOrProgram}
                        </p>
                      </div>
                      <span className="rounded border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
                        {edu.status}
                      </span>
                    </div>

                    <p className="mt-2 font-mono text-xs text-ink-muted">
                      {edu.period}
                    </p>

                    <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-ink-muted">
                      {edu.detail}
                    </p>

                    {edu.note ? (
                      <div className="mt-3 flex items-start gap-2 rounded-lg border border-line bg-canvas p-3 text-xs leading-relaxed text-ink-muted">
                        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{edu.note}</span>
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
