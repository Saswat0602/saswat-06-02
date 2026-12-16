import type { ProjectData } from "../types";

export const knowlyProject: ProjectData = {
  slug: "knowly",
  project_name: "Knowly — Enterprise AI Knowledge & Autonomous RAG Platform",
  code_link: "https://github.com/Saswat0602/Knowly",
  demo_link: "",
  role: "AI Systems Architect",
  status: "Turborepo Monorepo • NestJS + FastAPI + Next.js 15",
  visibility: "public",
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
};

