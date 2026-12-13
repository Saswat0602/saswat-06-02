"use client";

import { ArrowRight, MapPin, Layers, Cpu, Mail, Compass, Workflow, Smartphone, FileText } from "lucide-react";
import Link from "next/link";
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

  const coreCompetencies = [
    { label: "Full Stack (Next.js 15 / React 19 / Node)", icon: Layers },
    { label: "Mobile Applications (React Native)", icon: Smartphone },
    { label: "Agent & AI Integration (GenAI)", icon: Workflow },
    { label: "AWS Bedrock & Enterprise RAG", icon: Cpu },
  ];



  return (
    <section
      onPointerMove={handlePointerMove}
      className="relative w-full min-h-[100dvh] sm:min-h-screen flex flex-col items-start sm:items-center justify-center overflow-hidden px-5 sm:px-6 md:px-8 pt-20 pb-16 sm:pt-24 sm:pb-16 bg-theme-base text-theme-primary transition-colors duration-300 max-w-full"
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

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-start sm:items-center text-left sm:text-center w-full">
        {/* Status & Focus Line */}
        <div className="hero-enter inline-flex flex-wrap items-center justify-start sm:justify-center gap-2 mb-4 sm:mb-7 max-w-full">
          {/* Mobile clean borderless eyebrow */}
          <div className="sm:hidden inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-theme-accent font-medium">
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-theme-accent flex-shrink-0" />
            <span>Saswat Ranjan · SDE 1</span>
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
          {/* Mobile: Clean non-breaking display headline */}
          <h1 className="sm:hidden text-[34px] xs:text-[38px] font-black font-sans tracking-tight leading-[1.06] text-theme-primary text-left">
            Building fast{" "}
            <span className="text-theme-accent whitespace-nowrap">full-stack</span>{" "}
            apps &amp;{" "}
            <span className="text-theme-accent whitespace-nowrap">AI agents.</span>
          </h1>

          {/* Desktop/Tablet: Interactive Elastic Canvas Typography */}
          <div className="hidden sm:block">
            <ElasticHeroName
              name={userData.name}
              onRippleClick={() => notifyAction("hearts", "WHOA—WOBBLY TYPOGRAPHY!!")}
            />
            <div className="text-lg md:text-xl font-mono font-medium tracking-tight text-theme-accent mt-2 leading-snug">
              <PrecisionDecode text="Full-Stack Systems • Mobile Applications • Agent & AI Integration • GenAI & RAG" duration={750} />
            </div>
          </div>
        </div>

        {/* Introduction Subtitle */}
        <p className="hero-enter hero-enter-d2 max-w-md sm:max-w-3xl text-sm sm:text-base md:text-lg text-theme-secondary mb-7 sm:mb-10 leading-relaxed font-sans font-light sm:px-2 text-left sm:text-center">
          <span className="sm:hidden">
            Next.js, NestJS &amp; React Native engineer at{" "}
            <strong className="text-theme-primary font-semibold">NetTantra</strong>{" "}
            shipping automated pipelines &amp; enterprise RAG.
          </span>
          <span className="hidden sm:inline">
            Software Engineer (SDE 1) at NetTantra Technologies with 3+ years of production experience shipping high-throughput web apps, cross-platform mobile applications, automated video generation pipelines, and agentic AI integrations.
          </span>
        </p>

        {/* Core Competencies Badges — desktop/tablet */}
        <div className="hero-enter hero-enter-d3 hidden sm:flex flex-wrap items-center justify-center gap-2.5 mb-10 max-w-3xl">
          {coreCompetencies.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-theme-border bg-theme-surface/90 text-xs text-theme-secondary shadow-xs hover:border-theme-accent hover:text-theme-primary transition-colors duration-200 font-mono"
            >
              <Icon size={13} className="text-theme-accent flex-shrink-0" />
              <span>{label}</span>
            </div>
          ))}
        </div>

        {/* Mobile Call to Actions: Sleek Single Pill + Open Inline Text Links (Zero Stacked Boxes) */}
        <div className="hero-enter hero-enter-d2 sm:hidden flex flex-wrap items-center gap-x-5 gap-y-3 w-full mb-8">
          <CoordinateInkButton
            href="/projects"
            label="Explore Work"
            variant="primary"
            size="sm"
            rounded="full"
            icon={<ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />}
            className="min-h-[42px] px-5 font-semibold"
          />

          <Link
            href="/#contact"
            onClick={handleContactScroll}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-theme-primary hover:text-theme-accent transition-colors py-2"
          >
            <span>Contact</span>
            <ArrowRight size={12} className="text-theme-accent" />
          </Link>

          <a
            href="/resume"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-theme-secondary hover:text-theme-accent transition-colors py-2"
          >
            <span>Resume</span>
            <FileText size={12} className="text-theme-accent" />
          </a>
        </div>

        {/* Mobile Quiet Metadata Footer Line */}
        <div className="hero-enter hero-enter-d3 sm:hidden w-full pt-4 border-t border-theme-border/60 flex items-center justify-between text-[11px] font-mono text-theme-muted pr-12">
          <span>3+ yrs in production</span>
          <span className="inline-flex items-center gap-1">
            <MapPin size={11} className="text-theme-accent flex-shrink-0" />
            <span>Bhubaneswar, IN</span>
          </span>
        </div>

        {/* Desktop Call to Actions — Centered Magnetic Row (sm+) */}
        <div className="hero-enter hero-enter-d3 hidden sm:flex flex-row items-center justify-center gap-4 mb-8 w-auto">
          <MagneticButton strength={0.25} radius={90} className="w-fit">
            <CoordinateInkButton
              href="/projects"
              onMouseEnter={() => notifyHover("projects", "Let's inspect the shipped systems!")}
              onMouseLeave={() => notifyHover(null)}
              label="Explore Work"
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
              label="Direct Contact"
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
    </section>
  );
}
