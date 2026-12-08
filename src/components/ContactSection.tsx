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
          <div className="relative grid gap-8 overflow-hidden rounded-2xl border border-white/15 bg-[#0b0e13] p-6 sm:p-10 lg:grid-cols-12">
            <HudCorners />

            {/* Left: Interactive Direct Message Composer */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#c8ff2e] uppercase">
                  Open Collaboration Vectors
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PROFILE.collaborationFocus.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-[#11161f] px-3 py-1.5 text-xs font-medium text-[#f4f5f7]"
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
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#a1a7b3] uppercase"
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
                      className="w-full rounded-lg border border-white/10 bg-[#050608] px-3.5 py-2.5 text-sm text-[#f4f5f7] placeholder:text-[#6b7280] focus:border-[#c8ff2e] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#a1a7b3] uppercase"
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
                      className="w-full rounded-lg border border-white/10 bg-[#050608] px-3.5 py-2.5 text-sm text-[#f4f5f7] placeholder:text-[#6b7280] focus:border-[#c8ff2e] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#a1a7b3] uppercase"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-white/10 bg-[#050608] px-3.5 py-2.5 text-sm text-[#f4f5f7] focus:border-[#c8ff2e] focus:outline-none"
                  >
                    {INQUIRY_TOPICS.map((t) => (
                      <option key={t} value={t} className="bg-[#0b0e13]">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#a1a7b3] uppercase"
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
                    className="w-full rounded-lg border border-white/10 bg-[#050608] px-3.5 py-2.5 text-sm text-[#f4f5f7] placeholder:text-[#6b7280] focus:border-[#c8ff2e] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-[#c8ff2e] px-5 py-3 text-sm font-semibold text-[#050608] transition-colors hover:bg-[#d8ff66]"
                  >
                    <Send className="h-4 w-4" />
                    Send via Email Client
                  </button>

                  {isExternalResume ? (
                    <a
                      href={resumeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#11161f] px-4 py-3 font-mono text-xs font-medium text-[#f4f5f7] transition-colors hover:border-[#c8ff2e]/45 hover:text-[#c8ff2e]"
                    >
                      <FileText className="h-4 w-4" />
                      Resume PDF
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <Link
                      href={resumeHref}
                      className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#11161f] px-4 py-3 font-mono text-xs font-medium text-[#f4f5f7] transition-colors hover:border-[#c8ff2e]/45 hover:text-[#c8ff2e]"
                    >
                      <FileText className="h-4 w-4 text-[#c8ff2e]" />
                      Printable CV
                    </Link>
                  )}
                </div>

                {drafted ? (
                  <p className="font-mono text-xs text-[#c8ff2e]">
                    Email draft opened for {PROFILE.links.email}. You can also
                    copy the address on the right.
                  </p>
                ) : null}
              </form>
            </div>

            {/* Right: Direct Verified Channels */}
            <div className="space-y-3 lg:col-span-5">
              <p className="font-mono text-xs tracking-wider text-[#a1a7b3] uppercase">
                Direct Channels
              </p>

              <div className="rounded-xl border border-[#c8ff2e]/25 bg-[#050608] p-4">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="flex min-w-0 items-center gap-3"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-[#c8ff2e]" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#f4f5f7]">
                        Email
                      </p>
                      <p className="truncate font-mono text-xs text-[#c8ff2e]">
                        {PROFILE.links.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#11161f] px-2.5 py-1.5 font-mono text-[11px] text-[#f4f5f7] transition-colors hover:border-[#c8ff2e]/45 hover:text-[#c8ff2e]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#c8ff2e]" />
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
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050608] p-4 transition-colors hover:border-[#c8ff2e]/40"
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="h-5 w-5 text-[#c8ff2e]" />
                  <div>
                    <p className="text-sm font-medium text-[#f4f5f7]">
                      LinkedIn
                    </p>
                    <p className="font-mono text-xs text-[#a1a7b3]">
                      {PROFILE.links.linkedinHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#a1a7b3]" />
              </a>

              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#050608] p-4 transition-colors hover:border-[#c8ff2e]/40"
              >
                <div className="flex items-center gap-3">
                  <GitHubIcon className="h-5 w-5 text-[#c8ff2e]" />
                  <div>
                    <p className="text-sm font-medium text-[#f4f5f7]">GitHub</p>
                    <p className="font-mono text-xs text-[#a1a7b3]">
                      {PROFILE.links.githubHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#a1a7b3]" />
              </a>

              <div className="rounded-xl border border-white/10 bg-[#050608] p-4">
                <p className="font-mono text-[11px] text-[#6b7280] uppercase">
                  Portfolio Domain
                </p>
                <p className="mt-1 font-mono text-xs text-[#f4f5f7]">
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
