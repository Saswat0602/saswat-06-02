import type {
  ProjectVisibility,
  ProjectPipelineStep,
  ProjectTradeoff,
  ProjectCaseStudy,
  ProjectData,
} from "@/features/projects/types";
import { projectsData } from "@/features/projects/data";

export type {
  ProjectVisibility,
  ProjectPipelineStep,
  ProjectTradeoff,
  ProjectCaseStudy,
  ProjectData,
};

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
  Projects: projectsData,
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