import type { ProjectData } from "../types";

export const orbitoProject: ProjectData = {
  slug: "orbito",
  project_name: "Orbito — AI Project & Task Management Platform",
  code_link: "https://github.com/Saswat0602/Orbito",
  demo_link: "",
  role: "Platform Architect",
  status: "Turborepo Monorepo • Go API + Next.js 16",
  visibility: "public",
  platforms: ["Next.js 16 Web App", "Go API (@orbito/api-go)", "Admin CLI (orbitoctl)"],
  description:
    "Production-grade enterprise task and project management platform with conversational AI task execution, in-app DOM browser automation, real-time Socket.IO event rooms, and multi-view project canvas.",
  long_description:
    "Engineered with Clean Architecture across a Turborepo monorepo combining a high-throughput Go 1.23 backend (@orbito/api-go built with go-chi/chi/v5, pgx/v5, sqlc, and 36 modular domain packages), a Next.js 16.5 / React 19 frontend (@orbito/frontend), and PostgreSQL 16 + Redis 7 (46 Prisma models, 26 enums). Delivers a keyboard-first workspace with LexoRank Kanban drag-and-drop, Agile sprints & burndown charts, Gantt timelines, conversational AI Copilot with in-app DOM browser automation (BrowserAgent), bidirectional Jira & IMAP/SMTP email-to-task pipelines, and Engine.IO v4 / Socket.IO v4 real-time rooms (/events).",
  image: "/projects/orbito.webp",
  imageCaption:
    "Authenticated Orbito Enterprise Kanban board captured from the local Next.js 16 + Go API stack.",
  category: "Applied AI & Systems",
  technologies: [
    "Next.js 16",
    "React 19",
    "Go (chi)",
    "TypeScript",
    "PostgreSQL 16",
    "Prisma & sqlc",
    "Redis 7 & Asynq",
    "Socket.IO v4",
    "Turborepo",
    "Docker",
    "Tailwind CSS v4",
  ],
  metrics: "36 Go Domain Modules • 46 Prisma Models • Live Socket.IO Rooms",
  pipeline: [
    {
      label: "@orbito/api-go (Go 1.23)",
      detail: "36 modular Handler -> Service -> Repository (sqlc) packages on chi/v5, pgxpool, and the orbitoctl operational CLI.",
    },
    {
      label: "@orbito/frontend (Next.js 16)",
      detail: "Keyboard-first App Router UI with RTK Query, TanStack Query, TipTap rich text, dnd-kit LexoRank Kanban, Recharts, and DOM BrowserAgent.",
    },
    {
      label: "Real-Time & Workers",
      detail: "Engine.IO v4 / Socket.IO v4 /events gateway paired with hibiken/asynq Redis workers (in-memory outbox fallback) and robfig/cron/v3 jobs.",
    },
    {
      label: "Enterprise Sync & Security",
      detail: "Encrypted IMAP/SMTP project inbox, Jira & Trello sync guarded by safehttp SSRF CIDR blocking, AES-256-GCM cookies, JWT rotation, and OIDC SSO.",
    },
  ],
  architecture: [
    "Turborepo monorepo sharing @orbito/types, @orbito/ui, and strict config packages across the Go API and Next.js 16 frontend",
    "Conversational AI Copilot with in-app DOM browser automation (DOMDetector, ActionExecutor, BrowserAgent) and MCP context state",
    "Multi-view project canvas: LexoRank Kanban drag-and-drop, List, Agile Sprints & Burndown, Gantt timelines, and rate-limited public share links",
    "Multi-tenant RBAC (Organization -> Workspace -> Project) with safehttp SSRF filtering, AES-256-GCM encryption, bcrypt cost 12, and OIDC SSO",
  ],
  highlights: [
    "Migrated core backend to 36 Go domain modules backed by 46 relational Prisma models (26 enums) and typed sqlc queries on PostgreSQL 16",
    "Built hybrid asynq Redis + in-memory outbox worker runtime with cron-scheduled IMAP email-to-task ingestion and workflow automations",
    "Engineered parity test harness, SSRF-safe outbound HTTP client (safehttp), and sub-30MB distroless Go API container builds",
  ],
  caseStudy: {
    problem:
      "Engineering and operations teams split sprint delivery across disconnected Kanban boards, Gantt timelines, project email inboxes, and manual UI steps—causing context switching, stale task state, and fragile external syncs.",
    audience: "Product engineering teams, tech leads, and operations managers running multi-workspace sprint delivery.",
    ownership:
      "Sole platform architect across the Turborepo monorepo—designed the 46-model Prisma schema, migrated the 36-module Go backend (@orbito/api-go + sqlc + asynq + Socket.IO v4), and built the Next.js 16 frontend and DOM BrowserAgent.",
    engagementContext: "Open-source full-stack architecture (public GitHub repository)",
    tradeoffs: [
      {
        decision: "Go API (@orbito/api-go) with chi + sqlc over keeping a Node/NestJS backend runtime",
        rationale:
          "Compiled a <30MB distroless binary with typed sqlc queries, pgxpool pooling, and native Socket.IO v4 + asynq workers for predictable concurrency and low memory overhead while verifying routes against a parity harness.",
      },
      {
        decision: "Hybrid hibiken/asynq Redis worker runtime paired with an in-memory outbox fallback",
        rationale:
          "Delivered durable background retries for bulk CSV imports, workflow automations, and IMAP email polling in Redis-backed deployments while keeping minimal local setups runnable.",
      },
      {
        decision: "In-app DOM BrowserAgent + safehttp CIDR filtering over external headless scraping",
        rationale:
          "Executed conversational AI UI steps inside the authenticated React session with abort/failure guards while blocking private RFC 1918 and metadata endpoints at the Go outbound HTTP layer.",
      },
    ],
    evidenceNote:
      "36 Go domain modules, 46-model Prisma schema (26 enums), sqlc queries, and parity test suite are inspectable in the Orbito repository; local Next.js 16 + Go API stack verified running live against seeded PostgreSQL.",
  },
};

