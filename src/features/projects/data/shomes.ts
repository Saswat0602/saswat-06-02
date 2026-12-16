import type { ProjectData } from "../types";

export const shomesProject: ProjectData = {
  slug: "shomes",
  project_name: "Shomes — Spatial Real Estate Marketplace",
  code_link: "https://github.com/Saswat0602/Real-estate-management",
  demo_link: "https://shomes.in",
  role: "Fullstack Engineer",
  status: "Live Production • shomes.in",
  visibility: "public",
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
};

