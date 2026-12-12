import { Award, BadgeCheck, Trophy } from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATIONS } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="scroll-mt-20 border-b border-line py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Recognition & Credentials"
            title="Competitions, Honors & Certifications"
            description="Verified technical competition wins across competitive programming, debugging, and robotics alongside formal academic credentials."
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {ACHIEVEMENTS.map((ach, index) => (
            <Reveal key={ach.id} delay={index * 0.05}>
              <article className="flex h-full flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/35">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-accent uppercase">
                      {ach.id === "ach-nptel" ? (
                        <Award className="h-3.5 w-3.5" />
                      ) : (
                        <Trophy className="h-3.5 w-3.5" />
                      )}
                      {ach.issuerOrEvent}
                    </span>

                    <span className="rounded border border-line bg-elevated px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                      {ach.badge}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-ink">
                    {ach.title}
                  </h3>
                </div>

                <div className="mt-4 border-t border-line pt-4">
                  {ach.details.length === 1 &&
                  ach.details[0].length > 36 ? (
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {ach.details[0]}
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {ach.details.map((event) => (
                        <span
                          key={event}
                          className="rounded-md border border-line bg-elevated px-2.5 py-1 font-mono text-xs text-ink"
                        >
                          {event}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Verified Certifications Strip */}
        <Reveal delay={0.1}>
          <div className="mt-8 rounded-2xl border border-line bg-surface p-6">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-widest text-ink-muted uppercase">
              <BadgeCheck className="h-4 w-4 text-accent" />
              <span>Verified Certifications</span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-xl border border-line bg-canvas p-4"
                >
                  <p className="font-display text-sm font-semibold text-ink">
                    {cert.title}
                  </p>
                  <p className="mt-1 text-xs text-accent">{cert.issuer}</p>
                  <p className="mt-2 font-mono text-[11px] text-ink-muted">
                    {cert.meta}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
