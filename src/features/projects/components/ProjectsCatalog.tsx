"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { userData } from "@/lib/data";
import { Search, ExternalLink, ArrowRight, Sparkles, Filter, Package, Smartphone, Lock } from "lucide-react";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { type ProjectData } from "../types";
import { GitHubRepoBadge } from "./GitHubRepoBadge";
import { NdaBlueprintCover } from "./NdaBlueprintCover";
import { hasDistinctDemoLink } from "../utils";

function ProjectCategoryBadges({
  project,
  surfaceOverlay = false,
}: {
  project: ProjectData;
  surfaceOverlay?: boolean;
}) {
  const hasMobile = project.platforms?.some((p) => p.toLowerCase().includes("mobile"));
  const isNda = project.visibility === "nda";

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <span
        className={`px-2.5 py-1 text-[10px] uppercase tracking-wider rounded-full border border-theme-border font-mono ${
          surfaceOverlay
            ? "bg-theme-surface/90 text-theme-accent"
            : "bg-theme-accent-subtle text-theme-accent"
        }`}
      >
        {project.category}
      </span>
      {hasMobile && (
        <span
          className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] uppercase tracking-wider rounded-full border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 font-mono ${
            surfaceOverlay ? "bg-emerald-500/15 backdrop-blur-xs" : "bg-emerald-500/10"
          }`}
        >
          <Smartphone size={10} />
          <span>+ Mobile App</span>
        </span>
      )}
      {isNda && (
        <span
          className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] uppercase tracking-wider rounded-full border border-theme-border text-theme-secondary font-mono ${
            surfaceOverlay ? "bg-theme-surface/90 backdrop-blur-xs" : "bg-theme-elevated"
          }`}
        >
          <Lock size={10} className="text-theme-muted" />
          <span>NDA</span>
        </span>
      )}
    </div>
  );
}

export function ProjectsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "applied ai", label: "Applied AI" },
    { id: "agentic ai", label: "Agentic AI" },
    { id: "full stack", label: "Full Stack" },
    { id: "mobile", label: "Mobile" },
    { id: "frontend", label: "Design Systems" },
  ];

  const filteredProjects = useMemo(() => {
    return userData.Projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "all" ||
        project.category.toLowerCase().includes(selectedCategory.toLowerCase());

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        project.project_name.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="w-full text-theme-primary">
      {/* Controls Bar: Search & Category Pills */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 sm:gap-4 mb-8 sm:mb-12 p-3.5 sm:p-5 rounded-2xl border border-theme-border bg-theme-surface/95 shadow-sm">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-muted" />
          <input
            id="projects-search"
            name="search"
            aria-label="Search projects"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by keyword, technology, or domain..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-theme-border bg-theme-elevated text-xs font-mono text-theme-primary placeholder:text-theme-muted focus:outline-none focus:border-theme-accent transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-theme-muted hover:text-theme-primary cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Pills — single scrollable strip on mobile, wrapped on md+ */}
        <div className="flex flex-nowrap overflow-x-auto pb-1 scrollbar-none sm:flex-wrap items-center gap-1.5">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-mono whitespace-nowrap flex-shrink-0 min-h-[40px] sm:min-h-0 transition-all cursor-pointer ${
                  isActive
                    ? "bg-theme-accent text-white dark:text-zinc-950 font-bold shadow-xs"
                    : "text-theme-secondary hover:text-theme-primary hover:bg-theme-hover"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between mb-8 text-xs font-mono text-theme-muted">
        <span>
          Showing <span className="text-theme-primary font-bold">{filteredProjects.length}</span> of{" "}
          {userData.Projects.length} production projects
        </span>
        {searchQuery && (
          <span className="text-theme-accent">
            Filtered by &ldquo;{searchQuery}&rdquo;
          </span>
        )}
      </div>

      {/* Grid of Projects */}
      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center p-8 rounded-2xl border border-dashed border-theme-border bg-theme-surface/40">
          <Filter size={32} className="text-theme-muted mb-3" />
          <h3 className="text-base font-bold text-theme-primary mb-1">No matching projects found</h3>
          <p className="text-xs text-theme-secondary max-w-sm mb-4">
            Try adjusting your search query or switching categories.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("all");
              setSearchQuery("");
            }}
            className="px-4 py-2 rounded-lg bg-theme-elevated hover:bg-theme-hover text-xs font-mono text-theme-primary transition-colors cursor-pointer border border-theme-border"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {filteredProjects.map((project, index) => (
            <ScrollReveal
              key={project.slug || project.project_name}
              delayMs={(index % 3) * 80}
              className="h-full"
            >
              <SpotlightCard
                className="group h-full flex flex-col justify-between rounded-2xl border border-theme-border bg-theme-surface/95 overflow-hidden hover:border-theme-accent transition-colors duration-300 shadow-md hover:shadow-lg"
              >
              <div>
                {/* Image Cover or Sanitized NDA Blueprint — hidden on mobile for fast, image-free index */}
                <div className="hidden md:block relative w-full h-52 overflow-hidden bg-theme-elevated">
                  {project.image ? (
                    <>
                      <Image
                        src={project.image}
                        alt={project.project_name}
                        fill
                        sizes="(max-width: 1200px) 50vw, 33vw"
                        className="object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-theme-surface via-theme-surface/40 to-transparent" />
                    </>
                  ) : (
                    <NdaBlueprintCover project={project} />
                  )}

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
                    <ProjectCategoryBadges project={project} surfaceOverlay />
                    <span className="text-xs text-theme-muted font-mono shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Mobile-only compact header badge row (image-free) */}
                <div className="md:hidden px-4 pt-4 flex items-center justify-between gap-2">
                  <ProjectCategoryBadges project={project} />
                  <span className="text-xs text-theme-muted font-mono shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-6">
                  {project.metrics && (
                    <div className="inline-flex max-w-full items-center gap-1.5 px-2.5 py-1 rounded-md bg-theme-accent-subtle border border-theme-border text-[10px] sm:text-[11px] font-mono text-theme-accent mb-2.5 sm:mb-3 font-medium">
                      <Sparkles size={11} className="flex-shrink-0" />
                      <span className="truncate">{project.metrics}</span>
                    </div>
                  )}

                  <h3 className="text-base sm:text-lg font-bold font-sans text-theme-primary mb-1.5 sm:mb-2 leading-snug group-hover:text-theme-accent transition-colors break-words">
                    <Link href={`/projects/${project.slug}`}>
                      {project.project_name}
                    </Link>
                  </h3>

                  <p className="text-xs text-theme-secondary font-light leading-relaxed mb-3 sm:mb-5 line-clamp-2 sm:line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills — compact 3 pills on mobile, 4 on sm+ */}
                  <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-3 sm:mb-6">
                    {project.technologies.slice(0, 4).map((tech, tIdx) => (
                      <span
                        key={tech}
                        className={`px-2 py-0.5 text-[10px] font-mono rounded bg-theme-elevated border border-theme-border text-theme-secondary ${
                          tIdx >= 3 ? "hidden sm:inline-block" : ""
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="sm:hidden px-1.5 py-0.5 text-[10px] font-mono rounded bg-theme-elevated text-theme-muted">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                    {project.technologies.length > 4 && (
                      <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-theme-elevated text-theme-muted">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Actions & Live GitHub Telemetry */}
              <div className="px-4 sm:px-6 pb-4 sm:pb-6 pt-3 border-t border-theme-border flex items-center justify-between text-xs font-mono flex-wrap gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  {project.code_link && (
                    <GitHubRepoBadge repoUrl={project.code_link} />
                  )}

                  {hasDistinctDemoLink(project) && project.demo_link && (
                    <a
                      href={project.demo_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-theme-accent hover:brightness-125 transition-colors"
                    >
                      <ExternalLink size={13} />
                      <span>Live</span>
                    </a>
                  )}

                  {project.npm_link && (
                    <a
                      href={project.npm_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-red-700 dark:text-red-400 hover:brightness-125 transition-colors"
                      title="View on npm"
                    >
                      <Package size={13} />
                      <span>npm</span>
                    </a>
                  )}

                  {!project.code_link && !hasDistinctDemoLink(project) && !project.npm_link && (
                    <span
                      title={project.status}
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono text-theme-muted max-w-[190px] truncate"
                    >
                      {project.visibility === "nda" && <Lock size={11} className="flex-shrink-0" />}
                      <span className="truncate">
                        {project.visibility === "nda"
                          ? "Confidential Case Study"
                          : project.status || "Case Study"}
                      </span>
                    </span>
                  )}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="flex items-center gap-1 text-theme-secondary hover:text-theme-accent group-hover:translate-x-0.5 transition-all"
                >
                  <span>Case Study</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        ))}
        </div>
      )}
    </div>
  );
}
