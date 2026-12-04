export type ProjectStatus =
  | "Production (Internal)"
  | "Live"
  | "Completed"
  | "Active Development";

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  status: ProjectStatus;
  featured: boolean;
  period: string;
  companyOrContext: string;
  previewImage?: string;
  thumbnailTheme:
  | "hiring"
  | "onboarding"
  | "satupintu"
  | "cv-screening"
  | "aqiqah-sabian"
  | "portfolio";
  shortDescription: string;
  fullDescription: string;
  problemStatement: string;
  solutionOverview: string;
  keyFeatures: string[];
  techStack: {
    frontend: string[];
    backend: string[];
    database: string[];
    tooling: string[];
  };
  tags: string[];
  liveDemoUrl: string | null;
  githubUrl: string | null;
  accentColor: string;
}

export const PROJECTS: Project[] = [
  {
    id: "kawan-apex-hiring",
    slug: "kawan-apex-open-hiring",
    title: "Kawan Apex – Open Hiring & Recruitment System",
    subtitle: "End-to-End Talent Acquisition & Applicant Tracking Platform",
    category: "Business System",
    status: "Live",
    featured: true,
    period: "2024",
    companyOrContext: "PT. Apex Mitra Prima (Maganghub)",
    previewImage: "/images/kawanapex-landing.png",
    thumbnailTheme: "hiring",
    shortDescription:
      "Live recruitment platform (kawanapex.site) built to digitize job postings, candidate registration, recruitment stages, and hiring manager evaluations for PT. Apex Mitra Prima.",
    fullDescription:
      "Kawan Apex Open Hiring (live at kawanapex.site) is the public career portal and applicant tracking system developed during the Maganghub Business System Development program at PT. Apex Mitra Prima. It connects job applicants directly with internal HR workflows, providing transparent pipeline stages and structured candidate evaluation.",
    problemStatement:
      "Recruitment workflows previously relied on scattered email attachments, manual spreadsheets, and ad-hoc chat updates, making applicant tracking slow and prone to missed follow-ups.",
    solutionOverview:
      "Built a full-stack recruitment platform with a responsive public career portal and an internal recruiter dashboard featuring multi-stage candidate progression, structured screening notes, and automated database persistence.",
    keyFeatures: [
      "Public Career Portal with structured role requirements and streamlined application intake",
      "Multi-stage Applicant Tracking Pipeline (Applied, Screening, Interview, Final Review, Hired)",
      "Recruiter & Hiring Manager assessment views with status history",
      "Automated validation for candidate profiles and uploaded CV documents",
      "Role-based access permissions for HR and departmental reviewers",
    ],
    techStack: {
      frontend: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      backend: ["Node.js", "Express.js", "REST API"],
      database: ["SQLite", "Knex.js"],
      tooling: ["Git", "Figma", "VS Code"],
    },
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "SQLite", "Knex.js"],
    liveDemoUrl: "https://kawanapex.site",
    githubUrl: null,
    accentColor: "#D89A5B",
  },
  {
    id: "kawan-apex-onboarding",
    slug: "kawan-apex-employee-onboarding",
    title: "Kawan Apex – Employee Onboarding System",
    subtitle: "Paperless New-Hire Transition & Compliance Verification Portal",
    category: "Business System",
    status: "Live",
    featured: true,
    period: "2024",
    companyOrContext: "PT. Apex Mitra Prima (Maganghub)",
    previewImage: "/images/kawanapex-onboarding.png",
    thumbnailTheme: "onboarding",
    shortDescription:
      "A guided 15-stage digital onboarding ecosystem on kawanapex.site automating new employee document collection, compliance checklists, and pre-day-one readiness.",
    fullDescription:
      "Designed as the seamless continuation of the Kawan Apex ecosystem (kawanapex.site), the Employee Onboarding System transforms how newly hired candidates transition into active employees by replacing paper checklists and manual verification with a transparent 15-stage self-service portal.",
    problemStatement:
      "New hires previously faced repetitive physical paperwork, slow manual ID/tax verification across departments, and unclear onboarding milestones prior to starting.",
    solutionOverview:
      "Engineered a step-by-step digital onboarding flow integrated into kawanapex.site with structured relational records, allowing HR teams to verify compliance documents, MCU/SBT status, and readiness in real time.",
    keyFeatures: [
      "Guided 15-stage recruitment-to-onboarding flow (Registration, Training, Offering, MCU, SBT)",
      "Digital upload and HR verification flow for identity, medical, and administrative documents",
      "Automated progress tracking from offer acceptance to Day-1 readiness",
      "Centralized employee initialization records linked directly from hiring data",
      "Clean, responsive UI designed to reduce candidate confusion",
    ],
    techStack: {
      frontend: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      backend: ["Node.js", "Express.js", "REST API"],
      database: ["SQLite", "Knex.js"],
      tooling: ["Git", "Figma", "Postman"],
    },
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "SQLite", "Knex.js"],
    liveDemoUrl: "https://kawanapex.site",
    githubUrl: null,
    accentColor: "#7CE0D3",
  },
  {
    id: "satupintu-kawan-apex",
    slug: "satupintu-kawan-apex",
    title: "SatuPintu Kawan Apex – Employee Management System",
    subtitle: "Unified Internal Employee Directory & Operational Monitoring Hub",
    category: "Enterprise Platform",
    status: "Production (Internal)",
    featured: true,
    period: "2024 - 2025",
    companyOrContext: "PT. Apex Mitra Prima (Maganghub)",
    thumbnailTheme: "satupintu",
    shortDescription:
      "A single-portal employee management system centralizing employee records, internal monitoring, and operational HR coordination.",
    fullDescription:
      "SatuPintu Kawan Apex serves as the unified internal workspace (one-door gateway) for managing active employee profiles, monitoring administrative status, and streamlining internal business processes within PT. Apex Mitra Prima.",
    problemStatement:
      "Employee records and departmental status tracking were distributed across disconnected files, creating friction during administrative audits and operational monitoring.",
    solutionOverview:
      "Developed a centralized employee management portal consolidating employee data, departmental mapping, and system monitoring dashboards under one consistent architecture.",
    keyFeatures: [
      "Centralized Employee Master Data directory with fast search and filtering",
      "Operational & administrative status monitoring dashboard",
      "Seamless data continuity from Kawan Apex Onboarding records",
      "Structured relational schema ensuring consistent employee history",
      "UI/UX optimization tailored for daily HR and management workflows",
    ],
    techStack: {
      frontend: ["React", "TypeScript", "Tailwind CSS"],
      backend: ["Node.js", "Express.js", "REST API"],
      database: ["SQLite", "PostgreSQL", "Knex.js"],
      tooling: ["Git", "Figma", "VS Code"],
    },
    tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "System Monitoring"],
    liveDemoUrl: null,
    githubUrl: null,
    accentColor: "#E8B059",
  },
  {
    id: "cv-screening-system",
    slug: "cv-screening-candidate-filtering",
    title: "CV Screening & Candidate Filtering System",
    subtitle: "Qualification Benchmarking & Automated Resume Filtering Tool",
    category: "System Analysis & Automation",
    status: "Completed",
    featured: true,
    period: "2024",
    companyOrContext: "Human Capital Process Optimization",
    thumbnailTheme: "cv-screening",
    shortDescription:
      "A digital filtering system designed to parse, evaluate, and shortlist candidate CVs based on role qualifications, education, and experience criteria.",
    fullDescription:
      "Built to accelerate early-stage candidate screening, this system extracts key qualification attributes from incoming resumes and evaluates applicants against structured job requirements, enabling recruiters to focus quickly on high-fit talent.",
    problemStatement:
      "Manual review of high-volume CV submissions led to screening fatigue, inconsistent evaluation rubrics, and bottlenecks when shortlisting qualified applicants.",
    solutionOverview:
      "Created a rule-based qualification parser and candidate filtering dashboard that categorizes resumes by skills, education background, and relevant experience criteria.",
    keyFeatures: [
      "Automated extraction and structuring of applicant qualification metadata",
      "Multi-criteria filtering by education level, experience years, and core skills",
      "Structured qualification matching checklist for faster HR shortlisting",
      "Clean side-by-side applicant comparison table",
    ],
    techStack: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS"],
      backend: ["Node.js", "Next.js API", "Document Parsing"],
      database: ["PostgreSQL", "Prisma"],
      tooling: ["Git", "VS Code", "Figma"],
    },
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "Filtering"],
    liveDemoUrl: null,
    githubUrl: null,
    accentColor: "#A78BFA",
  },
  {
    id: "digital-invitation-aqiqah-sabian",
    slug: "digital-invitation-aqiqah-sabian",
    title: "Digital Invitation – Aqiqah Sabian",
    subtitle: "Interactive Mobile-First Digital Event Invitation",
    category: "Web Experience",
    status: "Live",
    featured: true,
    period: "2024",
    companyOrContext: "Event Web Design & Development",
    previewImage: "/images/aqiqah-sabian-landing.png",
    thumbnailTheme: "aqiqah-sabian",
    shortDescription:
      "An interactive, mobile-optimized digital Aqiqah invitation (undangan-sabian-aqiqah.vercel.app) with animated cover, countdown timer, Google Maps guide, and personalized guest names.",
    fullDescription:
      "A bespoke digital event invitation crafted for Tasyakuran Aqiqah Sabian Khabumi Adhinawa. Engineered with cosmic parallax visuals, custom dark/light adaptive theming, live event countdown, instant map navigation, and WhatsApp sharing.",
    problemStatement:
      "Traditional printed invitations are static, costly to distribute across distant relatives, and cannot provide dynamic guest personalization or one-tap map & calendar actions.",
    solutionOverview:
      "Designed and built a fast, lightweight mobile-first digital invitation web app with floating sky & planet animations, personalized URL guest greetings, Google Maps/Calendar integration, and WhatsApp share actions.",
    keyFeatures: [
      "Personalized guest greeting name parsing directly via URL hash",
      "Animated cosmic space cover with interactive 'Buka Undangan' entrance reveal",
      "Live countdown timer, schedule card, Google Maps & Google Calendar integration",
      "One-tap WhatsApp invitation sharing and adaptive light/dark theme support",
    ],
    techStack: {
      frontend: ["HTML5", "CSS3 Animations", "JavaScript (Vanilla)", "Google Fonts"],
      backend: ["Static Web Hosting"],
      database: ["URL / Client-Side State"],
      tooling: ["Vercel", "Figma", "VS Code"],
    },
    tags: ["HTML5", "CSS3", "JavaScript", "Parallax UI", "Vercel"],
    liveDemoUrl: "https://undangan-sabian-aqiqah.vercel.app/",
    githubUrl: null,
    accentColor: "#6EE7B7",
  },
  {
    id: "personal-portfolio-website",
    slug: "personal-portfolio-website",
    title: "Personal Portfolio Website",
    subtitle: "Minimalist Developer Portfolio & Business System Showcase",
    category: "Web Development",
    status: "Live",
    featured: true,
    period: "2025",
    companyOrContext: "Personal Brand — Syahrul Ramadhana",
    thumbnailTheme: "portfolio",
    shortDescription:
      "A clean, fast dark-mode developer portfolio built with Next.js App Router and TypeScript to present business systems, live deployments, and structured case studies.",
    fullDescription:
      "Designed and engineered for technical and HR interviews to communicate both business system development experience and full-stack web execution. Combines minimalist typography, scannable case studies, live deployment previews, and responsive App Router performance.",
    problemStatement:
      "Conventional developer portfolios often feel cluttered and make it harder for reviewers and interviewers to quickly verify live production work and system architecture impact.",
    solutionOverview:
      "Engineered a clean, modular Next.js App Router portfolio featuring crisp dark surfaces, live product previews (such as kawanapex.site), data-driven case studies, and responsive mobile-first accessibility.",
    keyFeatures: [
      "Clean, scannable layout tailored for technical and HR interviews",
      "Direct live production showcase and preview integration (kawanapex.site)",
      "Data-driven project architecture with detailed Problem/Solution modal views",
      "Curated Creative Works visual gallery with category filtering and preview lightbox",
      "Self-hosted Next.js fonts and optimized static asset delivery",
    ],
    techStack: {
      frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide React"],
      backend: ["Next.js App Router"],
      database: ["Data-Driven Static Configuration"],
      tooling: ["Git", "GitHub", "Vercel", "VS Code"],
    },
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Minimalist UI", "Vercel"],
    liveDemoUrl: "https://syahrulramadhana-portfolio.vercel.app",
    githubUrl: "https://github.com/Syarool/portofolio",
    accentColor: "#F59E0B",
  },
];
