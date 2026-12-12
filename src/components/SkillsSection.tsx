"use client";

import { useState } from "react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal, SectionHeading } from "./MotionPrimitives";

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-line py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Technical Matrix"
            title="Skills & Engineering Stack"
            description="Categorized capabilities backed by shipped products, coursework, and active development — presented honestly without arbitrary percentages."
          />
        </Reveal>

        {/* Category Filter Pills */}
        <Reveal>
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mb-8 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`rounded-md border px-3.5 py-2 font-mono text-xs transition-colors ${
                selectedCategory === "all"
                  ? "border-accent bg-accent font-semibold text-accent-ink"
                  : "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              All Domains ({SKILL_CATEGORIES.length})
            </button>

            {SKILL_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-md border px-3.5 py-2 font-mono text-xs transition-colors ${
                    active
                      ? "border-accent bg-accent font-semibold text-accent-ink"
                      : "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/35">
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-3">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {category.label}
                    </h3>
                    <span className="font-mono text-[11px] text-accent">
                      {category.skills.length}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                    {category.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 rounded-md border border-line bg-elevated px-2.5 py-1.5 font-mono text-xs text-ink transition-colors hover:border-accent/45"
                      >
                        <span>{skill.name}</span>
                        {skill.qualifier ? (
                          <span className="rounded bg-canvas px-1.5 py-0.5 text-[10px] text-ink-muted">
                            {skill.qualifier}
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-line pt-3">
                  <p className="font-mono text-[10px] tracking-wider text-ink-dim uppercase">
                    Applied in:{" "}
                    <span className="text-ink-muted">
                      {category.appliedIn.join(" · ")}
                    </span>
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
