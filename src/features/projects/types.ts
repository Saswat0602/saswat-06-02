export type ProjectVisibility = "public" | "private" | "nda";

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
  visibility?: ProjectVisibility;
  platforms?: string[];
  description: string;
  long_description?: string;
  image?: string;
  imageCaption?: string;
  category: string;
  technologies: string[];
  metrics?: string;
  pipeline?: ProjectPipelineStep[];
  architecture?: string[];
  highlights?: string[];
  caseStudy?: ProjectCaseStudy;
}
