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
      className="scroll-mt-20 border-b border-white/10 py-20 sm:py-24"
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
                  ? "border-[#c8ff2e] bg-[#c8ff2e] font-semibold text-[#08090b]"
                  : "border-white/10 bg-[#0e1116] text-[#a1a7b3] hover:border-white/25 hover:text-[#f4f5f7]"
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
                      ? "border-[#c8ff2e] bg-[#c8ff2e] font-semibold text-[#08090b]"
                      : "border-white/10 bg-[#0e1116] text-[#a1a7b3] hover:border-white/25 hover:text-[#f4f5f7]"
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
              <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#0e1116] p-6 transition-colors hover:border-[#c8ff2e]/30">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <h3 className="font-display text-lg font-semibold text-[#f4f5f7]">
                      {category.label}
                    </h3>
                    <span className="font-mono text-[11px] text-[#c8ff2e]">
                      {category.skills.length}
                    </span>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#a1a7b3]">
                    {category.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#141820] px-2.5 py-1.5 font-mono text-xs text-[#f4f5f7] transition-colors hover:border-[#c8ff2e]/45"
                      >
                        <span>{skill.name}</span>
                        {skill.qualifier ? (
                          <span className="rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-[#a1a7b3]">
                            {skill.qualifier}
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-white/10 pt-3">
                  <p className="font-mono text-[10px] tracking-wider text-[#6b7280] uppercase">
                    Applied in:{" "}
                    <span className="text-[#a1a7b3]">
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
