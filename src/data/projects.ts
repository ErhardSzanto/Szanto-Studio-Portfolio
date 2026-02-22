import { Project } from "@/types/project";

/**
 * All projects shown across the site.
 * • Exactly 5 slots are rendered on the homepage & /projects page.
 * • If a project has a `liveUrl`, clicking the card title opens the live site.
 * • Otherwise, clicking navigates to /projects/[slug].
 */
export const projects: Project[] = [
  // ── 1. Portfolio Website ──────────────────────────────────────────
  {
    slug: "portfolio-site",
    title: "Portfolio Website",
    status: "live",
    summary:
      "The site you’re looking at — a responsive portfolio built with Next.js, TypeScript, and Tailwind CSS.",
    description:
      "A data-driven personal portfolio showcasing projects, study modules, and interests. " +
      "Built with the Next.js App Router, fully typed with TypeScript, and styled with Tailwind CSS. " +
      "All content is sourced from local data files for easy updates.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    // image: "/images/portfolio-screenshot.png", // TODO: Add a real screenshot
    // liveUrl: "https://your-domain.com", // TODO: Uncomment once deployed
    // repoUrl: "https://github.com/TODO-your-username/portfolio", // TODO: Add when public
    features: [
      "App Router with dynamic routes for projects and study modules",
      "Mobile-first responsive layout with Tailwind breakpoints",
      "All content driven by local TypeScript data files",
      "Accessible markup with ARIA labels and keyboard navigation",
    ],
    nextSteps: [
      "TODO: Add dark/light theme toggle",
      "TODO: Integrate a CMS for content management",
      "TODO: Add page transition animations",
    ],
    screenshots: [],
  },

  // ── 2. Security Incident Triage Dashboard ──────────────────────────
  {
    slug: "security-incident-triage-dashboard",
    title: "Security Incident Triage Dashboard",
    status: "in-progress",
    summary:
      "A full-stack dashboard for ingesting, correlating, and triaging security alerts from Microsoft 365 and other sources.",
    description:
      "A full-stack web application that ingests JSON/CSV alert files, normalises them into a unified schema, " +
      "correlates related alerts into incidents by entity overlap and time proximity, and assigns explainable " +
      "priority scores. Analysts can triage incidents through a status workflow (New → Investigating → Contained → Closed) " +
      "and export reports as Markdown.",
    tags: ["FastAPI", "React", "TypeScript", "SQLite", "Python"],
    // liveUrl: "https://TODO", // TODO: Uncomment once deployed
    repoUrl: "https://github.com/ErhardSzanto/Security-Incident-Triage-Dashboard-for-M365-Alerts",
    features: [
      "Drag-and-drop JSON/CSV alert ingestion with format normalisation",
      "Automatic correlation of related alerts into incidents",
      "Priority scoring (0–100) with full explainability",
      "Analyst workflow with status tracking and high-priority queue",
      "Dashboard with filters, incident details, and Markdown report export",
    ],
    nextSteps: [
      "Deploy live demo with demo credentials",
      "Add real-time alert streaming support",
      "Expand correlation engine with additional heuristics",
    ],
    screenshots: [],
  },

  // ── 3. Secure File Sharing Portal ──────────────────────────────────
  {
    slug: "secure-file-sharing-portal",
    title: "Secure File Sharing Portal",
    status: "in-progress",
    summary:
      "An internal file sharing application with DLP-inspired controls, PII scanning, sensitivity labels, and audit trails.",
    description:
      "A portfolio-ready file sharing portal that demonstrates data loss prevention concepts. " +
      "Users can upload documents (TXT, CSV, PDF) which are scanned for PII, assign sensitivity labels " +
      "(Public → Highly Confidential), and enforce policy outcomes (allow, warn, block) for sharing actions. " +
      "Includes complete audit trails, RBAC with JWT authentication, and compliance report exports.",
    tags: ["FastAPI", "Angular", "TypeScript", "SQLite", "JWT"],
    // liveUrl: "https://TODO", // TODO: Uncomment once deployed
    repoUrl: "https://github.com/ErhardSzanto/Secure-File-Sharing-Portal",
    features: [
      "PII scanning on upload with redacted output and category counts",
      "Sensitivity labelling (Public, Internal, Confidential, Highly Confidential)",
      "Policy engine enforcing allow/warn/block outcomes for sharing actions",
      "JWT authentication with role-based access control (Admin, User)",
      "Complete audit trail logging and date-range CSV compliance exports",
    ],
    nextSteps: [
      "Deploy live demo with seeded demo users",
      "Expand PDF scanning beyond filename-level detection",
      "Add real-time sharing notifications",
    ],
    screenshots: [],
  },

  // ── 4. Pokémon Search App ──────────────────────────────────────────
  {
    slug: "pokemon-search-app",
    title: "Pokémon Search App",
    status: "live",
    summary:
      "A lightweight web app for searching Pokémon by name or ID, displaying stats, types, and evolution chains.",
    description:
      "A simple single-page application built with vanilla HTML, CSS, and JavaScript. " +
      "Uses the PokéAPI to fetch Pokémon details including types, descriptions, and full evolution chains " +
      "with sprites. Includes a search history feature for quick re-lookups.",
    tags: ["HTML", "CSS", "JavaScript", "PokéAPI"],
    liveUrl: "https://erhardszanto.github.io/Pokemon-Search-App/",
    repoUrl: "https://github.com/ErhardSzanto/Pokemon-Search-App",
    features: [
      "Search by Pokémon name or Pokédex ID",
      "Displays type, description, and sprite artwork",
      "Full evolution chain display with sprites for each stage",
      "Search history with one-click re-lookup",
    ],
    nextSteps: [
      "Add type-based filtering and advanced search",
      "Improve responsive design for mobile",
      "Add favourite/bookmark functionality",
    ],
    screenshots: [],
  },

  // ── 5. M365 Governance Toolkit ─────────────────────────────────────
  {
    slug: "m365-governance-toolkit",
    title: "M365 Governance Toolkit",
    status: "live",
    summary:
      "A practical governance toolkit for Microsoft 365 covering intake, backlog prioritisation, standards, security baselines, and runbooks.",
    description:
      "A documentation-driven governance toolkit demonstrating functional management and product ownership practices " +
      "for a Microsoft 365 digital workplace. Covers the full governance lifecycle from charter and operating model " +
      "through to security/compliance baselines, runbooks, and a 12-month roadmap. " +
      "Built using evidence from a trial tenant.",
    tags: ["Microsoft 365", "Governance", "Security & Compliance", "Documentation"],
    repoUrl: "https://github.com/ErhardSzanto/m365-governance-toolkit",
    features: [
      "Governance charter with RACI, decision rights, and intake/prioritisation process",
      "Standards and guidelines for Teams, SharePoint, OneDrive, naming, and lifecycle",
      "Security and compliance baseline covering identity, sensitivity labels, and DLP",
      "Product backlog with a 12-month implementation roadmap",
      "Runbooks for incident response, change management, and service requests",
    ],
    nextSteps: [
      "Add more detailed evidence screenshots from trial tenant",
      "Expand DLP policy documentation",
      "Add automated compliance check scripts",
    ],
    screenshots: [],
  },
];
