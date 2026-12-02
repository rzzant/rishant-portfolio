export type ProjectCategory =
  | "Backend"
  | "AI/ML"
  | "Full Stack"
  | "Systems"
  | "Cloud";

export type VisualType =
  | "retinagate"
  | "repomind"
  | "upimesh"
  | "flowsentry"
  | "safedine"
  | "interntrack"
  | "movieholic";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  badge: string;
  categories: ProjectCategory[];
  featured: boolean;
  primaryFeatured?: boolean;
  problemSolution: string;
  contribution: string;
  limitations?: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  visualType: VisualType;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location?: string;
  stack: string[];
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  index: string;
  items: string[];
}

export const PROFILE = {
  name: "Rishant Singh",
  monogram: "RS.",
  role: "Software Engineer — Backend Systems & AI Applications",
  headline: "I build software that solves real problems.",
  intro:
    "B.Tech Computer Science & Engineering student at MIT World Peace University, Pune (expected 2027), focused on backend engineering, retrieval-grounded AI systems, and practical systems programming.",
  email: "singhrishant10@gmail.com",
  githubUrl: "https://github.com/rzzant",
  linkedinUrl: "https://www.linkedin.com/in/rishant-singh-184923206/",
  portfolioUrl: "https://rishant-portfolio.vercel.app/",
  education: {
    degree: "B.Tech in Computer Science & Engineering",
    institution: "MIT World Peace University, Pune",
    graduation: "Expected 2027",
  },
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "CanspiritAI",
    role: "Software Engineering Intern",
    period: "Aug 2026 – Present",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "JWT",
      "RBAC",
      "RAG",
      "Docker",
    ],
    bullets: [
      "Developing Python/FastAPI backend services and REST APIs for an AI chatbot system, using PostgreSQL with SQLAlchemy for data persistence.",
      "Contributing to JWT authentication and role-based access control (RBAC) that secure API endpoints and restrict access by user role.",
      "Integrating a RAG pipeline (embeddings, vector database, LLM) into the chatbot backend so answers are grounded in retrieved data within a Docker-based backend architecture.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "retinagate",
    index: "01",
    title: "RetinaGate",
    tagline: "Trustworthy retinal screening research under image-quality uncertainty",
    badge: "Research Prototype · Primary Spotlight",
    categories: ["AI/ML", "Systems"],
    featured: true,
    primaryFeatured: true,
    problemSolution:
      "Standard retinal classifiers output predictions even on degraded or out-of-focus fundus images. RetinaGate investigates selective prediction—estimating uncertainty on Diabetic Retinopathy (IDRiD) images so the model can abstain rather than emit over-confident errors, paired with an offline ONNX Runtime Web WASM browser demo.",
    contribution:
      "Built the PyTorch EfficientNet-B0 5-fold cross-validation pipeline, temperature scaling calibration (T ≈ 1.135), nested LOFO selective deferral, 51-condition synthetic corruption suite, FP32 ONNX export (15.84 MiB) with PyTorch-vs-ORT parity verification, 16×16 CAM explainability overlays, and the 4-page React/TypeScript offline browser application.",
    limitations:
      "Research prototype only—not a clinically validated medical device and must not be used for diagnosis or patient care. Evaluated on single-clinic IDRiD data (403 dev / 102 locked test images without patient-level IDs and only 18 Mild NPDR training samples); recall remains low on Grade 3 (0.1667) and Grade 4 (0.2308), binary referable ECE worsens slightly after temperature scaling (0.0990 → 0.1043), and under severe synthetic additive noise (s3–s5) referable AUROC drops to 0.4367–0.5024 while signal-quality heuristics flag only 8.8%–16.7% of noisy inputs.",
    highlights: [
      "IDRiD held-out clean primary (N = 102): 0.9296 referable AUROC",
      "Offline-capable Chrome ORT-Web WASM app with ≤ 1e-4 numerical parity",
      "Explicit corruption stress-testing & documented failure gallery",
    ],
    stack: [
      "Python",
      "PyTorch",
      "EfficientNet-B0",
      "ONNX Runtime Web",
      "React",
      "TypeScript",
      "OpenCV",
      "Scikit-learn",
    ],
    githubUrl: "https://github.com/rzzant/RetinaGate",
    visualType: "retinagate",
  },
  {
    id: "repomind",
    index: "02",
    title: "RepoMind (GitHub RAG)",
    tagline: "AI codebase assistant with file-and-line grounded citations",
    badge: "AI Systems · Full Stack",
    categories: ["AI/ML", "Backend", "Full Stack", "Cloud"],
    featured: true,
    problemSolution:
      "Onboarding onto unfamiliar repositories requires tracing scattered files and APIs. RepoMind clones a GitHub repository, chunks filtered source files into ChromaDB via Gemini embeddings, and answers architectural and code questions with exact file path, line range, and snippet citations.",
    contribution:
      "Engineered the TypeScript Next.js + Express backend, automated repository cloning and chunking pipeline, Gemini + ChromaDB retrieval workflow, MongoDB session persistence, documentation/architecture generators, bcrypt + httpOnly JWT cookie auth, Zod validation, Helmet, rate limiting, and Node built-in test runner checks under Docker Compose.",
    highlights: [
      "Grounded Q&A with file path, start/end line, and retrieval scores",
      "Single-demo auth boundary with httpOnly JWT cookies & Zod validation",
      "Docker Compose setup for MongoDB and ChromaDB persistence",
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "Express.js",
      "ChromaDB",
      "MongoDB",
      "Gemini API",
      "Docker Compose",
      "Zod",
    ],
    githubUrl: "https://github.com/rzzant/github-rag",
    visualType: "repomind",
  },
  {
    id: "upi-offline-mesh",
    index: "03",
    title: "UPI Offline Mesh",
    tagline: "Simulated mesh-routed offline payment settlement backend",
    badge: "Simulated Demo · Not a Live UPI Network",
    categories: ["Backend", "Systems"],
    featured: true,
    problemSolution:
      "A Spring Boot simulation demonstrating how encrypted payment payloads could hop across offline peer devices via gossip until a bridge node regains connectivity and uploads to a settlement server—without intermediaries reading payloads or causing duplicate debits. This is an educational simulation, not a live UPI payment network.",
    contribution:
      "Implemented the Java 17 / Spring Boot backend (MeshSimulatorService, BridgeIngestionService, SettlementService), hybrid RSA-OAEP + AES-256-GCM encryption with 24-hour freshness windows and nonces, atomic SHA-256 ciphertext idempotency claims with @Transactional H2 ledger updates, Thymeleaf dashboard, and a multi-threaded concurrency test verifying three simultaneous bridge deliveries settle once.",
    highlights: [
      "Hybrid RSA-OAEP + AES-256-GCM payload protection with tamper rejection",
      "Idempotent SHA-256 claim + unique-index @Transactional settlement",
      "Concurrency test asserting 3 parallel bridge uploads settle exactly once",
    ],
    stack: [
      "Java 17",
      "Spring Boot",
      "Spring Data JPA",
      "H2 Database",
      "RSA-OAEP / AES-GCM",
      "Thymeleaf",
      "Maven",
    ],
    githubUrl: "https://github.com/rzzant/upi-offline-mesh",
    visualType: "upimesh",
  },
  {
    id: "flowsentry",
    index: "04",
    title: "FlowSentry (DPI Engine)",
    tagline: "Multithreaded C++17 deep packet inspection & traffic filtering engine",
    badge: "Systems · Networking",
    categories: ["Systems"],
    featured: true,
    problemSolution:
      "Simple IP-level packet filters miss application-layer traffic inside encrypted HTTPS flows. FlowSentry parses raw PCAP captures, extracts TLS ClientHello SNI and HTTP Host headers, classifies applications, and enforces IP, domain, and application blocking rules into filtered PCAP output.",
    contribution:
      "Built the C++17 packet parser (Ethernet, IPv4, TCP, UDP), TLS SNI and HTTP Host extractor, 5-tuple flow hashing load balancer pinning connections to fast-path worker threads over mutex/condition-variable queues, per-flow connection tracker, and rule manager with CMake.",
    highlights: [
      "Reader → Load Balancer → Fast-Path Worker pipeline via 5-tuple hashing",
      "Plaintext TLS ClientHello SNI & HTTP Host extraction",
      "Flow-consistent blocking by IP, domain, or classified application",
    ],
    stack: [
      "C++17",
      "Multithreading",
      "CMake",
      "PCAP Parsing",
      "TCP/IP",
      "TLS SNI",
    ],
    githubUrl: "https://github.com/rzzant/flowsentry",
    visualType: "flowsentry",
  },
  {
    id: "safedine",
    index: "05",
    title: "SafeDine",
    tagline: "Allergy-aware dining menu & QR table-flow web application",
    badge: "Full Stack · Live Demo",
    categories: ["Full Stack", "Backend", "Cloud"],
    featured: true,
    problemSolution:
      "Diners with food allergies often lack clear dish-level allergen visibility at the table. SafeDine lets users save allergen profiles and inspect color-coded safe vs. unsafe menu items through a simulated QR table flow.",
    contribution:
      "Developed the React + Vite frontend with allergen filtering and QR simulation, alongside a Node.js/Express REST API, MongoDB/Mongoose allergen schemas, JWT/bcrypt authentication, Helmet headers, rate limiting, and node:test/Supertest integration tests deployed on Vercel and Render.",
    highlights: [
      "Color-coded safe/unsafe menu filtering across dietary allergens",
      "QR code table-menu simulation & persisted allergen preferences",
      "Hardened Express API with Supertest coverage & Render deployment",
    ],
    stack: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Vercel",
      "Render",
    ],
    githubUrl: "https://github.com/rzzant/safe-dine",
    liveUrl: "https://safe-dine-lovat.vercel.app/",
    visualType: "safedine",
  },
  {
    id: "interntrack",
    index: "06",
    title: "InternTrack",
    tagline: "Internship application pipeline tracker & analytics dashboard",
    badge: "Full Stack · Live Demo",
    categories: ["Full Stack", "Backend", "Cloud"],
    featured: true,
    problemSolution:
      "Students managing dozens of internship applications lose track of interview stages, deadlines, and follow-ups in ad-hoc spreadsheets. InternTrack centralizes stage tracking, deadline reminders, and outcome analytics in one dashboard.",
    contribution:
      "Built the Next.js 14 / TypeScript frontend using Tailwind CSS, Zustand state, @dnd-kit board interactions, and Recharts analytics, connected to an Express + MongoDB REST API with JWT authentication, express-validator, express-mongo-sanitize, Helmet, and rate limiting.",
    highlights: [
      "Interactive pipeline stages with analytics charts & deadline reminders",
      "TypeScript Next.js 14 UI backed by Express & Mongoose API",
      "Security middleware: Helmet, mongo-sanitize, rate limiting & JWT",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Recharts",
      "Zustand",
      "Vercel",
    ],
    githubUrl: "https://github.com/rzzant/interntrack-pro",
    liveUrl: "https://interntrack-pro-ten.vercel.app/",
    visualType: "interntrack",
  },
  {
    id: "movieholic",
    index: "07",
    title: "Movieholic",
    tagline: "Authenticated movie discovery, watchlist & review platform",
    badge: "Full Stack · Live Demo",
    categories: ["Full Stack", "Backend", "Cloud"],
    featured: false,
    problemSolution:
      "Unifies movie search, detailed ratings, user reviews, and personal watchlists into a responsive web application.",
    contribution:
      "Built the React frontend and Express/MongoDB backend API with dedicated auth, watchlist, review, movie, and dashboard routes protected by JWT auth, bcryptjs, Helmet, express-mongo-sanitize, and tiered request rate limits.",
    highlights: [
      "Live search, movie metadata exploration, watchlists, and reviews",
      "Secured Express API with NoSQL-injection sanitization & rate limits",
    ],
    stack: [
      "React",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Helmet",
      "Vercel",
    ],
    githubUrl: "https://github.com/rzzant/movieholic",
    liveUrl: "https://movieholic-pi.vercel.app/",
    visualType: "movieholic",
  },
];

export const ARCHIVE_FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Backend",
  "AI/ML",
  "Full Stack",
  "Systems",
  "Cloud",
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming Languages",
    index: "01",
    items: ["Python", "Java", "C++17", "TypeScript", "JavaScript", "SQL"],
  },
  {
    category: "Backend Engineering",
    index: "02",
    items: [
      "FastAPI",
      "Spring Boot",
      "Node.js",
      "Express.js",
      "REST APIs",
      "SQLAlchemy",
      "Spring Data JPA",
      "JWT & RBAC",
      "Zod & Helmet",
    ],
  },
  {
    category: "Frontend",
    index: "03",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Vite",
      "Zustand",
      "HTML / CSS",
    ],
  },
  {
    category: "Databases",
    index: "04",
    items: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "ChromaDB",
      "Qdrant",
      "H2",
    ],
  },
  {
    category: "AI / ML",
    index: "05",
    items: [
      "PyTorch",
      "ONNX & ORT Web",
      "RAG Pipelines",
      "LLMs (Gemini)",
      "Embeddings & Semantic Search",
      "Scikit-learn",
      "Calibration & Selective Prediction",
      "Pandas",
    ],
  },
  {
    category: "Cloud and DevOps",
    index: "06",
    items: [
      "Docker",
      "Docker Compose",
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "CMake",
    ],
  },
];
