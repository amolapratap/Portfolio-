import { Briefcase, GraduationCap, ShieldAlert } from "lucide-react";
import { EDUCATION, EXPERIENCE } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function ExperienceEducationSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-white/10 py-20 sm:py-24"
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
              <div className="mb-5 flex items-center gap-2.5 font-mono text-xs tracking-widest text-[#c8ff2e] uppercase">
                <Briefcase className="h-4 w-4" />
                <span>Experience</span>
              </div>

              <div className="space-y-5">
                {EXPERIENCE.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-xl border border-white/10 bg-[#0e1116] p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#f4f5f7]">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-[#c8ff2e]">
                          {item.organization}
                        </p>
                      </div>
                      <span className="rounded border border-white/10 bg-[#141820] px-2.5 py-1 font-mono text-[11px] text-[#a1a7b3]">
                        {item.duration}
                      </span>
                    </div>

                    <p className="mt-2 font-mono text-[11px] text-[#6b7280] uppercase">
                      {item.type}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#a1a7b3]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c8ff2e]"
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
                            className="rounded border border-white/10 bg-[#141820] px-2 py-0.5 font-mono text-[11px] text-[#f4f5f7]"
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
              <div className="mb-5 flex items-center gap-2.5 font-mono text-xs tracking-widest text-[#c8ff2e] uppercase">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>

              <div className="space-y-5">
                {EDUCATION.map((edu) => (
                  <article
                    key={edu.id}
                    className="rounded-xl border border-white/10 bg-[#0e1116] p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#f4f5f7]">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#f4f5f7]/90">
                          {edu.degreeOrProgram}
                        </p>
                      </div>
                      <span className="rounded border border-[#c8ff2e]/30 bg-[#c8ff2e]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#c8ff2e]">
                        {edu.status}
                      </span>
                    </div>

                    <p className="mt-2 font-mono text-xs text-[#a1a7b3]">
                      {edu.period}
                    </p>

                    <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-[#a1a7b3]">
                      {edu.detail}
                    </p>

                    {edu.note ? (
                      <div className="mt-3 flex items-start gap-2 rounded-lg border border-white/10 bg-[#08090b] p-3 text-xs leading-relaxed text-[#a1a7b3]">
                        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c8ff2e]" />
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
