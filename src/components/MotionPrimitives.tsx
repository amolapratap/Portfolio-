"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectStatus } from "@/data/portfolio";

const STATUS_STYLE_MAP: Record<
  ProjectStatus,
  {
    badge: string;
    dot: string;
    label: string;
  }
> = {
  "Live / Deployed": {
    badge: "border-accent/40 bg-accent/10 text-accent",
    dot: "bg-accent",
    label: "Live / Deployed",
  },
  "In Development & Testing": {
    badge: "status-dev",
    dot: "bg-amber-400",
    label: "In Development & Testing",
  },
  "Concept / Planned": {
    badge: "status-planned",
    dot: "bg-violet-400",
    label: "Concept / Planned",
  },
  "Live Demo": {
    badge: "status-demo",
    dot: "bg-cyan-400",
    label: "Live Demo",
  },
  "Learning Project": {
    badge: "status-learning",
    dot: "bg-sky-400",
    label: "Learning Project",
  },
};

export function StatusBadge({
  status,
  className = "",
}: {
  status: ProjectStatus;
  className?: string;
}) {
  const style = STATUS_STYLE_MAP[status];
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wide uppercase ${style.badge} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${style.dot} ${
          status === "Live / Deployed" || status === "In Development & Testing"
            ? "animate-pulse"
            : ""
        }`}
      />
      {style.label}
    </span>
  );
}

export function HudCorners({ color = "accent" }: { color?: "accent" | "cyan" }) {
  const borderColor =
    color === "cyan" ? "border-cyan-400/50" : "border-accent/55";
  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 ${borderColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 ${borderColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 ${borderColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 ${borderColor}`}
      />
    </>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-widest text-ink-muted uppercase">
        <span className="rounded border border-accent/35 bg-accent/10 px-2 py-0.5 text-accent">
          {index}
        </span>
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01 }}
      transition={{
        duration: 0.28,
        delay: Math.min(delay, 0.08),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
