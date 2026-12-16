import type { ProjectData } from "../types";

export const foodshareNetworkProject: ProjectData = {
  slug: "foodshare-network",
  project_name: "FoodShare Network — Web & Mobile Redistribution Platform",
  code_link: "https://github.com/Saswat0602/FoodShare-Network",
  demo_link: "",
  role: "Full-Stack & Mobile Engineer",
  status: "Web + Mobile App (iOS & Android)",
  visibility: "public",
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
};

