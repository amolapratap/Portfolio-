"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { HudCorners, Reveal, SectionHeading } from "./MotionPrimitives";
import { PROFILE } from "@/data/portfolio";

const INQUIRY_TOPICS = [
  "Full Stack / Software Engineering Role",
  "Product Building & Startup Collaboration",
  "AI / ML / Research Project",
  "General Engineering Inquiry",
];

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [drafted, setDrafted] = useState(false);

  const resumeHref = PROFILE.links.externalResumeUrl || "/resume";
  const isExternalResume = Boolean(PROFILE.links.externalResumeUrl);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  }

  function handleSendMailto(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[${topic}] — Inquiry from ${name.trim() || "amolpratap.com visitor"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Reply Email: ${senderEmail.trim()}`,
        `Topic: ${topic}`,
        "",
        message.trim(),
      ].join("\n")
    );
    window.location.href = `mailto:${PROFILE.links.email}?subject=${subject}&body=${body}`;
    setDrafted(true);
    setTimeout(() => setDrafted(false), 4000);
  }

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Direct Transmission"
            title="Let's build something meaningful."
            description="Open to software engineering roles, collaborative product building, AI/ML research, and ambitious technical projects."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="relative grid gap-8 overflow-hidden rounded-2xl border border-line-strong bg-surface p-6 sm:p-10 lg:grid-cols-12">
            <HudCorners />

            {/* Left: Interactive Direct Message Composer */}
            <div className="min-w-0 space-y-6 lg:col-span-7">
              <div>
                <p className="font-mono text-xs tracking-wider text-accent uppercase">
                  Open Collaboration Vectors
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PROFILE.collaborationFocus.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-line bg-elevated px-3 py-1.5 text-xs font-medium text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSendMailto} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-ink-muted uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Verma"
                      className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim focus:border-accent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-ink-muted uppercase"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="mb-1.5 block font-mono text-[11px] tracking-wider text-ink-muted uppercase"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  >
                    {INQUIRY_TOPICS.map((t) => (
                      <option key={t} value={t} className="bg-surface text-ink">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] tracking-wider text-ink-muted uppercase"
                  >
                    Message / Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, product idea, or research collaboration..."
                    className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim focus:border-accent focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
                  >
                    <Send className="h-4 w-4" />
                    Send via Email Client
                  </button>

                  {isExternalResume ? (
                    <a
                      href={resumeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-elevated px-4 py-3 font-mono text-xs font-medium text-ink transition-colors hover:border-accent/45 hover:text-accent"
                    >
                      <FileText className="h-4 w-4" />
                      Resume PDF
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={resumeHref}
                      className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-elevated px-4 py-3 font-mono text-xs font-medium text-ink transition-colors hover:border-accent/45 hover:text-accent"
                    >
                      <FileText className="h-4 w-4 text-accent" />
                      Printable CV
                    </Link>
                  )}
                </div>

                {drafted ? (
                  <p className="font-mono text-xs text-accent">
                    Email draft opened for {PROFILE.links.email}. You can also
                    copy the address on the right.
                  </p>
                ) : null}
              </form>
            </div>

            {/* Right: Direct Verified Channels */}
            <div className="min-w-0 space-y-3 lg:col-span-5">
              <p className="font-mono text-xs tracking-wider text-ink-muted uppercase">
                Direct Channels
              </p>

              <div className="rounded-xl border border-accent/30 bg-canvas p-4">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="flex min-w-0 items-center gap-3"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-accent" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">Email</p>
                      <p className="truncate font-mono text-xs text-accent">
                        {PROFILE.links.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-md border border-line bg-elevated px-2.5 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-accent/45 hover:text-accent"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-line bg-canvas p-4 transition-colors hover:border-accent/45"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-ink">LinkedIn</p>
                    <p className="font-mono text-xs text-ink-muted">
                      {PROFILE.links.linkedinHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-muted" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-line bg-canvas p-4 transition-colors hover:border-accent/45"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-ink">GitHub</p>
                    <p className="font-mono text-xs text-ink-muted">
                      {PROFILE.links.githubHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-muted" />
              </a>

              <div className="rounded-xl border border-line bg-canvas p-4">
                <p className="font-mono text-[11px] text-ink-dim uppercase">
                  Portfolio Domain
                </p>
                <p className="mt-1 font-mono text-xs text-ink">
                  {PROFILE.links.portfolio}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
