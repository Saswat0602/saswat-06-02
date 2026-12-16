export interface ProjectPipelineStep {
  label: string;
  detail: string;
}

export interface ProjectTradeoff {
  decision: string;
  rationale: string;
}

export interface ProjectCaseStudy {
  problem: string;
  audience: string;
  ownership: string;
  engagementContext?: string;
  tradeoffs?: ProjectTradeoff[];
  evidenceNote?: string;
  confidentialityNote?: string;
}

export interface ProjectData {
  slug: string;
  project_name: string;
  code_link?: string;
  demo_link?: string;
  npm_link?: string;
  role?: string;
  status?: string;
  platforms?: string[];
  description: string;
  long_description?: string;
  image: string;
  imageCaption?: string;
  category: string;
  technologies: string[];
  metrics?: string;
  pipeline?: ProjectPipelineStep[];
  architecture?: string[];
  highlights?: string[];
  caseStudy?: ProjectCaseStudy;
}

export interface ExperienceData {
  title: string;
  company: string;
  duration: string;
  location: string;
  type: string;
  description: string;
  responsibilities?: string[];
  skills: string[];
  logo?: string;
}

export interface SocialLink {
  name?: string;
  href: string;
}

export interface QuickLink {
  label: string;
  href?: string;
}

export interface ContactInfo {
  location: string;
  email: string;
  phone: string;
  availability?: string;
}

export interface FooterData {
  title: string;
  description: string;
  socialLinks: SocialLink[];
  quickLinks: QuickLink[];
  contact: ContactInfo;
  copyright: string;
}

export interface EducationData {
  postgraduate: string;
  undergraduate: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  skills: {
    name: string;
    highlight?: string;
  }[];
}

export interface AboutData {
  current_position: string;
  years_of_experience: string;
  education: EducationData;
  skills: string[];
  skill_categories: SkillCategory[];
  description: string;
  description2: string;
  location: string;
  email: string;
  phone: string;
}

export interface UserData {
  name: string;
  location: string;
  title: string;
  role: string;
  experience_years: string;
  introduction: string;
  metrics: {
    actionSuccess: string;
    p95Latency: string;
    batchTurnaround: string;
    linesOfCode: string;
    yoe: string;
  };
  about: AboutData;
  Projects: ProjectData[];
  experience: ExperienceData[];
  contact: {
    message: string;
    availability: string;
  };
  footer: FooterData;
}

const userData: UserData = {
  name: "Saswat Ranjan Mohanty",
  location: "Bhubaneswar, Odisha, India",
  title: "Software Engineer • Full-Stack & Applied AI",
  role: "Software Engineer • Full-Stack & Applied AI",
  experience_years: "3+ Years",
  introduction:
    "Software Engineer with 3+ years of production experience engineering high-performance web systems, cross-platform mobile apps, and applied AI architectures including automated video generation pipelines, zero-dependency agentic copilot SDKs, and hybrid pgvector RAG.",
  metrics: {
    actionSuccess: "98%",
    p95Latency: "384ms",
    batchTurnaround: "-60%",
    linesOfCode: "190k",
    yoe: "3+",
  },
  about: {
    current_position: "Software Development Engineer (SDE 1) at NetTantra Technologies",
    years_of_experience: "3+ Years",
    education: {
      postgraduate: "Master of Computer Applications (MCA) — United School of Business Management, Bhubaneswar (2021 – 2023)",
      undergraduate: "Bachelor of Science (BSc) — Utkal University, Bhubaneswar",
    },
    skills: [
      "Next.js",
      "React",
      "React 19",
      "React Native",
      "TypeScript",
      "JavaScript",
      "Python",
      "FastAPI",
      "Node.js",
      "Express.js",
      "Claude Code",
      "Multi-Agent Co-work",
      "MCP Integration",
      "AWS Bedrock",
      "Agentic AI",
      "RAG Pipelines",
      "pgvector",
      "WebRTC",
      "FFmpeg",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Tailwind CSS",
      "Docker",
      "Git",
    ],
    skill_categories: [
      {
        id: "ai-rag",
        title: "Applied AI, Agentic Copilots & RAG",
        subtitle: "Enterprise LLMs, Tool-Calling & Vector Retrieval",
        description:
          "Production generative AI implementations leveraging Claude Code agentic workflows, multi-agent co-work systems, AWS Bedrock foundation inference, and hybrid semantic RAG with pgvector.",
        skills: [
          { name: "Claude Code & Agentic CLI", highlight: "Autonomous coding workflows, tool execution, terminal automation & deep codebase refactoring" },
          { name: "Co-work & Multi-Agent Collaboration", highlight: "Collaborative agent loops, asynchronous task dispatch, stateful checkpointers & tool calling" },
          { name: "AWS Bedrock & Anthropic Claude", highlight: "Claude 3.7 / 3.5 Sonnet foundation models, prompt engineering & tool-use" },
          { name: "Agentic Copilots & DOM SDKs", highlight: "Autonomous multi-step execution loops, browser DOM agents & sandboxed execution" },
          { name: "Hybrid RAG & pgvector", highlight: "Semantic + keyword retrieval with vector embeddings in PostgreSQL" },
          { name: "LangGraph Multi-Agent Workflows", highlight: "State graphs, cyclical agent routing & checkpoint recovery" },
        ],
      },
      {
        id: "fullstack-web",
        title: "Full Stack & Web Engineering",
        subtitle: "Type-Safe Architecture, Server Components & Microservices",
        description:
          "End-to-end full stack development crafting high-performance frontends with Next.js 15/16 and React 19 alongside resilient Node.js, Python FastAPI, and Express backend services.",
        skills: [
          { name: "Next.js & React 19", highlight: "App Router, Server Actions & streaming SSR" },
          { name: "TypeScript & JavaScript", highlight: "Strict type safety, discriminated unions & compile-time contract checks" },
          { name: "Python FastAPI", highlight: "High-throughput asynchronous AI & microservice endpoints" },
          { name: "Node.js & Express.js", highlight: "Event-driven architecture & resilient REST APIs" },
          { name: "Shadow DOM SDKs", highlight: "Zero-dependency client embeddable copilot widgets" },
          { name: "Tailwind CSS", highlight: "Design systems, dark modes & hardware-accelerated animations" },
        ],
      },
      {
        id: "mobile-realtime",
        title: "Mobile & Real-Time Comms",
        subtitle: "Cross-Platform Apps, WebRTC & WebSockets",
        description:
          "Engineering responsive cross-platform mobile apps with React Native alongside low-latency peer-to-peer WebRTC audio/video and bidirectional WebSocket channels.",
        skills: [
          { name: "React Native", highlight: "Performant iOS & Android cross-platform mobile apps" },
          { name: "WebRTC", highlight: "Peer-to-peer live media mesh, audio DSP & screen sharing" },
          { name: "Socket.io & WebSockets", highlight: "Real-time state sync, telemetry & live dispatch" },
          { name: "Mobile Navigation & Cache", highlight: "Offline persistence, gesture handling & Redux state" },
        ],
      },
      {
        id: "cloud-databases",
        title: "Databases, Cloud & Systems",
        subtitle: "Distributed Persistence, Vector Indices & DevOps",
        description:
          "Relational and vector database modeling, Redis semantic caching, Docker container orchestration, and automated CI/CD continuous deployment.",
        skills: [
          { name: "PostgreSQL & pgvector", highlight: "Relational schemas, vector indexing & migrations" },
          { name: "MongoDB & Mongoose", highlight: "Scalable document schemas & cluster aggregation" },
          { name: "Redis Caching", highlight: "Semantic cache-aside, distributed locks & rate limiting" },
          { name: "Docker & Containers", highlight: "Reproducible container builds & microservice runtimes" },
          { name: "AWS Cloud Services", highlight: "Bedrock, S3 object storage, ECS & CloudWatch" },
          { name: "CI/CD & Git", highlight: "GitHub Actions automated testing, linting & deployment" },
        ],
      },
    ],
    description:
      "I'm a Software Engineer (SDE 1) at NetTantra Technologies in Bhubaneswar, India, specializing in Full-Stack Web, Cross-Platform Mobile, and Applied AI Engineering. With a Master's in Computer Applications (MCA) from United School of Business Management, I build high-performance distributed platforms, real-time communication systems, and production-ready generative AI pipelines.",
    description2:
      "My work bridges scalable backend systems, responsive frontend interfaces, and cutting-edge AI architectures—including automated HeyGen/FFmpeg video generation pipelines, zero-dependency embeddable agentic copilots, live spatial marketplaces, and enterprise RAG engines.",
    location: "Bhubaneswar, Odisha, India",
    email: "saswatranjan0602@gmail.com",
    phone: "+91 91788 42947",
  },
  Projects: [
    {
      slug: "orbito",
      project_name: "Orbito — AI Project & Task Management Platform",
      code_link: "https://github.com/Saswat0602/Orbito",
      demo_link: "",
      role: "Platform Architect",
      status: "Turborepo Monorepo • Go API + Next.js 16",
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
    },
    {
      slug: "knowly",
      project_name: "Knowly — Enterprise AI Knowledge & Autonomous RAG Platform",
      code_link: "https://github.com/Saswat0602/Knowly",
      demo_link: "",
      role: "AI Systems Architect",
      status: "Turborepo Monorepo • NestJS + FastAPI + Next.js 15",
      platforms: ["Next.js 15 Studio (oryn-ui)", "NestJS 11 + BullMQ API", "Python FastAPI RAG Service"],
      description:
        "Multi-tenant enterprise AI Knowledge & RAG platform combining hybrid pgvector + ChromaDB retrieval, FlashRank cross-encoder reranking, LangGraph deep research agents, MCP server/client orchestration, and deterministic citation verification.",
      long_description:
        "Architected as a pnpm + Turborepo monorepo uniting four runtime apps (apps/web in Next.js 15 + React 19 styled with oryn-ui, apps/api in NestJS 11 with 15 domain modules, apps/worker running BullMQ ingestion queues, and apps/rag-service in Python FastAPI with RapidOCR, PyPDF, Trafilatura, ChromaDB, and FlashRank) alongside shared @knowly/ai-core and @knowly/database (15 Prisma models on PostgreSQL + pgvector) packages. Decouples asynchronous S3/MinIO document ingestion from low-latency RAG streaming, multi-provider LLM routing with CircuitBreaker fallback, LangGraph deep-research state machines with PostgreSQL checkpoints, human-in-the-loop agent approvals, encrypted workspace key vaults, and automated RAG benchmark evaluations.",
      image: "/projects/knowly.webp",
      imageCaption:
        "Live Knowly Studio RAG workspace captured locally showing verified inline citations, stage latencies, and groundedness telemetry.",
      category: "Agentic AI & RAG",
      technologies: [
        "Next.js 15",
        "NestJS 11",
        "Python FastAPI",
        "TypeScript",
        "PostgreSQL & pgvector",
        "ChromaDB",
        "LangGraph",
        "BullMQ & Redis",
        "FlashRank",
        "MCP SDK",
        "Turborepo",
        "oryn-ui",
      ],
      metrics: "Hybrid RRF + FlashRank • LangGraph Deep Research • MCP + Evals",
      pipeline: [
        {
          label: "01. Async Ingestion (BullMQ + S3)",
          detail: "Uploads stored in MinIO/S3 enqueue BullMQ worker jobs calling FastAPI for PDF/DOCX/OCR extraction, chunking, and pgvector + ChromaDB indexing.",
        },
        {
          label: "02. Hybrid RRF & Reranking",
          detail: "Combines semantic vector search and keyword retrieval via Reciprocal Rank Fusion, then refines top-K context with FlashRank cross-encoder reranking.",
        },
        {
          label: "03. Resilient LangGraph Agents",
          detail: "Orchestrates Standard, Agentic, and Deep Research graphs with PostgreSQL checkpointers, HITL approvals, CircuitBreaker LLM fallback, and MCP tools.",
        },
        {
          label: "04. Grounding Guard & Evals",
          detail: "Sanitizes retrieved text against prompt injection (<untrusted_tool_data>), strips phantom inline [n] citations, and tracks Context Recall & Groundedness.",
        },
      ],
      architecture: [
        "Decoupled 4-app Turborepo monorepo (Next.js 15 Studio, NestJS 11 API, BullMQ Worker, Python FastAPI RAG service) with shared @knowly/ai-core and @knowly/shared contracts",
        "Multi-provider LLM gateway (OpenAI, Anthropic, Gemini, Groq, OpenRouter) protected by CircuitBreaker resilience, Redis rate-limiting, and encrypted workspace key vault",
        "MCP Server & External MCP Client integration (@modelcontextprotocol/sdk) with scoped kn_live_ API keys, data connectors, and embeddable public widgets",
        "W3C traceparent propagation, Prometheus /metrics on both NestJS and FastAPI, audit logs, token/USD spend tracking, and persisted evaluation benchmark suites",
      ],
      highlights: [
        "Built deterministic inline citation verification and <untrusted_tool_data> prompt-injection isolation in @knowly/ai-core",
        "Engineered 3 execution modes (Standard Hybrid RAG, Agentic with HITL approvals, and cyclical LangGraph Deep Research) in one Studio UI",
        "Shipped automated RAG evaluation suites scoring Context Recall, Citation Accuracy, Groundedness, and p50/p95 stage latencies",
      ],
      caseStudy: {
        problem:
          "Enterprise knowledge assistants frequently suffer from stalled uploads during large PDF ingestion, unverified citations, single-provider outages, and opaque retrieval latency without measurable groundedness benchmarks.",
        audience: "Engineering teams, knowledge managers, and AI platform builders deploying multi-tenant RAG & MCP workflows.",
        ownership:
          "Sole architect across the pnpm Turborepo monorepo—designed the 15-model PostgreSQL + pgvector schema, NestJS API, BullMQ worker, Python FastAPI + FlashRank service, @knowly/ai-core LangGraph & citation verifier, and Next.js 15 Studio UI.",
        engagementContext: "Open-source multi-service AI platform (public GitHub repository)",
        tradeoffs: [
          {
            decision: "Decoupled BullMQ + Python FastAPI ingestion service over in-process Next.js/NestJS parsing",
            rationale:
              "Isolated CPU-heavy RapidOCR, PyPDF, Trafilatura extraction, and FlashRank cross-encoder scoring inside a dedicated FastAPI service while NestJS + BullMQ manage retries, S3/MinIO storage, and non-blocking streaming.",
          },
          {
            decision: "Dual pgvector + ChromaDB retrieval with deterministic citation verification",
            rationale:
              "Paired transactional PostgreSQL tenant isolation and document chunks with fast ChromaDB vector queries and a post-generation verifier that strips orphaned [n] citations before rendering.",
          },
          {
            decision: "Built-in RAG Evaluation Suite & stage-level latency telemetry alongside chat",
            rationale:
              "Measured Query Rewrite, Hybrid Retrieval, Cross-Encoder Rerank, and Groundedness per turn so prompt or chunking changes can be benchmarked against persisted test suites.",
          },
        ],
        evidenceNote:
          "All four apps, 15-model Prisma schema, FastAPI OCR/FlashRank service, @knowly/ai-core LangGraph & citation verifier tests, and Studio UI are inspectable in the Knowly GitHub repository (verified running locally with seeded knowledge base and evaluation runs).",
      },
    },
    {
      slug: "ai-learning-platform",
      project_name: "AI Learning Platform",
      code_link: "",
      demo_link: "",
      role: "Lead Fullstack & AI Engineer",
      status: "Proprietary Institutional Platform",
      description:
        "Institutional AI-powered learning and automated media synthesis platform featuring an automated HeyGen and FFmpeg video generation pipeline, AWS Bedrock curriculum intelligence, dynamic chapter sequencing, and real-time WebRTC interactive guidance.",
      long_description:
        "Architected and engineered an institutional AI learning and automated media synthesis platform. Spearheaded a hybrid AI media processing pipeline using AWS Bedrock (Anthropic Claude), the HeyGen API, and queue-driven FFmpeg worker nodes to generate photorealistic AI video lectures from structured curriculum scripts, cutting batch production turnaround by 60% across 100+ production batches. Integrated real-time WebRTC interactive communication rooms with a pgvector RAG curriculum index, enabling learners to participate in real-time interactive voice/video sessions with synchronized contextual transcripts, automated quiz generation, and verifiable knowledge assessments.",
      image: "/projects/ai-learning-platform.webp",
      category: "Applied AI & EdTech",
      technologies: [
        "AWS Bedrock",
        "Anthropic Claude",
        "HeyGen API",
        "FFmpeg",
        "Next.js 15",
        "React 19",
        "Python FastAPI",
        "WebRTC",
        "PostgreSQL",
        "pgvector",
        "Redis",
        "Tailwind CSS",
        "Docker",
      ],
      metrics: "60% Batch Turnaround Cut • 100+ Production Batches • Real-Time WebRTC Media",
      architecture: [
        "Distributed Media Worker Pipeline: Queue-driven FFmpeg and HeyGen API synthesis with chunked rendering",
        "Curriculum Intelligence Engine: AWS Bedrock Claude foundation models automating outline synthesis and assessment scripts",
        "Low-Latency WebRTC Mesh: Peer-to-peer interactive tutoring rooms with echo-cancelled audio and live canvas sync",
        "pgvector Semantic Index: PostgreSQL vector embeddings for instant chapter lookup and contextual retrieval",
      ],
      highlights: [
        "Drove a 60% batch turnaround reduction across 100+ production batches with distributed FFmpeg and HeyGen pipelines",
        "Spearheaded hybrid AI media processing combining AWS Bedrock foundation intelligence with dynamic video synthesis",
        "Engineered real-time interactive learning rooms with low-latency WebRTC audio/video and synchronized transcripts",
        "Architected scalable microservices with Python FastAPI, Next.js 15, PostgreSQL, and Redis caching",
      ],
      caseStudy: {
        problem:
          "Manual curriculum scripting, multi-chapter lecture video rendering, and separate quiz authoring created multi-day bottlenecks for institutional educators.",
        audience: "Institutional instructors, curriculum production teams, and enrolled learners.",
        ownership:
          "Lead Full-Stack & AI Engineer at NetTantra Technologies—architected the AWS Bedrock curriculum pipeline, HeyGen + FFmpeg distributed media workers, pgvector semantic index, and WebRTC interactive rooms.",
        engagementContext: "Proprietary institutional platform (NetTantra Technologies)",
        tradeoffs: [
          {
            decision: "Queue-driven chunked FFmpeg + HeyGen rendering instead of synchronous single-pass synthesis",
            rationale:
              "Prevented request timeouts on long lectures, isolated chapter failures for retries, and enabled parallel rendering across production batches.",
          },
          {
            decision: "PostgreSQL + pgvector hybrid index over a standalone vector database",
            rationale:
              "Kept relational course permissions, chapter metadata, and vector embeddings in one transactional store without syncing two databases.",
          },
        ],
        evidenceNote:
          "Reported 60% batch turnaround cut across 100+ production batches reflects internal NetTantra delivery comparisons against the earlier manual video production workflow.",
        confidentialityNote:
          "Confidential client/institutional build: source repositories, live URLs, and proprietary media datasets cannot be shared publicly under NDA; architectural diagrams and screenshots are sanitized.",
      },
    },
    {
      slug: "reviewsage-ai",
      project_name: "ReviewSage AI — Autonomous Deep Research Agent",
      code_link: "",
      demo_link: "",
      role: "AI Systems Architect",
      status: "Multi-Agent System • Private Repository",
      description:
        "State-driven multi-agent research platform built on LangGraph.js, Google Gemini, and local Ollama. Features autonomous search planning, SSRF-safe hybrid web/RAG retrieval, deterministic citation verification, and durable PostgreSQL checkpoints.",
      long_description:
        "Built with Hexagonal / Clean Architecture to eliminate single-prompt LLM hallucinations. Coordinates a 5-stage LangGraph.js state machine across Planner, Hybrid Searcher, Reviewer, Deterministic Citation Gate, and Reporter nodes. Every execution step is checkpointed into PostgreSQL (@langchain/langgraph-checkpoint-postgres), cached in Redis with live SSE event streams, and routed through a Circuit Breaker + Provider Fallback gateway supporting Gemini 3.5 Flash Lite, Ollama Qwen3:8b, Claude 3.5, and GPT-4o.",
      image: "/projects/reviewsage-ai.webp",
      category: "Agentic AI",
      technologies: [
        "LangGraph.js",
        "Next.js",
        "TypeScript",
        "Google Gemini",
        "Ollama (Qwen3:8b)",
        "PostgreSQL",
        "Prisma",
        "Redis",
        "SSE",
        "Tailwind CSS",
      ],
      metrics: "5-Node LangGraph • 33/33 Unit Tests (<700ms) • Deterministic Citation Gate",
      pipeline: [
        {
          label: "01. Planner Node",
          detail: "Formulates deep search hypotheses, focus areas, and targeted query plans.",
        },
        {
          label: "02. Hybrid Searcher Node",
          detail: "Queries live web sources (with SSRF IP shield) alongside private RAG documents using overlapping chunking.",
        },
        {
          label: "03. Reviewer Node",
          detail: "Evaluates evidence sufficiency, detects knowledge gaps, and conditionally loops follow-up searches.",
        },
        {
          label: "04. Deterministic Citation Gate",
          detail: "Non-LLM ground-truth validator verifying claim URLs and excerpt containment; purges phantom links.",
        },
        {
          label: "05. Reporter Node",
          detail: "Synthesizes a structured executive report with verifiable citation badges and token/cost telemetry.",
        },
      ],
      architecture: [
        "Resilient LLM Provider Router: Chain of Responsibility fallback + CircuitBreaker (CLOSED → OPEN → HALF_OPEN)",
        "SSRF Defense Shield: Strict subnet filter blocking loopback, cloud metadata (169.254.169.254), and RFC 1918 ranges",
        "Private RAG Studio: Sliding-window overlapping character chunking with term-frequency and title-bonus scoring",
        "Durable State & SSE Telemetry: PostgreSQL checkpoints, Redis query caching, and live token/cost (USD) accounting",
      ],
      highlights: [
        "33 unit tests passing across 11 suites in <700ms covering circuit breakers, SSRF, RAG, and citation gates",
        "17 REST & SSE endpoints (/api/v1/research/stream, /jobs, /knowledge, /telemetry, /prompts, /sessions)",
        "Zero-hallucination citation gate validating every URL and excerpt deterministically before report synthesis",
      ],
    },
    {
      slug: "shomes",
      project_name: "Shomes — Spatial Real Estate Marketplace",
      code_link: "https://github.com/Saswat0602/Real-estate-management",
      demo_link: "https://shomes.in",
      role: "Fullstack Engineer",
      status: "Live Production • shomes.in",
      description:
        "Live production real estate marketplace featuring high-performance spatial geolocation search, real-time boundary polygon filtering, responsive property tours, and sub-second inquiry dispatch.",
      long_description:
        "Constructed a property listing marketplace with Next.js (App Router), leveraging SSR/ISR to achieve a 45% reduction in page load times. Designed an interactive spatial search engine integrating Geolocation APIs and map overlays, delivering distance-based property queries in sub-second latency. Engineered modular React hooks and optimized media with Next.js Image, propelling Lighthouse performance and SEO scores to 95+.",
      image: "/projects/shomes.webp",
      category: "Full Stack & Geospatial",
      technologies: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "Zustand",
        "Geolocation API",
        "PostgreSQL",
        "Node.js",
        "Redis",
      ],
      metrics: "Live at shomes.in • 45% Load Time Cut • Sub-Second Spatial Queries • 95+ Lighthouse",
      architecture: [
        "Next.js App Router with SSR/ISR: Instant static rendering with on-demand revalidation for real-time listings",
        "Interactive Spatial Search: Geolocation APIs and spatial bounds delivering distance-based property queries",
        "Optimized Media Pipeline: Responsive Next.js Image optimization with blur placeholders and priority prefetching",
        "State Synchronization: Lightweight Zustand store managing interactive filter drawer and map state",
      ],
      highlights: [
        "Deployed in live production at shomes.in serving thousands of property listings",
        "Achieved 45% reduction in page load times and 95+ Lighthouse performance and SEO scores",
        "Engineered distance-based spatial property queries with sub-second query latency",
      ],
      caseStudy: {
        problem:
          "Local property seekers struggled with slow client-rendered listing pages and text-only search filters that made neighborhood-level discovery frustrating.",
        audience: "Homebuyers, renters, and local property agents browsing active listings.",
        ownership:
          "Freelance Full-Stack Engineer—built the Next.js App Router storefront, SSR/ISR listing routes, geolocation boundary queries, Zustand filter state, and Next.js Image pipeline.",
        engagementContext: "Live freelance production platform (shomes.in)",
        tradeoffs: [
          {
            decision: "Next.js App Router SSR/ISR with on-demand revalidation over a client-only SPA",
            rationale:
              "Served pre-rendered listing pages directly from edge/server caches while keeping inventory fresh, boosting SEO crawlability and initial load times.",
          },
          {
            decision: "Lightweight Zustand store synchronizing map bounds and filter drawers",
            rationale:
              "Avoided heavy boilerplate while ensuring boundary polygon searches and mobile filter drawers stayed reactive and consistent.",
          },
        ],
        evidenceNote:
          "Live production experience is verifiable at shomes.in alongside source code on GitHub; the 45% load-time reduction and 95+ Lighthouse scores were measured following the SSR/ISR and media optimization release.",
      },
    },
    {
      slug: "oryn-ui",
      project_name: "Oryn UI — Modern Component Library",
      code_link: "https://github.com/Saswat0602/oryn-ui",
      demo_link: "https://oryn-ui.vercel.app",
      npm_link: "https://www.npmjs.com/package/oryn-ui",
      role: "Library Author",
      status: "Published on npm • MIT",
      description:
        "Open-source React 19 + TypeScript + Tailwind CSS component library with 76 standalone components, zero external UI runtime dependencies, 3 tree-shakeable import tiers, and a shadcn-style CLI.",
      long_description:
        "Published on npm as oryn-ui with full Tailwind CSS v3 and v4 support and two built-in palettes (monochrome and normal). Ships 76 components across 8 categories (Core, Forms, Layout, Overlay, Navigation, Data, Feedback, Media) with zero external UI runtime dependencies. Supports both npm package consumption (full, categorized subpaths like oryn-ui/forms, or individual tree-shakeable imports like oryn-ui/button) and local source copying via npx oryn-ui add.",
      image: "/projects/oryn-ui.webp",
      category: "Frontend & Design Systems",
      technologies: [
        "React 19",
        "TypeScript",
        "Tailwind CSS v3/v4",
        "Vitest",
        "npm",
        "CLI",
      ],
      metrics: "76 Components • 3 Import Tiers • Zero UI Runtime Deps",
      pipeline: [
        {
          label: "Tier 1: Full Package",
          detail: "Import everything cleanly from 'oryn-ui' for rapid prototyping and standard apps.",
        },
        {
          label: "Tier 2: Categorized Subpaths",
          detail: "Load only feature bundles like 'oryn-ui/forms', 'oryn-ui/layout', 'oryn-ui/data', or 'oryn-ui/overlay'.",
        },
        {
          label: "Tier 3: Individual & CLI",
          detail: "Tree-shake via 'oryn-ui/button' or copy raw .tsx files locally with 'npx oryn-ui add <component>'.",
        },
      ],
      architecture: [
        "76 components organized across Core, Forms, Layout, Overlay, Navigation, Data, Feedback, and Media",
        "Zero external UI runtime dependencies — built on native React primitives and accessible keyboard navigation",
        "Dual distribution: compiled ESM/CJS npm package + shadcn-style CLI (npx oryn-ui init --style monochrome)",
        "Full Tailwind CSS v4 (@source) and v3 content-path compatibility with monochrome & normal design palettes",
      ],
      highlights: [
        "Published on npm (oryn-ui) with live documentation site at oryn-ui.vercel.app",
        "Includes CLI tooling (init, add, list) that auto-resolves internal primitives and hooks",
        "Backed by strict layer conventions, contributing guidelines, and Vitest test coverage",
      ],
      caseStudy: {
        problem:
          "React teams supporting both Tailwind CSS v3 and v4 often had to choose between opaque third-party runtime packages or copying unstyled primitives with inconsistent keyboard accessibility.",
        audience: "React 19 and TypeScript engineers building custom product design systems.",
        ownership:
          "Sole library author—designed all 76 standalone components across 8 categories, built tree-shakeable ESM/CJS exports, dual palettes, and the CLI generator.",
        engagementContext: "Open-source npm library & live docs site",
        tradeoffs: [
          {
            decision: "Zero external UI runtime dependencies with 3 import tiers + CLI source copy",
            rationale:
              "Gave adopters a clean migration path—install subpath bundles via npm or own raw .tsx source directly via npx oryn-ui add without dependency lock-in.",
          },
          {
            decision: "Dual Tailwind CSS v3 content-path and v4 @source token compatibility",
            rationale:
              "Supported legacy Tailwind v3 apps and greenfield v4 builds with consistent monochrome and normal themes.",
          },
        ],
        evidenceNote:
          "Publicly verifiable via the live documentation site (oryn-ui.vercel.app), npm package (oryn-ui), GitHub repository, and Vitest test suite.",
      },
    },
    {
      slug: "foodshare-network",
      project_name: "FoodShare Network — Web & Mobile Redistribution Platform",
      code_link: "https://github.com/Saswat0602/FoodShare-Network",
      demo_link: "",
      role: "Full-Stack & Mobile Engineer",
      status: "Web + Mobile App (iOS & Android)",
      platforms: [
        "Next.js 16 Web App",
        "React Native 0.80 Mobile App (iOS & Android)",
        "NestJS 11 + Prisma API",
      ],
      description:
        "Multi-platform food sharing and surplus redistribution platform spanning a Next.js 16 web portal, a React Native 0.80 mobile app (iOS & Android), and an 18-module NestJS + Prisma API with smart matching, pickup scheduling, gamification, and sustainability analytics.",
      long_description:
        "Architected as an npm workspace monorepo uniting web and mobile clients around one 39-model PostgreSQL + Prisma 6 schema (15 enums). The NestJS 11 backend (server/) runs 18 domain modules covering auth (JWT + Google OAuth), donations, claims, volunteer pickups, smart matching, sustainability impact, gamification, document verification, and admin moderation with Redis, Bull queues, AWS S3 + Sharp media optimization, Firebase Admin push notifications, and Swagger docs. The Next.js 16.1 web app (food_share_web/) pairs Redux Toolkit, Radix UI, and Recharts with a 10-page Admin Panel, while the React Native 0.80 mobile app (food_share/) delivers native iOS & Android workflows with React Navigation, Redux Persist, React Native Maps geolocation, biometric Keychain auth, FlashList, and 4-tab Smart Matching.",
      image: "/projects/foodshare-network.webp",
      imageCaption:
        "Authenticated Claims Management view captured from the Next.js Web app; this monorepo also ships a full React Native 0.80 Mobile App (iOS & Android).",
      category: "Mobile & Full Stack",
      technologies: [
        "Next.js 16",
        "React Native 0.80",
        "NestJS 11",
        "TypeScript",
        "PostgreSQL",
        "Prisma 6",
        "Redis & Bull",
        "Redux Toolkit",
        "Tailwind CSS v4",
        "React Native Maps",
        "Firebase",
        "AWS S3",
      ],
      metrics: "Web + Mobile App (iOS & Android) • 18 NestJS Modules • 39 Prisma Models",
      pipeline: [
        {
          label: "server/ (NestJS 11 + Prisma 6)",
          detail: "18 domain modules (auth, donations, claims, pickups, matching, sustainability, gamification, verification, admin) on 39 PostgreSQL models, Redis, and Bull.",
        },
        {
          label: "food_share_web/ (Next.js 16.1)",
          detail: "Multi-role web portal (Donors, Food Banks, Volunteers, Admins) with Redux Toolkit, Radix UI, Recharts impact charts, and 10 admin routes.",
        },
        {
          label: "food_share/ (React Native 0.80)",
          detail: "Cross-platform iOS & Android mobile app with React Navigation, Redux Persist, React Native Maps, biometric Keychain auth, FlashList, and Firebase push.",
        },
        {
          label: "Smart Matching & Sustainability",
          detail: "Relevance scoring across dietary allergens, food categories, and urgency paired with CO2/waste-prevented metrics, streaks, badges, and leaderboards.",
        },
      ],
      architecture: [
        "Three-app npm monorepo (server/, food_share_web/, food_share/) sharing a 39-model PostgreSQL schema and REST contracts",
        "Smart Matching Engine scoring active donations against recipient dietary restrictions, preferred categories, and expiration urgency",
        "React Native 0.80 mobile companion app with offline Redux Persist cache, biometric Keychain unlock, React Native Maps pickup views, and FCM alerts",
        "Hardened NestJS API with Helmet CSP, multi-tier Throttler rate limits, SanitizationMiddleware, JWT refresh rotation, Google OAuth, and AWS S3 + Sharp",
      ],
      highlights: [
        "Built both a Next.js 16 web portal and a React Native (iOS & Android) mobile app powered by one 18-module NestJS + Prisma backend",
        "Engineered full donation -> claim -> volunteer pickup -> verification workflows alongside a 10-page Admin moderation & system health suite",
        "Implemented sustainability tracking (CO2 saved, money saved, food waste prevented) and gamification (levels, streaks, badges, leaderboards)",
      ],
      caseStudy: {
        problem:
          "Surplus food from individual donors and commercial kitchens often expires before local food banks and volunteer couriers can match dietary constraints, verify pickups, and coordinate logistics across desktop and mobile.",
        audience: "Food donors, charities/food banks, volunteer couriers, and platform moderators on both web and mobile.",
        ownership:
          "Full-stack & mobile engineer across the monorepo—built the 18-module NestJS + Prisma backend, the Next.js 16 web & Admin Dashboard, and the React Native 0.80 iOS/Android mobile client.",
        engagementContext: "Open-source Web + Mobile monorepo (public GitHub repository)",
        tradeoffs: [
          {
            decision: "Shared NestJS + PostgreSQL API serving both Next.js Web and React Native Mobile",
            rationale:
              "Kept authentication (JWT refresh rotation + Google OAuth), claim state transitions, smart matching scores, and sustainability calculations consistent across web and mobile without duplicating business rules.",
          },
          {
            decision: "Dedicated React Native 0.80 mobile app alongside Next.js Web rather than a web-only PWA",
            rationale:
              "Enabled native biometric Keychain authentication, React Native Maps geolocation, FlashList feed performance, and Firebase push notifications for couriers and donors on the move.",
          },
          {
            decision: "Dedicated ImpactStat, Streak, and DonationAnalytics models alongside transactional Claims",
            rationale:
              "Served gamification leaderboards, carbon/waste impact metrics, and admin time-series dashboards without expensive runtime aggregation across raw logs.",
          },
        ],
        evidenceNote:
          "All 18 NestJS modules, 39-model Prisma schema (15 enums), Next.js web routes, and React Native mobile screens are inspectable in the FoodShare-Network repository (NestJS API + Next.js web verified running locally against seeded PostgreSQL).",
      },
    },
    {
      slug: "attendance-app",
      project_name: "Attendance Management App",
      code_link: "https://github.com/Saswat0602/attendance-app",
      demo_link: "",
      role: "Fullstack Developer",
      status: "Open Source • Next.js App",
      description:
        "Full-stack attendance tracking and staff management application featuring a Next.js administrative dashboard, daily check-in workflows, and clean responsive employee rosters.",
      long_description:
        "Engineered an attendance management web application built with Next.js, React, Node.js, and Tailwind CSS. Provides a streamlined administrative command center for tracking staff check-ins, monitoring shift attendance, and reviewing employee records with responsive data tables and secure session management.",
      image: "/projects/attendance-app.webp",
      category: "Full Stack & Web",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Tailwind CSS",
        "PostgreSQL",
      ],
      architecture: [
        "Administrative Dashboard: Next.js App Router for centralized staff and attendance review",
        "Attendance Workflows: Streamlined daily check-in logging and shift state tracking",
        "Responsive Interface: Clean mobile-first layouts styled with Tailwind CSS",
        "Role-Based Security: Secure session management and administrative access controls",
      ],
      highlights: [
        "Built responsive administrative portal with clear employee attendance overviews",
        "Engineered clean daily check-in and shift roster management workflows",
        "Implemented secure session handling and role-based permissions",
      ],
    },
    {
      slug: "spotify-music-app",
      project_name: "Spotify-Music-App",
      code_link: "https://github.com/Saswat0602/spotify-clone",
      demo_link: "",
      role: "Fullstack Developer",
      status: "Open Source • GitHub",
      description:
        "High-fidelity music streaming application with responsive dark UI, dynamic queue management, and Supabase integration.",
      long_description:
        "A production-grade music streaming web application built with Next.js, Redux, and Tailwind CSS. Implemented seamless track transitions, dynamic playlist queues, persistent song caching, and Supabase authentication and database storage.",
      image: "/projects/spotify-music-app.webp",
      category: "Full Stack",
      technologies: [
        "Next.js",
        "Redux",
        "Tailwind CSS",
        "Supabase",
        "TypeScript",
      ],
      metrics: "Open Source • Supabase Authentication • Responsive UI",
      architecture: [
        "Audio Playback Engine: Seamless track transitions and volume management",
        "Progressive Media Streaming: Progressive chunk buffering for instant track start",
        "Centralized Redux Store: Deterministic playback queue and state synchronization",
      ],
      highlights: [
        "Responsive mobile and desktop layouts engineered with Tailwind CSS",
        "Implemented user authentication and liked songs persistence in Supabase",
        "Smooth interactive playback bar with live progress seeking",
      ],
    },
    {
      slug: "zoom-clone-app",
      project_name: "Zoom-Clone-App",
      code_link: "https://github.com/Saswat0602/zoom-clone",
      demo_link: "",
      role: "Fullstack & WebRTC Developer",
      status: "Open Source • GitHub",
      description:
        "Real-time video conferencing platform with WebRTC peer-to-peer audio/video mesh, Socket.io signaling, instant in-meeting messaging, and screen sharing.",
      long_description:
        "Full-stack real-time video conferencing application developed with WebRTC, Socket.io, Node.js, and React. Handles peer-to-peer audio/video connections, multi-participant room routing, instant in-meeting messaging, and screen capture streaming.",
      image: "/projects/zoom-clone-app.webp",
      category: "Full Stack & WebRTC",
      technologies: [
        "WebRTC",
        "Socket.io",
        "Node.js",
        "React",
        "Express.js",
        "Tailwind CSS",
      ],
      metrics: "Open Source • WebRTC Audio & Video • Socket.io",
      architecture: [
        "WebRTC PeerConnection: Direct audio/video tracks between meeting peers",
        "Socket.io Signaling: Low-latency exchange of SDP offers, answers, and ICE candidates",
        "Screen Sharing Stream: Dynamic display media capture and track replacement",
      ],
      highlights: [
        "Real-time multi-peer WebRTC video rooms with Socket.io signaling",
        "Built-in chat sidebar with live broadcast messaging across participants",
        "Responsive grid layout dynamically resizing based on participant count",
      ],
    },
  ],
  experience: [
    {
      title: "Software Development Engineer (SDE 1)",
      company: "NetTantra Technologies",
      duration: "April 2024 – Present",
      location: "Bhubaneswar, India · On-site",
      type: "Full-time",
      description:
        "Architecting Agentic AI execution engines, enterprise RAG workflows, automated media pipelines, and scalable full-stack applications with React, Next.js, and NestJS.",
      responsibilities: [
        "Agentic Execution Engine: Architected the execution engine for an Agentic AI platform leveraging RAG, building a WebSocket macro executor that achieved a 98% action success rate and cut task latency by 35%.",
        "Zero-Dependency Copilot SDK: Engineered a zero-dependency JavaScript SDK translating natural-language intent into secure DOM actions, resulting in a 45% reduction in background-tab execution latency.",
        "Hybrid AI Media Pipeline: Spearheaded a hybrid AI media processing pipeline using AWS Bedrock, HeyGen, and FFmpeg, driving a 60% turnaround reduction across 100+ production batches.",
        "Cross-Platform Spatial Client: Delivered a cross-platform construction management app with React.js, React Native, and Three.js, achieving a 40% reduction in API response and data synchronization times.",
        "Automated Quality Gates: Instituted automated QA suites using Jest and React Testing Library, boosting code coverage from 60% to 85%+ and cutting production defects by 30%.",
      ],
      skills: [
        "React.js",
        "Next.js",
        "NestJS",
        "React Native",
        "TypeScript",
        "AWS Bedrock",
        "RAG",
        "WebSockets",
        "Jest",
        "FFmpeg",
        "Docker",
      ],
    },
    {
      title: "Junior Software Developer",
      company: "NetTantra Technologies",
      duration: "August 2023 – March 2024",
      location: "Bhubaneswar, India · On-site",
      type: "Full-time",
      description:
        "Engineered facial recognition mobile systems, standardized frontend component design tokens, and delivered low-latency bidirectional real-time communications.",
      responsibilities: [
        "Facial Recognition Portal: Engineered a React Native facial recognition attendance application with a Next.js admin portal, processing 1,000+ daily check-ins with 99.2% verification accuracy.",
        "Component Design System: Designed reusable UI component systems using React.js and Tailwind CSS, standardizing design tokens and reducing frontend feature turnaround by 30%.",
        "Real-Time Sync Channels: Implemented bidirectional real-time communication via WebSockets and Socket.io, maintaining sub-100ms sync latency across 500+ concurrent connections.",
      ],
      skills: [
        "React.js",
        "Next.js",
        "React Native",
        "Redux Toolkit",
        "TypeScript",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Socket.io",
        "Tailwind CSS",
      ],
    },
  ],
  contact: {
    availability: "Available for Full-Time Roles & Freelance / Contract Projects (Worldwide Remote).",
    message:
      "Available for full-time engineering roles and select freelance or contract builds. Reach out via email or WhatsApp—I typically reply within 24 hours.",
  },
  footer: {
    title: "Saswat Ranjan Mohanty",
    description:
      "Software Engineer with 3+ years of experience specializing in Full-Stack Web, Cross-Platform Mobile, and Applied AI Engineering (AWS Bedrock, RAG, & Agentic Copilots). Based in Bhubaneswar, Odisha, India.",
    socialLinks: [
      { name: "GitHub", href: "https://github.com/Saswat0602" },
      { name: "LinkedIn", href: "https://www.linkedin.com/in/saswat0602" },
      { name: "Email", href: "mailto:saswatranjan0602@gmail.com" },
    ],
    quickLinks: [
      { label: "About", href: "/#about" },
      { label: "Projects", href: "/projects" },
      { label: "Skills", href: "/#skills" },
      { label: "Experience", href: "/#experience" },
      { label: "Contact", href: "/#contact" },
    ],
    contact: {
      location: "Bhubaneswar, Odisha, India",
      email: "saswatranjan0602@gmail.com",
      phone: "+91 91788 42947",
      availability: "Available for Full-Time & Freelance Projects",
    },
    copyright: "© 2026 Saswat Ranjan Mohanty. All rights reserved.",
  },
};

export default userData;