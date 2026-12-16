import type { ProjectData } from "../types";

export const attendancePlatformProject: ProjectData = {
  slug: "attendance-app",
  project_name: "Biometric & Attendance Management Platform",
  code_link: "",
  demo_link: "",
  role: "Full-Stack & Mobile Engineer",
  status: "NDA Protected • Proprietary Enterprise System",
  visibility: "nda",
  platforms: [
    "React Native Mobile App",
    "Next.js Admin Portal",
    "Node.js + PostgreSQL API",
  ],
  description:
    "Company-built workforce attendance and facial recognition check-in suite combining a React Native mobile verification client with a Next.js administrative portal, processing 1,000+ daily check-ins at 99.2% verification accuracy.",
  long_description:
    "Engineered a proprietary cross-platform workforce attendance and identity verification platform spanning a React Native mobile client and a responsive Next.js administrative operations portal backed by Node.js and PostgreSQL. Built streamlined shift roster management, daily facial verification check-ins, anomaly flagging for exceptions or late arrivals, and role-based audit visibility across distributed employee teams.",
  category: "Mobile & Full Stack",
  technologies: [
    "React Native",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Tailwind CSS",
  ],
  metrics: "1,000+ Daily Check-Ins • 99.2% Accuracy • Mobile + Admin Portal",
  pipeline: [
    {
      label: "01. React Native Mobile Check-In",
      detail: "Native mobile capture and facial verification workflow designed for rapid shift clock-in across field and office locations.",
    },
    {
      label: "02. Verification & Roster Validation",
      detail: "Backend Node.js validation pipeline checking identity confidence, shift windows, and duplicate-punch safeguards against PostgreSQL.",
    },
    {
      label: "03. Next.js Operations Portal",
      detail: "Role-based administrative dashboard for monitoring daily attendance feeds, shift schedules, exceptions, and roster exports.",
    },
  ],
  architecture: [
    "Decoupled client-server architecture: React Native mobile verification client + Next.js administrative web portal on shared Node.js APIs",
    "Shift & Roster Domain Model in PostgreSQL tracking daily check-ins, verification states, and department schedules",
    "Role-Based Access Control separating employee self-service check-ins from HR/manager attendance audit views",
    "Mobile-responsive admin tables built with Tailwind CSS for quick attendance triage and exception resolution",
  ],
  highlights: [
    "Processed 1,000+ daily biometric/facial check-ins with 99.2% verification accuracy in production use",
    "Unified mobile verification capture and web administrative reporting around consistent shift and roster rules",
    "Delivered responsive role-based HR dashboards and reliable daily attendance audit trails",
  ],
  caseStudy: {
    problem:
      "Manual roll calls and legacy hardware timeclocks introduced proxy punch issues, delayed payroll reconciliation, and gave operations teams zero real-time visibility into shift attendance.",
    audience: "Distributed workforce employees, shift supervisors, and HR operations administrators (organization anonymized under NDA).",
    ownership:
      "Engineered the React Native facial recognition check-in client alongside the Next.js administrative portal and API integration.",
    engagementContext: "Company-built proprietary platform (NDA Protected)",
    tradeoffs: [
      {
        decision: "Dedicated React Native mobile client paired with a Next.js web admin console",
        rationale:
          "Gave frontline staff fast native camera access for check-ins on personal/kiosk devices while equipping HR administrators with dense web roster tables and audit views.",
      },
      {
        decision: "Centralized shift-window validation at the API boundary",
        rationale:
          "Prevented client-clock spoofing and kept exception rules consistent regardless of network drops or mobile OS version differences.",
      },
    ],
    evidenceNote:
      "Daily check-in volume (1,000+) and 99.2% facial recognition verification accuracy reflect observed production metrics from engineering delivery at NetTantra Technologies.",
    confidentialityNote:
      "Strict NDA compliance: client identity, internal repositories, live URLs, and production UI screenshots cannot be disclosed publicly. Only anonymized system architecture and verified engineering benchmarks are included.",
  },
};

