"use client";

import Image from "next/image";
import Link from "next/link";
import { type ProjectData } from "@/lib/data";
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Zap,
  Package,
  GitBranch,
  Lock,
  Target,
  Scale,
  FileCheck2,
  Smartphone,
  Monitor,
} from "lucide-react";
import { GitHubRepoBadge } from "./GitHubRepoBadge";
import { CoordinateInkButton } from "@/components/ui/CoordinateInkButton";
import { hasDistinctDemoLink } from "../utils";

interface ProjectDetailViewProps {
  project: ProjectData;
  allProjects: ProjectData[];
}

export function ProjectDetailView({ project, allProjects }: ProjectDetailViewProps) {
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    currentIndex !== -1 && currentIndex + 1 < allProjects.length
      ? allProjects[currentIndex + 1]
      : allProjects[0];

  const hasDistinctDemo = hasDistinctDemoLink(project);

  return (
    <article className="w-full min-h-screen pt-20 pb-12 sm:pt-24 sm:pb-16 px-4 sm:px-6 md:px-8 bg-theme-base text-theme-primary transition-colors duration-300 max-w-full overflow-hidden">
      <div className="max-w-5xl mx-auto">
        {/* Back Link */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-theme-muted hover:text-theme-primary transition-colors group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        {/* Header */}
        <header className="flex flex-col gap-3 sm:gap-4 mb-8 sm:mb-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-theme-muted">
            <span className="text-theme-accent font-semibold uppercase tracking-wider">
              {project.category}
            </span>
            {project.metrics && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-theme-secondary">{project.metrics}</span>
              </>
            )}
          </div>

          <h1 className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl text-theme-primary tracking-tight leading-tight break-words font-sans font-black">
            {project.project_name}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-theme-secondary font-light leading-relaxed max-w-3xl">
            {project.description}
          </p>

          {project.platforms && project.platforms.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {project.platforms.map((platform) => {
                const isMobile = platform.toLowerCase().includes("mobile");
                return (
                  <span
                    key={platform}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono ${
                      isMobile
                        ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-medium"
                        : "border-theme-border bg-theme-surface text-theme-secondary"
                    }`}
                  >
                    {isMobile ? <Smartphone size={11} /> : <Monitor size={11} className="text-theme-accent" />}
                    <span>{platform}</span>
                  </span>
                );
              })}
            </div>
          )}

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            {hasDistinctDemo && project.demo_link && (
              <CoordinateInkButton
                href={project.demo_link}
                target="_blank"
                rel="noopener noreferrer"
                label="Explore Live System"
                variant="primary"
                size="md"
                rounded="xl"
                icon={<ExternalLink size={14} />}
                iconPosition="left"
                className="w-full sm:w-auto"
              />
            )}

            {project.npm_link && (
              <a
                href={project.npm_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-600/30 dark:border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400 hover:bg-red-500/20 text-xs font-mono font-semibold transition-all w-full sm:w-auto"
              >
                <Package size={14} />
                <span>npm Package</span>
                <ExternalLink size={12} className="opacity-70" />
              </a>
            )}

            {project.code_link && (
              <GitHubRepoBadge
                repoUrl={project.code_link}
                className="py-2.5 px-4 rounded-xl border border-theme-border bg-theme-surface hover:bg-theme-hover text-theme-primary text-xs font-mono transition-all w-full sm:w-auto justify-center"
              />
            )}

            {!hasDistinctDemo && !project.code_link && !project.npm_link && (
              <div className="inline-flex items-center gap-2 text-xs font-mono text-theme-muted">
                <span className="w-2 h-2 rounded-full bg-theme-accent/80" />
                <span>{project.status || "Proprietary Production System"}</span>
              </div>
            )}
          </div>
        </header>

        {/* Clean Visual Cover */}
        {project.image && (
          <figure className="mb-10 sm:mb-12">
            <div className="relative w-full h-[200px] xs:h-[240px] sm:h-[340px] md:h-[380px] rounded-2xl overflow-hidden border border-theme-border/70">
              <Image
                src={project.image}
                alt={project.project_name}
                fill
                sizes="(max-width: 768px) 100vw, 1024px"
                className="object-cover object-top"
                preload
              />
              <div className="absolute inset-0 bg-gradient-to-t from-theme-base/80 via-transparent to-transparent" />
            </div>
            {project.imageCaption && (
              <figcaption className="mt-2.5 text-[11px] sm:text-xs font-mono text-theme-muted">
                {project.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Editorial Content + Clean Metadata Sidebar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12">
          {/* Main Editorial Column */}
          <div className="md:col-span-8 flex flex-col gap-10">
            {/* Overview */}
            <section>
              <h2 className="text-xs font-mono uppercase tracking-widest text-theme-accent font-semibold mb-3">
                Overview
              </h2>
              <p className="text-sm sm:text-base text-theme-secondary leading-relaxed">
                {project.long_description || project.description}
              </p>
            </section>

            {/* Case Study Context: Problem, Audience & Ownership */}
            {project.caseStudy && (
              <section className="pt-8 border-t border-theme-border/60 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-4 sm:p-5 rounded-2xl border border-theme-border/70 bg-theme-surface/60">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-theme-accent font-semibold mb-2">
                    <Target size={13} />
                    <span>Problem &amp; Audience</span>
                  </div>
                  <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed mb-2.5">
                    {project.caseStudy.problem}
                  </p>
                  <p className="text-[11px] font-mono text-theme-muted">
                    Audience: <span className="text-theme-primary">{project.caseStudy.audience}</span>
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl border border-theme-border/70 bg-theme-surface/60">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-theme-accent font-semibold mb-2">
                    <CheckCircle2 size={13} />
                    <span>Role &amp; Ownership</span>
                  </div>
                  <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed mb-2.5">
                    {project.caseStudy.ownership}
                  </p>
                  {project.caseStudy.engagementContext && (
                    <p className="text-[11px] font-mono text-theme-muted">
                      Scope: <span className="text-theme-primary">{project.caseStudy.engagementContext}</span>
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Key Architectural Tradeoffs */}
            {project.caseStudy?.tradeoffs && project.caseStudy.tradeoffs.length > 0 && (
              <section className="pt-8 border-t border-theme-border/60">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-theme-accent font-semibold mb-4">
                  <Scale size={13} />
                  <span>Approach &amp; Tradeoffs</span>
                </div>
                <div className="flex flex-col gap-3.5">
                  {project.caseStudy.tradeoffs.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl border border-theme-border/60 bg-theme-surface/40"
                    >
                      <h3 className="text-xs sm:text-sm font-semibold font-sans text-theme-primary mb-1">
                        {item.decision}
                      </h3>
                      <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed">
                        {item.rationale}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Execution Pipeline / Layers (from README when available) */}
            {project.pipeline && project.pipeline.length > 0 && (
              <section className="pt-8 border-t border-theme-border/60">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-theme-accent font-semibold mb-5">
                  <GitBranch size={13} />
                  <span>Execution Pipeline &amp; Structure</span>
                </div>
                <div className="divide-y divide-theme-border/50">
                  {project.pipeline.map((step, idx) => (
                    <div
                      key={idx}
                      className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                    >
                      <span className="text-xs font-mono font-semibold text-theme-primary sm:w-52 flex-shrink-0">
                        {step.label}
                      </span>
                      <span className="text-xs sm:text-sm text-theme-secondary leading-relaxed">
                        {step.detail}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Architecture */}
            {project.architecture && project.architecture.length > 0 && (
              <section className="pt-8 border-t border-theme-border/60">
                <h2 className="text-xs font-mono uppercase tracking-widest text-theme-accent font-semibold mb-4">
                  Architecture &amp; Engineering
                </h2>
                <ul className="flex flex-col gap-3">
                  {project.architecture.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Zap size={14} className="text-theme-accent mt-1 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-theme-secondary leading-relaxed break-words">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Highlights */}
            {project.highlights && project.highlights.length > 0 && (
              <section className="pt-8 border-t border-theme-border/60">
                <h2 className="text-xs font-mono uppercase tracking-widest text-theme-accent font-semibold mb-4">
                  Key Results
                </h2>
                <ul className="flex flex-col gap-3">
                  {project.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 size={14} className="text-theme-accent mt-1 flex-shrink-0" />
                      <span className="text-xs sm:text-sm text-theme-secondary leading-relaxed break-words">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Verification Scope & Confidentiality */}
            {(project.caseStudy?.evidenceNote || project.caseStudy?.confidentialityNote) && (
              <section className="pt-8 border-t border-theme-border/60 flex flex-col gap-3">
                {project.caseStudy.evidenceNote && (
                  <div className="p-4 rounded-xl border border-theme-border/60 bg-theme-surface/50 flex items-start gap-3">
                    <FileCheck2 size={15} className="text-theme-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <h2 className="text-[11px] font-mono uppercase tracking-wider text-theme-accent font-semibold mb-1">
                        Measurement &amp; Verification Scope
                      </h2>
                      <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed">
                        {project.caseStudy.evidenceNote}
                      </p>
                    </div>
                  </div>
                )}

                {project.caseStudy.confidentialityNote && (
                  <div className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/5 flex items-start gap-3">
                    <Lock size={15} className="text-amber-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <h2 className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-semibold mb-1">
                        Confidentiality Scope
                      </h2>
                      <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed">
                        {project.caseStudy.confidentialityNote}
                      </p>
                    </div>
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Clean Hairline Sidebar */}
          <aside className="md:col-span-4 flex flex-col gap-8">
            <div className="border-t border-theme-border/60 pt-5 md:border-t-0 md:pt-0 flex flex-col gap-3 text-xs font-mono">
              <h3 className="uppercase tracking-widest text-theme-muted font-semibold mb-1">
                Project Details
              </h3>

              <div className="flex items-center justify-between gap-3 py-2.5 border-b border-theme-border/50">
                <span className="text-theme-muted">Domain</span>
                <span className="text-theme-primary font-medium text-right">{project.category}</span>
              </div>

              <div className="flex items-center justify-between gap-3 py-2.5 border-b border-theme-border/50">
                <span className="text-theme-muted">Status</span>
                <span className="text-theme-primary font-medium text-right">
                  {project.status || "Production"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 py-2.5 border-b border-theme-border/50">
                <span className="text-theme-muted">Role</span>
                <span className="text-theme-accent font-medium text-right">
                  {project.role || "Fullstack Engineer"}
                </span>
              </div>

              {project.platforms && project.platforms.length > 0 && (
                <div className="flex flex-col gap-1.5 py-2.5 border-b border-theme-border/50">
                  <span className="text-theme-muted">Platforms</span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="px-2 py-0.5 rounded bg-theme-elevated border border-theme-border/70 text-[11px] text-theme-primary"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-theme-muted font-semibold mb-3">
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md border border-theme-border/70 text-[11px] font-mono text-theme-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group pt-5 border-t border-theme-border/60 flex flex-col gap-1.5"
              >
                <div className="flex items-center justify-between text-xs font-mono text-theme-muted group-hover:text-theme-accent transition-colors">
                  <span>Next Project</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
                <span className="text-sm font-semibold font-sans text-theme-primary group-hover:text-theme-accent transition-colors line-clamp-1">
                  {nextProject.project_name}
                </span>
              </Link>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
