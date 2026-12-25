export type ProjectCategory =
  | "All"
  | "Enterprise"
  | "Full-Stack"
  | "Backend"
  | "Mobile"
  | "AI & Cloud";

export interface Project {
  id: string;
  title: string;
  eyebrow: string;
  tagline: string;
  period: string;
  status?: "Completed" | "In Progress";
  roles: string[];
  categories: Exclude<ProjectCategory, "All">[];
  featured?: boolean;
  image: string;
  imageBg?: string;
  isMobileMockup?: boolean;
  repoUrl?: string;
  liveUrl?: string;
  overview: string;
  development: string;
  documentation?: string;
  contributions: string[];
  techStack: string[];
  accentColor: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  period: string;
  location: string;
  logo?: string;
  logoSquare?: boolean;
  summary: string;
  highlights: string[];
  techStack?: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  gpa: string;
  achievements?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  badge: string;
  credentialId?: string;
  image: string;
  pdfUrl: string;
}

export interface OrganizationItem {
  role: string;
  organization: string;
  period: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  accent: string;
  skills: string[];
}

export const PROFILE = {
  name: "Shendy Tria Amelyana",
  shortName: "Shendy",
  role: "Software Engineer",
  badge: "SOFTWARE ENGINEER • PORTOFOLIO",
  headline: "Building reliable web systems, APIs & clean digital products.",
  location: "Surabaya, East Java, Indonesia",
  university: "Universitas Airlangga",
  degree: "D4 Informatics Engineering",
  gpa: "3.62 / 4.00",
  email: "shendytriaaa@gmail.com",
  phone: "+62 822-1328-0162",
  whatsappUrl: "https://wa.me/6282213280162",
  linkedin: "https://linkedin.com/in/shendytriaa",
  linkedinDisplay: "linkedin.com/in/shendytriaa",
  github: "https://github.com/shendytria",
  githubDisplay: "github.com/shendytria",
  cvUrl: "/CV_Shendy_Tria_Amelyana_Software_Engineer.pdf",
  avatarImage: "/images/avatar.png",
  portraitImage: "/images/portrait.jpg",
  summaryParagraphs: [
    "I am an Informatics Engineering student at Universitas Airlangga with hands-on experience in web application development, RESTful APIs, database management, and system documentation.",
    "I build backend services, implement frontend features, and integrate APIs using Go (Golang), PHP, JavaScript, ReactJS/Next.js, Laravel, and SQL. My work also covers application testing, security validation, and system reliability.",
    "I enjoy translating real business requirements into clear technical specifications and scalable web-based solutions that automate workflows and support business processes.",
  ],
  heroStack: ["Go (Golang)", "ReactJS / Next.js", "Laravel", "Flutter", "PostgreSQL"],
  floatingAboutSkills: [
    { name: "Go", variant: "violet" as const },
    { name: "PHP", variant: "rose" as const },
    { name: "JavaScript", variant: "violet" as const },
    { name: "ReactJS", variant: "violet" as const },
    { name: "Laravel", variant: "rose" as const },
    { name: "MySQL", variant: "violet" as const },
    { name: "RESTful API", variant: "rose" as const },
    { name: "Postman", variant: "violet" as const },
  ],
  stats: [
    { value: 10, suffix: "+", label: "Projects Delivered" },
    { value: 3.62, decimals: 2, suffix: "", label: "GPA at UNAIR" },
    { value: 4, suffix: "+", label: "Enterprise Systems" },
    { value: 3, suffix: "", label: "Industry Certifications" },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming Languages",
    subtitle: "Core languages for backend, web, and cross-platform apps",
    accent: "from-violet-600 to-purple-600",
    skills: ["Go (Golang)", "PHP", "JavaScript", "Dart", "SQL", "Python"],
  },
  {
    title: "Frameworks & Platforms",
    subtitle: "Modern full-stack web, mobile, and cloud automation",
    accent: "from-fuchsia-600 to-pink-600",
    skills: ["ReactJS", "Next.js", "Laravel", "Flutter", "Google Apps Script"],
  },
  {
    title: "Databases & Storage",
    subtitle: "Relational modeling, NoSQL collections & BaaS",
    accent: "from-indigo-600 to-violet-600",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"],
  },
  {
    title: "APIs, QA & Dev Tools",
    subtitle: "API design, documentation, testing & version control",
    accent: "from-purple-600 to-fuchsia-600",
    skills: ["RESTful API", "Swagger / OpenAPI", "Postman", "Git", "GitHub", "Security Validation"],
  },
  {
    title: "Frontend & UI Craft",
    subtitle: "Clean, responsive interfaces & system documentation",
    accent: "from-pink-600 to-rose-500",
    skills: ["HTML5", "CSS3", "Blade Template", "Figma", "URS Documentation"],
  },
  {
    title: "Professional Strengths",
    subtitle: "Collaboration & engineering discipline",
    accent: "from-violet-500 to-indigo-500",
    skills: ["Problem Solving", "Attention to Detail", "System Analysis", "Communication", "Teamwork"],
  },
];

export const MARQUEE_TECH = [
  "Go (Golang)",
  "ReactJS",
  "Next.js",
  "Laravel",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Supabase",
  "Flutter",
  "Dart",
  "PHP",
  "JavaScript",
  "RESTful API",
  "Swagger",
  "Postman",
  "Midtrans",
  "Google Apps Script",
  "Figma",
  "Git & GitHub",
];

export const PROJECTS: Project[] = [
  {
    id: "emertrack",
    title: "Emertrack",
    eyebrow: "WEB • EMERGENCY TRACKING",
    tagline:
      "Web application for monitoring the readiness, inspection, and maintenance of emergency facilities across departments.",
    period: "Nov 2026 – Dec 2026",
    status: "Completed",
    roles: ["Web Developer"],
    categories: ["Enterprise", "Full-Stack"],
    featured: true,
    image: "/images/project-emertrack.jpg",
    repoUrl: "https://github.com/shendytria/emertrack",
    overview:
      "Emertrack tracks the condition of 1,480+ emergency facilities (fire extinguishers/APAR, APAB, hydrants, stretchers, and first-aid kits) across departments with a real-time dashboard showing readiness status and maintenance schedules.",
    development:
      "Adapted and upgraded the existing web application for the Saka Farma Laboratories site, introducing updated operational features and resolving critical bugs across the Go backend, React/Next.js frontend, and PostgreSQL database.",
    contributions: [
      "Adapted existing emergency facility readiness platform for Saka Farma Laboratories",
      "Enhanced monitoring dashboard features and fixed bugs to improve reliability",
      "Developed across Go backend APIs, ReactJS/Next.js UI, and PostgreSQL database",
    ],
    techStack: ["Go (Golang)", "React / Next.js", "PostgreSQL"],
    accentColor: "#0EA5E9",
  },
  {
    id: "gap-assessment-online",
    title: "Gap Assessment Online",
    eyebrow: "WEB • INTERNAL DOCUMENTS",
    tagline:
      "Web-based regulatory compliance & gap assessment platform for revised work instructions across manufacturing sites.",
    period: "Oct 2026 – Dec 2026",
    status: "Completed",
    roles: ["Web Developer", "System Documentation"],
    categories: ["Enterprise", "Full-Stack"],
    featured: true,
    image: "/images/project-gap-assessment.jpg",
    repoUrl: "https://github.com/shendytria/gap-assessment",
    overview:
      "Built a web application to streamline regulatory compliance gap assessments whenever work instructions or compliance documents are revised across multiple manufacturing sites (Cikarang, Pulogadung, and Saka Farma Laboratories).",
    development:
      "Engineered backend processing with Go (Golang), built compliance tracking dashboards with ReactJS, and structured PostgreSQL data models for approvals, clauses, and audit trails.",
    documentation:
      "Authored comprehensive User Requirements Specification (URS) and system documentation to support stakeholder alignment, requirements analysis, and development.",
    contributions: [
      "Developed end-to-end compliance & gap analysis workflows using Go, ReactJS, and PostgreSQL",
      "Built multi-site compliance monitoring dashboards with real-time clause status tracking",
      "Prepared User Requirements Specification (URS) and technical system documentation",
    ],
    techStack: ["Go (Golang)", "ReactJS", "PostgreSQL", "URS Documentation"],
    accentColor: "#15803D",
  },
  {
    id: "auditsync",
    title: "AuditSync – Internal Auditing System",
    eyebrow: "WEB • INTERNAL AUDITING",
    tagline:
      "Internal auditing system development, vulnerability remediation, and security validation after penetration testing.",
    period: "Aug 2026 – Dec 2026",
    status: "Completed",
    roles: ["Web Developer", "Security Validation"],
    categories: ["Enterprise", "Full-Stack"],
    featured: true,
    image: "/images/project-auditsync.jpg",
    repoUrl: "https://github.com/shendytria/auditsync",
    overview:
      "Enhanced and hardened an internal auditing management system by investigating web application vulnerabilities surfaced during penetration testing and ensuring compliant redeployment.",
    development:
      "Resolved application-level security issues, upgraded vulnerable dependencies and server security configurations, and executed comprehensive regression testing across audit workflows.",
    contributions: [
      "Investigated and resolved web application issues from penetration testing findings",
      "Updated application dependencies and hardened security configurations",
      "Performed end-to-end regression testing and validated functionality post-redeployment",
    ],
    techStack: ["Go (Golang)", "ReactJS", "PostgreSQL", "Security Validation"],
    accentColor: "#2563EB",
  },
  {
    id: "ai-obsolete-return",
    title: "AI-Based Obsolete Return Prediction",
    eyebrow: "WEB • AI • SYSTEM ANALYSIS",
    tagline:
      "System analysis, requirements design, and early warning dashboard (ONEKalbe EWS) for predicting obsolete product returns.",
    period: "Sep 2026 – Dec 2026",
    status: "Completed",
    roles: ["System Analysis", "Documentation"],
    categories: ["Enterprise", "AI & Cloud"],
    featured: true,
    image: "/images/project-ai-return.jpg",
    repoUrl: "https://github.com/shendytria/ai-retur-system",
    overview:
      "Analyzed enterprise supply-chain requirements for an AI-powered Early Warning System (ONEKalbe EWS) that scores SKU obsolescence risk using Gradient Boosting models to prevent financial return losses.",
    development:
      "Defined system objectives, scope, risk-threshold mitigation queues, and expected dashboard functionality bridging Python ML models, ReactJS analytics interfaces, and PostgreSQL.",
    documentation:
      "Developed system-flow documentation and supported feasibility reviews to align the AI prediction workflow directly with Supply Chain and Quality System business needs.",
    contributions: [
      "Analyzed business requirements for AI-based obsolete product return prediction",
      "Authored system requirements, scope definition, and end-to-end system-flow documentation",
      "Supported technical feasibility reviews aligning AI risk queues with operational teams",
    ],
    techStack: ["Python", "ReactJS", "PostgreSQL", "System Analysis"],
    accentColor: "#DC2626",
  },
  {
    id: "qr-attendance-telemetry",
    title: "QR Attendance & Telemetry System",
    eyebrow: "WEB • CLOUD • GPS TELEMETRY",
    tagline:
      "Cloud-based university attendance and real-time GPS telemetry system powered by Google Apps Script.",
    period: "Feb 2026 – Apr 2026",
    status: "Completed",
    roles: ["Frontend Developer", "Lead QA"],
    categories: ["Full-Stack", "AI & Cloud"],
    featured: true,
    image: "/images/project-qr-attendance.jpg",
    liveUrl: "https://unair-ruby.vercel.app",
    overview:
      "Developed a cloud-based attendance and GPS telemetry web platform for Universitas Airlangga enabling lecturers to generate QR tokens and monitor student attendance and sensor locations in real time.",
    development:
      "Built frontend interfaces for QR-based attendance scanning, live telemetry visualization, and GPS tracking backed by Google Apps Script and Google Sheets.",
    contributions: [
      "Built QR token generation, scanning flows, telemetry visualization, and GPS tracking",
      "Led functional and API testing as Lead QA to guarantee system reliability",
      "Validated cross-platform responsiveness and real-time sync performance",
    ],
    techStack: ["Google Apps Script", "Google Sheets", "QR & GPS", "QA Testing"],
    accentColor: "#1D4ED8",
  },
  {
    id: "noire-ecommerce",
    title: "Noire – Perfume E-Commerce",
    eyebrow: "WEB • E-COMMERCE",
    tagline:
      "Full-stack luxury fragrance e-commerce platform built with Laravel, Blade templates, and Midtrans payment gateway.",
    period: "Nov 2025",
    status: "Completed",
    roles: ["Full-Stack Developer"],
    categories: ["Full-Stack"],
    featured: true,
    image: "/images/project-noire.jpg",
    repoUrl: "https://github.com/shendytria/Noire",
    overview:
      "Created a refined full-stack perfume e-commerce storefront featuring curated fragrance catalogs, personalized customer sessions, and seamless online checkout.",
    development:
      "Engineered shopping cart management, checkout workflows, and online payment integration using Midtrans alongside a relational database schema for products, categories, users, and orders.",
    contributions: [
      "Built full-stack storefront using Laravel backend and Blade frontend templating",
      "Integrated Midtrans online payment gateway for real-time checkout processing",
      "Designed and managed relational MySQL schemas for catalog, users, and orders",
    ],
    techStack: ["Laravel", "Blade", "Midtrans", "MySQL"],
    accentColor: "#926B07",
  },
  {
    id: "student-reporting-system",
    title: "Student Reporting System",
    eyebrow: "BACKEND • ACADEMIC REPORTING",
    tagline:
      "RESTful APIs in Go for managing student academic achievement reports with role-based access control.",
    period: "Nov 2025 – Dec 2025",
    status: "Completed",
    roles: ["Backend Developer"],
    categories: ["Backend"],
    image: "/images/project-student-reporting.jpg",
    repoUrl: "https://github.com/shendytria/Sistem-Pelaporan-Prestasi-Mahasiswa",
    overview:
      "Developed scalable RESTful APIs in Go (Golang) to manage student academic and competition achievement records with secure authentication and role-based authorization (Admin, Lecturer, Student).",
    development:
      "Implemented hybrid persistence across PostgreSQL and MongoDB, built clean API validation and error handling, and thoroughly tested request/response contracts with Postman.",
    documentation:
      "Designed the normalized database schema and authored interactive API endpoint documentation using Swagger.",
    contributions: [
      "Implemented Go RESTful API endpoints for academic achievement report management",
      "Engineered JWT authentication and role-based permission authorization",
      "Documented API specifications with Swagger and validated integrity via Postman",
    ],
    techStack: ["Go (Golang)", "RESTful API", "PostgreSQL", "MongoDB", "Swagger", "Postman"],
    accentColor: "#7C3AED",
  },
  {
    id: "alumni-app",
    title: "Alumni App API",
    eyebrow: "BACKEND • ALUMNI MANAGEMENT",
    tagline:
      "Modular Go REST APIs for alumni profiles, career tracking, file uploads, and community events.",
    period: "Aug 2025 – Oct 2025",
    status: "Completed",
    roles: ["Backend Developer"],
    categories: ["Backend"],
    image: "/images/project-alumni-app.jpg",
    repoUrl: "https://github.com/shendytria/Alumni-App-MongoDB",
    overview:
      "Built a structured Go backend service powering alumni profile management, employment history tracking, certificate uploads, and community event features.",
    development:
      "Architected dual-database repositories (MongoDB & PostgreSQL) with clean middleware, bearer-token authentication, and automated Postman test collections.",
    documentation:
      "Documented all REST API endpoints using Swagger to accelerate frontend integration and team collaboration.",
    contributions: [
      "Developed REST APIs for user profiles, employment history, and file uploads",
      "Built alumni data management and event endpoints with MongoDB & Go",
      "Validated endpoint accuracy and payload schemas using Postman & Swagger",
    ],
    techStack: ["Go (Golang)", "MongoDB", "RESTful API", "Swagger", "Postman"],
    accentColor: "#10B981",
  },
  {
    id: "resep-nusantara",
    title: "Resep Nusantara",
    eyebrow: "MOBILE • RECIPES",
    tagline:
      "Cross-platform Flutter mobile application for discovering, saving, and organizing authentic Indonesian recipes.",
    period: "Mar 2025 – May 2025",
    status: "Completed",
    roles: ["Mobile App Developer"],
    categories: ["Mobile"],
    image: "/images/project-resep-nusantara.png",
    imageBg: "bg-gradient-to-br from-emerald-50 via-teal-50/70 to-violet-50",
    isMobileMockup: true,
    repoUrl: "https://github.com/shendytria/Mobile-Resep-Nusantara",
    overview:
      "Built a clean, intuitive cross-platform mobile app using Flutter and Dart that makes browsing traditional Indonesian culinary recipes effortless across Android and iOS.",
    development:
      "Integrated Supabase for user authentication, real-time recipe data storage, and category filtering; implemented instant search, favorites collections, and detailed step-by-step recipe views.",
    contributions: [
      "Built cross-platform mobile UI in Flutter & Dart for Indonesian recipe discovery",
      "Integrated Supabase authentication, database storage, and category filtering",
      "Implemented search, custom favorites collections, and recipe detail views",
    ],
    techStack: ["Flutter", "Dart", "Supabase"],
    accentColor: "#047857",
  },
  {
    id: "sales-management-system",
    title: "Sales Management System",
    eyebrow: "WEB • SALES MANAGEMENT",
    tagline:
      "Web-based inventory, stock card (Kartu Stock Barang), procurement, and sales reporting system.",
    period: "Nov 2024 – Dec 2024",
    status: "Completed",
    roles: ["Full-Stack Developer"],
    categories: ["Full-Stack"],
    image: "/images/project-sales-management.jpg",
    repoUrl: "https://github.com/shendytria/Manajemen-Penjualan",
    overview:
      "Developed a web-based sales and inventory management platform using Laravel and MySQL to monitor stock inflows, outflows, vendors, procurement, and business reporting.",
    development:
      "Designed relational database operations for stock cards, role-based master data, procurement transactions, and dynamic report filtering to support business analysis.",
    contributions: [
      "Developed full-stack inventory and stock card tracking platform with Laravel & MySQL",
      "Built master data modules for roles, users, units, products, and vendors",
      "Implemented sales report generation and multi-criteria filtering for analysis",
    ],
    techStack: ["Laravel", "MySQL", "PHP"],
    accentColor: "#334155",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "kalbe",
    company: "Kalbe Consumer Health",
    role: "Software Engineer Intern",
    type: "WFO • Enterprise Systems",
    period: "Aug 2026 – Dec 2026",
    location: "Indonesia",
    logo: "/images/kalbe-logo.png",
    summary:
      "Digitalized enterprise Quality System workflows, engineered full-stack internal web platforms, and collaborated with security teams on penetration-testing remediation.",
    highlights: [
      "Analyzed manual Quality System processes and identified high-impact opportunities for digitalization.",
      "Developed and enhanced web-based applications to automate Quality System workflows using Go, React.js/Next.js, and PostgreSQL.",
      "Collaborated closely with development and security teams to validate security patches and system fixes resulting from penetration testing.",
      "Performed data validation, debugging, test-scenario design, and end-to-end testing on enterprise and BI tools to ensure system reliability.",
    ],
    techStack: ["Go (Golang)", "React.js / Next.js", "PostgreSQL", "Security Validation", "URS"],
  },
  {
    id: "produktifkuy",
    company: "Produktifkuy",
    role: "Editorial Intern",
    type: "Remote • Digital Content",
    period: "Aug 2025 – Jan 2026",
    location: "Remote",
    logo: "/images/produktifkuy-logo.png",
    logoSquare: true,
    summary:
      "Maintained high editorial standards and brand consistency across digital media campaigns while collaborating asynchronously.",
    highlights: [
      "Edited and quality-checked digital content for social media campaigns, ensuring consistency with brand guidelines.",
      "Developed strong time management, clear written communication, and self-discipline working independently in a remote environment.",
    ],
    techStack: ["Quality Assurance", "Content Strategy", "Remote Collaboration"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Universitas Airlangga",
    degree: "D4 Informatics Engineering",
    period: "Aug 2023 – Present",
    gpa: "GPA: 3.62 / 4.00",
    achievements: [
      "Focused on full-stack web engineering, RESTful APIs, relational & NoSQL databases, and system documentation.",
      "Active leader in BEM Universitas Airlangga & D4 Informatics Engineering Association.",
    ],
  },
  {
    institution: "SMAN 22 Surabaya",
    degree: "Senior High School",
    period: "Jul 2020 – May 2023",
    gpa: "Score: 84.00 / 100",
    achievements: [
      "5th Runner-Up – 2022 Diponegoro Creadination Competition",
      "10th Runner-Up – 2022 Mission-3 National Writing Competition",
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "komdigi-vsga",
    title: "Intermediate Junior Web Developer – Vocational School Graduate Academy",
    issuer: "KOMDIGI Digitalent (VSGA)",
    date: "Sep 2025",
    badge: "Web Development",
    credentialId: "19311071840-941/VSGA/BLSDM.Komdigi/2025",
    image: "/certificates/komdigi-vsga-web-developer.png",
    pdfUrl: "/certificates/komdigi-vsga-web-developer.pdf",
  },
  {
    id: "ibm-data-classification",
    title: "Data Classification & Summarization Using IBM Granite",
    issuer: "IBM SkillsBuild × Hacktiv8 Indonesia",
    date: "Aug 2025",
    badge: "AI & Data",
    image: "/certificates/ibm-granite-data-classification.png",
    pdfUrl: "/certificates/ibm-granite-data-classification.pdf",
  },
  {
    id: "ibm-code-generation",
    title: "Code Generation & Optimization Using IBM Granite",
    issuer: "IBM SkillsBuild × Hacktiv8 Indonesia",
    date: "Jul 2025",
    badge: "AI Engineering",
    image: "/certificates/ibm-granite-code-generation.png",
    pdfUrl: "/certificates/ibm-granite-code-generation.pdf",
  },
];

export const ORGANIZATIONS: OrganizationItem[] = [
  {
    role: "PIC – BIZTECH Work Program",
    organization: "D4 Informatics Engineering – Universitas Airlangga",
    period: "Aug – Oct 2025",
  },
  {
    role: "Media and Information Team Leader",
    organization: "Adu Gagas 2023 – BEM Airlangga University",
    period: "Sep – Oct 2024",
  },
  {
    role: "External Relations Team Leader",
    organization: "Candradimuka Award – BEM Airlangga",
    period: "Jul – Oct 2024",
  },
  {
    role: "Master of Ceremonies",
    organization: "Faculty of Vocational Studies Orientation",
    period: "Aug 2024",
  },
  {
    role: "Secretary",
    organization: "Airlangga Critical Movement 2.01 – BEM Airlangga",
    period: "Jun – Sep 2024",
  },
  {
    role: "Sponsor and Funds Team Leader",
    organization: "TEKNOVISTAFEST – D4 Informatics Engineering Association",
    period: "Jan – Apr 2024",
  },
];
