import type { ProjectData } from "../types";

export const orynUiProject: ProjectData = {
  slug: "oryn-ui",
  project_name: "Oryn UI — Modern Component Library",
  code_link: "https://github.com/Saswat0602/oryn-ui",
  demo_link: "https://oryn-ui.vercel.app",
  npm_link: "https://www.npmjs.com/package/oryn-ui",
  role: "Library Author",
  status: "Published on npm • MIT",
  visibility: "public",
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
};

