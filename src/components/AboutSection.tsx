import { Compass, Target, Wrench } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-line py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Approach"
            title="From first commit to live production"
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <p className="text-base leading-relaxed text-ink/95 sm:text-lg">
                {PROFILE.aboutNarrative}
              </p>

              <ul className="mt-6 space-y-3 border-t border-line pt-6">
                {PROFILE.aboutPrinciples.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-accent uppercase">
                <Wrench className="h-4 w-4" />
                Engineering Strengths
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {PROFILE.strengths.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-line bg-elevated px-2.5 py-1 text-xs text-ink/90"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-ink-muted uppercase">
                <Compass className="h-4 w-4 text-accent" />
                Continuous Growth
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                Deepening craft in{" "}
                <span className="text-ink">
                  Advanced DSA, scalable System Design, and applied AI / ML
                  architecture
                </span>{" "}
                while refining technical communication.
              </p>
            </div>

            <div className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-ink-muted uppercase">
                <Target className="h-4 w-4 text-accent" />
                North Star
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {PROFILE.longTermGoal}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
