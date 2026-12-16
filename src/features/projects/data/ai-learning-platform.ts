import type { ProjectData } from "../types";

export const aiLearningPlatformProject: ProjectData = {
  slug: "ai-learning-platform",
  project_name: "AI Learning & Automated Lesson Synthesis Platform",
  code_link: "",
  demo_link: "",
  role: "Lead Fullstack & AI Engineer",
  status: "NDA Protected • Proprietary Institutional Platform",
  visibility: "nda",
  platforms: [
    "Next.js 16 Web App",
    "NestJS 11 + Prisma 7 API",
    "WebRTC Live AI Tutor + Media Workers",
  ],
  description:
    "Company-built institutional AI learning and automated lesson synthesis monorepo featuring multi-scene curriculum scripting, FFmpeg + whisper.cpp subtitle pipelines, WebRTC real-time interactive tutoring, and multi-tenant governance.",
  long_description:
    "Architected and engineered an institutional AI learning and automated media synthesis monorepo combining a Next.js 16 + React 19 frontend, a 37-module NestJS 11 backend on PostgreSQL 16 (72 Prisma 7 models and 51 enums via @prisma/adapter-pg), and an optional Go PDF/OCR microservice. Built a priority-routed multi-provider AI gateway powered by AWS Bedrock and database-seeded prompts to automate multi-scene lecture scripting, picture-tray auto-scene planning, multipart FFmpeg video stitching, whisper.cpp word-aligned subtitles, and advisory-locked partial scene regeneration. Paired the media pipeline with real-time WebRTC live avatar tutoring (maintaining 20-minute session continuity), oral graded discussions with adaptive reteaching interventions, creative writing evaluation, handwriting capture, and per-tenant quota & health governance.",
  category: "Applied AI & EdTech",
  technologies: [
    "NestJS 11",
    "Next.js 16",
    "React 19",
    "TypeScript",
    "PostgreSQL 16",
    "Prisma 7",
    "AWS Bedrock",
    "FFmpeg",
    "whisper.cpp",
    "WebRTC",
    "Go (OCR Service)",
    "Socket.io",
    "Tailwind CSS v4",
  ],
  metrics: "37 NestJS Modules • 72 Prisma Models • 60% Batch Turnaround Cut",
  pipeline: [
    {
      label: "01. Curriculum & Script Engine",
      detail: "Priority-routed multi-provider LLM gateway (AWS Bedrock + DB-seeded prompts) generates structured multi-scene lesson outlines and studio scene plans.",
    },
    {
      label: "02. Media Synthesis & Locking",
      detail: "Multipart FFmpeg stitching and whisper.cpp subtitle alignment with advisory locks for partial scene regeneration, HMAC webhooks, and cron poll recovery.",
    },
    {
      label: "03. WebRTC Live AI Tutor",
      detail: "Interactive WebRTC live avatar sessions with custom endpoint silencing, 20-minute session continuity, and synchronized classroom transcripts.",
    },
    {
      label: "04. Adaptive Assessments & Governance",
      detail: "Oral graded discussions with reteaching triggers, creative writing & handwriting capture, tenant usage limits, and 13 automated system health checks every 10 minutes.",
    },
  ],
  architecture: [
    "Modular npm workspaces monorepo: Next.js 16 + React 19 frontend (TanStack Query, Zustand, Socket.io), 37-module NestJS 11 API, and an optional Go PDF/OCR extraction service",
    "Relational data backbone spanning 72 Prisma 7 models and 51 enums on PostgreSQL 16 with per-tenant isolation, httpOnly JWT rotation, and encrypted runtime configuration",
    "Resilient async media pipeline with FFmpeg multipart assembly, whisper.cpp word-level captioning, advisory-locked scene regeneration, and signed S3/local media proxying",
    "Real-time WebRTC conversational tutor and adaptive oral/written assessment loops protected by workspace usage quotas and 13 periodic health checks",
  ],
  highlights: [
    "Engineered a 37-module NestJS 11 + Prisma 7 platform (72 models, 51 enums) supporting automated video lessons, oral discussions, and live WebRTC tutoring",
    "Cut video batch turnaround by 60% across 100+ production batches using advisory-locked partial scene regeneration, FFmpeg stitching, and webhook/poll recovery",
    "Delivered hardened multi-tenant controls with encrypted runtime secrets, signed media delivery, and automated 10-minute operational health diagnostics",
  ],
  caseStudy: {
    problem:
      "Manual curriculum scripting, multi-scene lecture video assembly, subtitle timing, and individualized oral or writing feedback created multi-day production bottlenecks across institutional cohorts.",
    audience: "Institutional educators, curriculum studio teams, and enrolled learners (specific organization omitted under NDA).",
    ownership:
      "Lead Full-Stack & AI Engineer—architected core backend NestJS modules, PostgreSQL/Prisma data models, AWS Bedrock & media orchestration workers, WebRTC tutoring workflows, and Next.js frontend delivery.",
    engagementContext: "Company-built proprietary platform (NDA Protected)",
    tradeoffs: [
      {
        decision: "Advisory-locked partial scene regeneration + HMAC/cron recovery over full-video re-renders",
        rationale:
          "Isolated edits to individual lesson scenes so updating a slide or narration line never invalidated an entire multi-chapter FFmpeg render or caused concurrent worker race conditions.",
      },
      {
        decision: "Priority-routed AI gateway with DB-seeded prompts over hardcoded single-provider calls",
        rationale:
          "Allowed task-specific routing (scripting, oral grading, writing evaluation) across AWS Bedrock and fallback providers with centrally versioned prompts and encrypted configuration.",
      },
      {
        decision: "Signed backend media proxy + per-tenant isolation over public bucket URLs",
        rationale:
          "Kept institutional lesson videos, handwriting captures, and session audio private across tenants while supporting seamless S3 and local object storage backends.",
      },
    ],
    evidenceNote:
      "Module, model, and architecture metrics come directly from the production monorepo; the 60% batch turnaround reduction across 100+ production batches reflects internal engineering delivery comparisons against earlier manual video workflows.",
    confidentialityNote:
      "Strict NDA compliance: real product/client names, internal repository links, live deployment URLs, tenant domains, and UI screenshots are omitted. Only anonymized architectural patterns and verified engineering outcomes are shared.",
  },
};

