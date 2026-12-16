"use client";

import { useState, useEffect } from "react";
import { userData } from "@/lib/data";
import {
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  MessageCircle,
  FileText,
  ChevronDown,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { CoordinateInkButton } from "@/components/ui/CoordinateInkButton";

export interface ContactSectionProps {
  isStandalone?: boolean;
}

interface TopicPreset {
  id: string;
  label: string;
  subject: string;
  starterBody: string;
}

const TOPIC_PRESETS: TopicPreset[] = [
  {
    id: "fulltime",
    label: "Full-Time",
    subject: "Full-Stack & Applied AI Engineer Opportunity",
    starterBody:
      "Hi Saswat,\n\nI reviewed your portfolio and would like to discuss an engineering role with our team.\n\nCompany / Team: \nLocation: Remote / Hybrid\n\nBest,",
  },
  {
    id: "freelance",
    label: "Freelance",
    subject: "Freelance Project Inquiry",
    starterBody:
      "Hi Saswat,\n\nI would like to collaborate on a freelance project.\n\nScope: (Web / Mobile / AI Integration)\nTimeline: \n\nLet me know your availability!",
  },
  {
    id: "ai-agents",
    label: "GenAI",
    subject: "Agentic AI & RAG Collaboration",
    starterBody:
      "Hi Saswat,\n\nI am interested in collaborating on LLM copilots, RAG pipelines, or agent workflows.\n\nProject Scope: \n\nBest regards,",
  },
  {
    id: "advisory",
    label: "Advisory",
    subject: "Technical Architecture Discussion",
    starterBody:
      "Hi Saswat,\n\nI would love to connect about system architecture or engineering advisory.\n\nTopic: \n\nCheers,",
  },
];

async function copyTextSafe(value: string): Promise<boolean> {
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
    const textArea = document.createElement("textarea");
    textArea.value = value;
    document.body.appendChild(textArea);
    textArea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textArea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactSection({ isStandalone = false }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [draftOpenMobile, setDraftOpenMobile] = useState(false);
  const [selectedTopicId, setSelectedTopicId] = useState<string>("fulltime");
  const [localTime, setLocalTime] = useState<string>("");

  const selectedTopic =
    TOPIC_PRESETS.find((t) => t.id === selectedTopicId) || TOPIC_PRESETS[0];

  const [draftSubject, setDraftSubject] = useState(selectedTopic.subject);
  const [draftBody, setDraftBody] = useState(selectedTopic.starterBody);

  useEffect(() => {
    const updateLocalTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime("IST");
      }
    };

    updateLocalTime();
    const timer = setInterval(updateLocalTime, 30000);
    return () => clearInterval(timer);
  }, []);

  const handleSelectTopic = (topic: TopicPreset) => {
    setSelectedTopicId(topic.id);
    setDraftSubject(topic.subject);
    setDraftBody(topic.starterBody);
  };

  const handleCopyEmail = async () => {
    if (await copyTextSafe(userData.about.email)) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const handleCopyDraft = async () => {
    const fullText = `Subject: ${draftSubject}\n\n${draftBody}`;
    if (await copyTextSafe(fullText)) {
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2400);
    }
  };

  const mailtoSubject = encodeURIComponent(draftSubject || selectedTopic.subject);
  const mailtoBody = encodeURIComponent(draftBody || selectedTopic.starterBody);
  const mailtoUrl = `mailto:${userData.about.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  const whatsappUrl = `https://wa.me/919178842947?text=${encodeURIComponent(
    `Hi Saswat,\n\nRegarding ${draftSubject}:`
  )}`;

  const content = (
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Direct Contact & Identity */}
        <div className="lg:col-span-6 flex flex-col">
          <span className="text-[11px] font-mono text-theme-accent uppercase tracking-widest mb-2.5 font-medium">
            Open for Roles &amp; Projects
          </span>

          {isStandalone ? (
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black font-sans text-theme-primary tracking-tight leading-[1.08] mb-3 break-words">
              Let&apos;s build something{" "}
              <span className="text-theme-accent">exceptional</span> together.
            </h1>
          ) : (
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black font-sans text-theme-primary tracking-tight leading-[1.08] mb-3 break-words">
              Let&apos;s build something{" "}
              <span className="text-theme-accent">exceptional</span> together.
            </h2>
          )}

          <p className="text-xs sm:text-sm md:text-base text-theme-secondary font-light leading-relaxed mb-6 sm:mb-7 max-w-lg">
            {userData.contact.message}
          </p>

          {/* Primary Email CTA */}
          <div className="mt-1 mb-5">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-theme-muted">
                Preferred Channel · Email
              </span>
              <span className="text-[10px] font-mono text-theme-accent">
                · Typically replies within 24h
              </span>
            </div>
            <a
              href={mailtoUrl}
              className="inline-flex items-center gap-2 text-[clamp(1rem,4.6vw,1.35rem)] sm:text-2xl md:text-[26px] font-mono font-bold text-theme-primary hover:text-theme-accent transition-colors tracking-tight group whitespace-nowrap"
              title="Open in your mail app"
            >
              <span>{userData.about.email}</span>
              <ArrowUpRight
                size={20}
                className="text-theme-muted group-hover:text-theme-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
              />
            </a>
          </div>

          {/* Clean Borderless Utility Actions (Zero Box Grid, Single Row on Mobile) */}
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 mb-5 sm:mb-6">
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-live="polite"
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full border border-theme-border bg-theme-surface/60 hover:border-theme-accent text-xs font-mono text-theme-secondary hover:text-theme-primary transition-colors cursor-pointer min-h-[36px]"
            >
              {copiedEmail ? (
                <>
                  <Check size={13} className="text-theme-accent flex-shrink-0" />
                  <span className="text-theme-accent font-semibold">Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} className="text-theme-muted flex-shrink-0" />
                  <span className="sm:hidden">Copy</span>
                  <span className="hidden sm:inline">Copy Email</span>
                </>
              )}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors py-1.5 min-h-[36px] whitespace-nowrap"
            >
              <MessageCircle size={13} className="flex-shrink-0" />
              <span>WhatsApp</span>
              <ArrowUpRight size={12} className="opacity-70" />
            </a>

            <a
              href="/resume"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-theme-secondary hover:text-theme-accent transition-colors py-1.5 min-h-[36px] whitespace-nowrap"
            >
              <FileText size={13} className="text-theme-accent flex-shrink-0" />
              <span>Resume</span>
              <ArrowUpRight size={12} className="text-theme-muted" />
            </a>
          </div>

          {/* Clean Inline Links & Location */}
          <div className="pt-4 border-t border-theme-border/60 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-theme-muted">
            <a
              href={`tel:${userData.about.phone}`}
              className="hover:text-theme-primary transition-colors py-0.5"
            >
              {userData.about.phone}
            </a>
            <a
              href="https://github.com/Saswat0602"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-theme-primary transition-colors py-0.5"
            >
              <GithubIcon size={13} className="text-theme-accent" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/saswat0602"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-theme-primary transition-colors py-0.5"
            >
              <LinkedinIcon size={13} className="text-theme-accent" />
              <span>LinkedIn</span>
            </a>
            <span className="ml-auto text-[11px] hidden sm:inline">
              Bhubaneswar · {localTime || "IST"}
            </span>
          </div>
        </div>

        {/* Right Column: Clean Quick Note Composer */}
        <div className="lg:col-span-6">
          <button
            type="button"
            onClick={() => setDraftOpenMobile((v) => !v)}
            aria-expanded={draftOpenMobile}
            className="md:hidden w-full flex items-center justify-between py-3.5 border-t border-b border-theme-border/70 text-xs font-mono font-semibold text-theme-primary min-h-[46px] cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Mail size={14} className="text-theme-accent" />
              <span>{draftOpenMobile ? "Hide Quick Message" : "Send a Quick Message"}</span>
            </span>
            <ChevronDown
              size={15}
              className={`text-theme-muted transition-transform duration-200 ${
                draftOpenMobile ? "rotate-180 text-theme-accent" : ""
              }`}
            />
          </button>

          <div
            className={`${
              draftOpenMobile ? "block pt-4" : "hidden"
            } md:block md:rounded-2xl md:border md:border-theme-border/70 md:bg-theme-surface/50 md:p-6`}
          >
            {/* Topic Selector Pills: Guaranteed Single-Row Fit on Mobile Without Clipping */}
            <div className="flex items-center justify-between sm:justify-start sm:flex-wrap gap-1 sm:gap-1.5 pb-2.5 mb-3.5 border-b border-theme-border/50 md:border-0 md:pb-0 md:mb-4">
              {TOPIC_PRESETS.map((topic) => {
                const isSelected = selectedTopicId === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleSelectTopic(topic)}
                    className={`whitespace-nowrap px-2.5 sm:px-3 py-1.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-theme-accent text-white dark:text-zinc-950 font-semibold"
                        : "text-theme-secondary hover:text-theme-primary hover:bg-theme-elevated"
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>

            {/* Subject (wrapping textarea prevents horizontal clipping on narrow screens) */}
            <textarea
              id="contact-subject"
              name="subject"
              rows={draftSubject.length > 32 ? 2 : 1}
              aria-label="Email subject"
              value={draftSubject}
              onChange={(e) => setDraftSubject(e.target.value)}
              className="w-full bg-transparent text-sm font-mono font-semibold text-theme-primary focus:outline-none border-b border-theme-border/60 pb-2.5 mb-3 focus:border-theme-accent transition-colors resize-none leading-snug"
            />

            {/* Message */}
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              aria-label="Email message"
              value={draftBody}
              onChange={(e) => setDraftBody(e.target.value)}
              className="w-full bg-transparent text-xs sm:text-sm font-mono text-theme-secondary focus:text-theme-primary focus:outline-none resize-none leading-relaxed mb-4"
            />

            {/* Actions */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-theme-border/60">
              <CoordinateInkButton
                href={mailtoUrl}
                label="Send Email"
                variant="primary"
                size="md"
                rounded="full"
                icon={<Mail size={14} />}
                iconPosition="left"
                className="font-mono text-xs font-bold min-h-[42px] px-5"
              />

              <button
                type="button"
                onClick={handleCopyDraft}
                aria-live="polite"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-theme-muted hover:text-theme-primary transition-colors cursor-pointer py-2"
              >
                {copiedDraft ? (
                  <>
                    <Check size={13} className="text-theme-accent" />
                    <span className="text-theme-accent font-semibold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy text</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (isStandalone) {
    return <div className="w-full text-theme-primary max-w-full overflow-hidden">{content}</div>;
  }

  return (
    <section
      id="contact"
      className="w-full py-12 sm:py-24 px-4 sm:px-6 md:px-8 bg-theme-base text-theme-primary relative z-10 border-t border-theme-border/60 transition-colors duration-300 max-w-full overflow-hidden"
    >
      {content}
    </section>
  );
}
