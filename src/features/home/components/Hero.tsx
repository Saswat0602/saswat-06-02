"use client";

import { ArrowRight, ArrowUpRight, MapPin, Mail, Compass, FileText } from "lucide-react";
import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { userData } from "@/lib/data";
import { CoordinateInkButton } from "@/components/ui/CoordinateInkButton";
import {
  PrecisionDecode,
  MagneticButton,
} from "@/components/ui/motion";

import { useRef, useCallback, useEffect } from "react";
import { useCompanionReactionDispatch } from "@/features/companion/context/CompanionReactionContext";
import { scrollToTarget } from "@/components/layout/SmoothScrollProvider";
import { ElasticHeroName } from "./ElasticHeroName";

export function Hero() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const pointerRafRef = useRef<number>(0);
  const pointerCoordsRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const { notifyHover, notifyAction } = useCompanionReactionDispatch();

  const handleContactScroll = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      e.preventDefault();
      scrollToTarget("#contact");
      notifyAction("backflip", "Incoming message! Doing a celebratory flip!");
    },
    [notifyAction]
  );

  useEffect(() => {
    return () => {
      if (pointerRafRef.current) cancelAnimationFrame(pointerRafRef.current);
    };
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || !spotlightRef.current) return;
    pointerCoordsRef.current.x = e.clientX;
    pointerCoordsRef.current.y = e.clientY;
    if (pointerRafRef.current) return;
    pointerRafRef.current = requestAnimationFrame(() => {
      pointerRafRef.current = 0;
      const node = spotlightRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--hero-x", `${pointerCoordsRef.current.x - rect.left}px`);
      node.style.setProperty("--hero-y", `${pointerCoordsRef.current.y - rect.top}px`);
    });
  }, []);

  const featuredCaseStudies = [
    {
      slug: "orbito",
      name: "Orbito",
      outcome: "41-Module AI Workspace",
    },
    {
      slug: "ai-learning-platform",
      name: "AI Learning Platform",
      outcome: "60% Faster Video Batches",
    },
    {
      slug: "shomes",
      name: "Shomes",
      outcome: "Live Spatial Marketplace",
    },
  ] as const;



  return (
    <section
      onPointerMove={handlePointerMove}
      className="relative w-full min-h-[100svh] sm:min-h-screen flex flex-col items-start sm:items-center justify-between sm:justify-center overflow-hidden px-5 sm:px-6 md:px-8 pt-24 pb-7 sm:pt-24 sm:pb-16 bg-theme-base text-theme-primary transition-colors duration-300 max-w-full"
    >
      {/* Dynamic Background: Blueprint Grid & Ambient Vignette */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Glow ambient (pure radial-gradient — zero expensive CSS filter blur) */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] md:w-[1150px] h-[520px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 35%, var(--color-accent-subtle) 0%, transparent 72%)",
          }}
        />

        {/* Interactive Pointer Radial Spotlight */}
        <div
          ref={spotlightRef}
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            background:
              "radial-gradient(600px circle at var(--hero-x, 50%) var(--hero-y, 40%), var(--color-accent-subtle), transparent 70%)",
          }}
        />

        {/* 24px Structural Hairlines with Smooth Radial Vignette Mask */}
        <div className="absolute inset-0 opacity-100 blueprint-grid-24" />

        {/* Gradient fade to bottom */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-theme-base/50 to-theme-base" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex-1 sm:flex-none flex flex-col items-start sm:items-center justify-between sm:justify-center text-left sm:text-center w-full">
        {/* Top/Main Hero Cluster (optically centered on mobile & centered on sm+) */}
        <div className="my-auto sm:my-0 w-full flex flex-col items-start sm:items-center pt-2 sm:pt-0">
          {/* Status & Focus Line */}
          <div className="hero-enter inline-flex flex-wrap items-center justify-start sm:justify-center gap-2 mb-3.5 sm:mb-7 max-w-full">
            {/* Mobile clean single-line status eyebrow */}
            <div className="sm:hidden inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-theme-accent font-medium whitespace-nowrap">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-theme-accent flex-shrink-0" />
              <span>SDE 1 · NetTantra</span>
            </div>

            {/* Desktop open typographic eyebrow */}
            <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-theme-accent font-medium tracking-wider uppercase">
              <Compass size={12} className="flex-shrink-0" />
              <PrecisionDecode text="Full-Stack & Applied AI" duration={600} />
            </div>
            <span className="text-theme-muted hidden sm:inline">·</span>
            <div className="hidden sm:flex items-center gap-1 text-xs font-mono text-theme-secondary">
              <span>3+ YOE · SDE 1</span>
            </div>
            <span className="text-theme-muted hidden sm:inline">·</span>
            <div className="hidden sm:flex items-center gap-1 text-xs font-mono text-theme-muted">
              <MapPin size={12} className="text-theme-accent flex-shrink-0" />
              <span>Bhubaneswar, India</span>
            </div>
          </div>

          {/* Headline */}
          <div className="hero-enter hero-enter-d1 mb-4 sm:mb-6 w-full sm:px-2">
            {/* Mobile: Authoritative Identity Headline + Discipline Subline */}
            <div className="sm:hidden">
              <h1 className="text-[clamp(2.3rem,11.2vw,3.15rem)] font-black font-sans tracking-tight leading-[0.98] text-theme-primary text-left">
                Saswat Ranjan
                <span className="block text-theme-accent">Mohanty.</span>
              </h1>
              <p className="text-xs font-mono text-theme-secondary tracking-wide mt-3">
                Full-Stack · Mobile · Applied AI Engineer
              </p>
            </div>

            {/* Desktop/Tablet: Interactive Elastic Canvas Typography */}
            <div className="hidden sm:block">
              <ElasticHeroName
                name={userData.name}
                onRippleClick={() => notifyAction("hearts", "WHOA—WOBBLY TYPOGRAPHY!!")}
              />
              <div className="text-lg md:text-xl font-mono font-medium tracking-tight text-theme-accent mt-2 leading-snug">
                <PrecisionDecode text="Full-Stack Web · Mobile Apps · Applied AI Systems" duration={750} />
              </div>
            </div>
          </div>

          {/* Introduction Subtitle */}
          <p className="hero-enter hero-enter-d2 max-w-[36ch] sm:max-w-2xl text-sm sm:text-base md:text-lg text-theme-secondary mb-6 sm:mb-8 leading-relaxed font-sans font-light sm:px-2 text-left sm:text-center">
            <span className="sm:hidden">
              I build fast <strong className="text-theme-primary font-semibold">Next.js</strong> &amp;{" "}
              <strong className="text-theme-primary font-semibold">React Native</strong> products alongside automated AI media pipelines—open to full-time and remote contract roles.
            </span>
            <span className="hidden sm:inline">
              I engineer fast web and mobile products alongside automated AI video pipelines and retrieval systems—currently SDE 1 at NetTantra Technologies, open to full-time roles and remote contract work.
            </span>
          </p>

          {/* Direct Case-Study Entry Points (replaces duplicate stack badges) */}
          <div className="hero-enter hero-enter-d3 hidden sm:flex flex-wrap items-center justify-center gap-2.5 mb-8 max-w-3xl">
            {featuredCaseStudies.map((study) => (
              <Link
                key={study.slug}
                href={`/projects/${study.slug}`}
                onMouseEnter={() => notifyHover("projects", `Inspect ${study.name} case study`)}
                onMouseLeave={() => notifyHover(null)}
                className="group/study inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-theme-border bg-theme-surface/90 text-xs text-theme-secondary shadow-xs hover:border-theme-accent hover:text-theme-primary transition-colors duration-200 font-mono"
              >
                <span className="font-semibold text-theme-primary group-hover/study:text-theme-accent transition-colors">
                  {study.name}
                </span>
                <span aria-hidden="true" className="text-theme-muted">·</span>
                <span>{study.outcome}</span>
                <ArrowUpRight size={12} className="text-theme-accent opacity-80 group-hover/study:translate-x-0.5 group-hover/study:-translate-y-0.5 transition-transform" />
              </Link>
            ))}
          </div>

          {/* Mobile Call to Actions: Guaranteed Single-Row Pair + Clean Inline Social Links */}
          <div className="hero-enter hero-enter-d2 sm:hidden flex flex-col items-start gap-4 w-full">
            <div className="flex items-center gap-4 w-full">
              <CoordinateInkButton
                href="/projects"
                label="View Projects"
                variant="primary"
                size="sm"
                rounded="full"
                icon={<ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />}
                className="min-h-[42px] px-5 font-semibold whitespace-nowrap"
              />

              <a
                href="/resume"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-theme-primary hover:text-theme-accent transition-colors py-2.5 whitespace-nowrap"
              >
                <FileText size={13} className="text-theme-accent flex-shrink-0" />
                <span>Resume</span>
                <ArrowUpRight size={12} className="text-theme-muted" />
              </a>
            </div>

            <div className="flex items-center gap-5 text-xs font-mono text-theme-muted">
              <a
                href="https://github.com/Saswat0602"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-theme-primary transition-colors py-1"
              >
                <GithubIcon size={13} className="text-theme-accent" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/saswat0602"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-theme-primary transition-colors py-1"
              >
                <LinkedinIcon size={13} className="text-theme-accent" />
                <span>LinkedIn</span>
              </a>
              <Link
                href="/#contact"
                onClick={handleContactScroll}
                className="inline-flex items-center gap-1 hover:text-theme-primary transition-colors py-1"
              >
                <span>Contact me</span>
                <ArrowRight size={12} className="text-theme-accent" />
              </Link>
            </div>
          </div>

          {/* Desktop Call to Actions — Centered Magnetic Row (sm+) */}
          <div className="hero-enter hero-enter-d3 hidden sm:flex flex-row items-center justify-center gap-4 mb-8 w-auto">
            <MagneticButton strength={0.25} radius={90} className="w-fit">
              <CoordinateInkButton
                href="/projects"
                onMouseEnter={() => notifyHover("projects", "Let's inspect the shipped systems!")}
                onMouseLeave={() => notifyHover(null)}
                label="View Projects"
                variant="primary"
                size="md"
                rounded="xl"
                icon={<ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />}
                className="min-h-[44px]"
              />
            </MagneticButton>

            <MagneticButton strength={0.25} radius={90} className="w-fit">
              <CoordinateInkButton
                href="/#contact"
                onMouseEnter={() => notifyHover("hire", "YES! Let's build something awesome together!")}
                onMouseLeave={() => notifyHover(null)}
                onClick={handleContactScroll}
                label="Contact Me"
                variant="secondary"
                size="md"
                rounded="xl"
                icon={<Mail size={15} />}
                iconPosition="left"
                className="min-h-[44px]"
              />
            </MagneticButton>

            <MagneticButton strength={0.25} radius={90} className="w-fit">
              <CoordinateInkButton
                href="/resume"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => notifyHover("resume", "Clean engineering track record. Zero fluff.")}
                onMouseLeave={() => notifyHover(null)}
                label="Resume [PDF]"
                variant="accent"
                size="md"
                rounded="xl"
                icon={<FileText size={14} className="text-theme-accent" />}
                iconPosition="left"
                className="font-mono min-h-[44px]"
              />
            </MagneticButton>
          </div>
        </div>

        {/* Mobile Bottom Scroll Cue (concise non-truncating anchor clear of MOCHI) */}
        <div className="hero-enter hero-enter-d3 sm:hidden w-full pt-3.5 border-t border-theme-border/60 flex items-center justify-start pr-36">
          <button
            type="button"
            onClick={() => scrollToTarget("#projects")}
            className="inline-flex items-center gap-2 text-[11px] font-mono text-theme-muted hover:text-theme-accent transition-colors cursor-pointer py-0.5 whitespace-nowrap"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-theme-accent/80 flex-shrink-0" />
            <span>View featured work ↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
