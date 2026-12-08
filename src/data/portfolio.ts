export type ProjectStatus =
  | "Live / Deployed"
  | "In Development & Testing"
  | "Concept / Planned"
  | "Live Demo"
  | "Learning Project";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  shortDescription: string;
  description: string;
  role?: string;
  features: string[];
  techStack: string[];
  websiteUrl?: string;
  playStoreUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  architectureLayers?: {
    layer: string;
    items: string[];
  }[];
  importantNote?: string;
}

export interface OpenSourceHighlight {
  name: string;
  language: string;
  summary: string;
  url: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  shortName: string;
  degreeOrProgram: string;
  detail: string;
  period: string;
  status: string;
  note?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  duration: string;
  highlights: string[];
  stack?: string[];
}

export interface SkillItem {
  name: string;
  qualifier?: "foundational" | "exploring";
}

export interface SkillCategory {
  id: string;
  label: string;
  summary: string;
  appliedIn: string[];
  skills: SkillItem[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuerOrEvent: string;
  badge: string;
  details: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  meta: string;
}

export const PROFILE = {
  fullName: "Amol Pratap",
  initials: "AP",
  domain: "https://amolpratap.com",
  domainLabel: "amolpratap.com",
  currentStatus: "Final-year B.Tech CSE undergraduate",
  primaryIdentity: "Full Stack Developer",
  secondaryTitle: "Software Engineer",
  collegeBatch: "2023–2027",
  location: "India",
  tagline: "Building ideas into real-world products.",
  heroGreeting: "Hi, I'm Amol Pratap.",
  heroHeadline: "Full Stack Developer & Software Engineer.",
  heroQuote: "I build digital products that solve real-world problems.",
  heroSupporting:
    "Final-year Computer Science undergraduate engineering production web & mobile platforms, computer vision pipelines, and AI-assisted systems.",
  aboutNarrative:
    "I focus on taking software from an initial concept to live production — designing interfaces, architecting APIs, modeling databases, and shipping deployments that people can rely on. Outside core full-stack engineering, I study Data Science, Machine Learning, and Computer Vision to build sharper, more adaptive products.",
  aboutPrinciples: [
    "Own the complete stack: UI craft, REST architecture, auth, data pipelines, and cloud deployment.",
    "Learn by building real systems — from university-scale academic utilities to ONNX computer vision models.",
    "Sharpening depth in Algorithms, System Design, and applied Machine Learning.",
  ],
  links: {
    portfolio: "https://amolpratap.com",
    alphaResult: "https://alpharesult.in",
    alphaResultPlayStore:
      "https://play.google.com/store/apps/details?id=in.alpharesult.app",
    digitalAttendance: "https://www.digitalattendance.online",
    github: "https://github.com/amolapratap",
    githubHandle: "github.com/amolapratap",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ||
      "https://www.linkedin.com/in/amolpratap",
    linkedinHandle: "linkedin.com/in/amolpratap",
    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
      "amol.amolpratap@gmail.com",
    externalResumeUrl: process.env.NEXT_PUBLIC_RESUME_URL?.trim() || null,
  },
  collaborationFocus: [
    "Full Stack & Software Engineering Roles",
    "Product Building & Early-Stage Teams",
    "AI / ML & Computer Vision Research",
    "Applied Engineering Projects & Internships",
  ],
  longTermGoal:
    "Engineer impactful, resilient software products at the intersection of full-stack architecture, AI, and Data Science.",
  strengths: [
    "End-to-end product ownership",
    "Practical problem-solving",
    "Independent research & rapid execution",
    "Production web & Android shipping",
    "Competitive programming & debugging",
  ],
} as const;

export const ALPHA_RESULT: ProjectItem = {
  id: "alpharesult",
  slug: "alpharesult",
  title: "AlphaResult",
  category: "Full Stack Development · Web Application · Android Application",
  status: "Live / Deployed",
  featured: true,
  websiteUrl: "https://alpharesult.in",
  playStoreUrl:
    "https://play.google.com/store/apps/details?id=in.alpharesult.app",
  shortDescription:
    "Student-focused web and Android platform featuring PYQs, structured solutions, syllabus, result access, and academic tools built with Next.js, React Native, Python, FastAPI, and MongoDB.",
  description:
    "AlphaResult is a dedicated academic resource platform engineered for Bihar Engineering University (BEU) students. It unifies previous year question papers, structured solutions, syllabus archives, result lookup, GPA/attendance calculators, and an automated PDF watermarking CMS across web and Google Play.",
  role: "Independent Full Stack Developer — architected, built, deployed, and continuously maintain both the web platform and Android application.",
  features: [
    "Previous Year Question Papers (PYQs)",
    "Structured questions and solutions",
    "Syllabus and academic resources",
    "University result access",
    "SGPA and CGPA calculator",
    "Marks and attendance tools",
    "Admin dashboard for academic content management",
    "PDF upload, processing, watermarking, and downloads",
  ],
  techStack: [
    "Next.js",
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "React Native",
    "Expo",
    "Python",
    "FastAPI",
    "MongoDB",
    "JWT Authentication",
    "Cloudinary",
    "Vercel",
    "Render",
    "PyMuPDF",
    "PIL",
  ],
  architectureLayers: [
    {
      layer: "Web Client",
      items: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Vercel"],
    },
    {
      layer: "Android Client",
      items: ["React Native", "Expo", "Google Play Store"],
    },
    {
      layer: "Backend & Auth",
      items: ["Python", "FastAPI", "REST API", "JWT Authentication", "Render"],
    },
    {
      layer: "Document & Data Layer",
      items: ["PyMuPDF", "PIL", "Cloudinary", "MongoDB"],
    },
  ],
};

export const SECONDARY_PROJECTS: ProjectItem[] = [
  {
    id: "attendance-cv",
    slug: "automatic-student-attendance",
    title: "Automatic Student Attendance System",
    category: "Computer Vision · Machine Learning · Web Platform",
    status: "In Development & Testing",
    websiteUrl: "https://www.digitalattendance.online",
    githubUrl: "https://github.com/amolapratap/digitalattendace",
    shortDescription:
      "Face-recognition attendance platform automating student enrollment, embedding matching, and live attendance logging — actively in development and testing.",
    description:
      "Deployed in active testing at digitalattendance.online, this system pairs a TypeScript web frontend and FastAPI backend with YuNet face detection and SFace ONNX embedding recognition to automate student identification and attendance tracking.",
    role: "Engineering face detection, enrollment, similarity matching, and full-stack attendance workflows.",
    features: [
      "Face detection and recognition via YuNet & SFace ONNX models",
      "Student enrollment from uploaded photographs and live camera capture",
      "Face embedding generation and similarity-based matching",
      "Automated attendance recording workflow",
      "Student and attendance dashboard interface (in active testing)",
    ],
    techStack: [
      "Python",
      "OpenCV",
      "NumPy",
      "YuNet Face Detection",
      "SFace Face Recognition",
      "ONNX Models",
      "FastAPI",
      "TypeScript",
    ],
    importantNote:
      "Actively in development & testing at digitalattendance.online.",
  },
  {
    id: "spatial-knowledge",
    slug: "spatial-knowledge-learning-system",
    title: "Spatial Knowledge Learning System",
    category: "3D Web Application · Interactive Learning",
    status: "Concept / Planned",
    shortDescription:
      "Interactive 3D learning environment visualizing syllabus topics and conceptual dependencies as navigable spatial knowledge nodes.",
    description:
      "A planned 3D spatial knowledge graph enabling learners to explore syllabus hierarchies, inspect topic relationships, and drill across multiple depths of understanding.",
    role: "System architecture and spatial interaction design (planned build).",
    features: [
      "3D visualization of syllabus topics as connected knowledge nodes",
      "Multi-depth conceptual exploration",
      "Spatial navigation across related concepts and prerequisites",
    ],
    techStack: [
      "React",
      "Next.js",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "Python",
      "FastAPI",
      "MongoDB",
    ],
    importantNote: "Concept & planned architecture — implementation not yet started.",
  },
  {
    id: "quiz-master",
    slug: "quiz-master",
    title: "Quiz Master",
    category: "Full Stack Web Application · EdTech",
    status: "Live Demo",
    websiteUrl: "https://quiz-master-ten-mauve.vercel.app",
    githubUrl: "https://github.com/amolapratap/quiz-master",
    shortDescription:
      "All-in-one assessment platform where students test topic depth across subjects with search, admin controls, and background task queues.",
    description:
      "Built as a full-stack academic assessment platform enabling structured quizzes, admin & user search workflows, and asynchronous background processing.",
    role: "Full-stack developer (backend routes, async worker setup, search, and UI).",
    features: [
      "Subject and chapter-level quiz creation and evaluation",
      "Admin and user search workflows",
      "Asynchronous job scheduling with Celery & Redis",
    ],
    techStack: ["Python", "Flask", "Celery", "Redis", "JavaScript"],
  },
  {
    id: "worldnews",
    slug: "worldnews-mobile",
    title: "WorldNews",
    category: "Mobile Application · React Native",
    status: "Learning Project",
    githubUrl: "https://github.com/amolapratap/WorldNews",
    shortDescription:
      "Cross-platform mobile news reader built with React Native and Expo SDK 54 integrating live articles from the NewsData.io API.",
    description:
      "Mobile application created with Expo file-based routing and TypeScript/JavaScript to consume live global news feeds from NewsData.io.",
    role: "Mobile developer (learning build).",
    features: [
      "Live article retrieval via NewsData.io API",
      "Expo file-based navigation and feed UI",
      "Cross-platform mobile runtime (Expo SDK 54)",
    ],
    techStack: ["React Native", "Expo SDK 54", "JavaScript", "NewsData.io API"],
  },
];

export const OPEN_SOURCE_HIGHLIGHTS: OpenSourceHighlight[] = [
  {
    name: "Leet-Solutions",
    language: "C++",
    summary: "Algorithmic problem-solving & DSA practice archive.",
    url: "https://github.com/amolapratap/Leet-Solutions",
  },
  {
    name: "TDS_PROJECT_1",
    language: "Python",
    summary: "Automated AI task-execution deployment project.",
    url: "https://github.com/amolapratap/TDS_PROJECT_1",
  },
  {
    name: "All Repositories",
    language: "GitHub",
    summary: "Explore 20+ public repositories on github.com/amolapratap.",
    url: "https://github.com/amolapratap?tab=repositories",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend Development",
    summary: "Component-driven interfaces with strict TypeScript and responsive design systems.",
    appliedIn: ["AlphaResult Web", "DigitalAttendance", "amolpratap.com"],
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React.js" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Responsive Web Design" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile Development",
    summary: "Production Google Play shipping and Expo mobile ecosystems.",
    appliedIn: ["AlphaResult Android", "WorldNews"],
    skills: [{ name: "React Native" }, { name: "Expo" }],
  },
  {
    id: "backend",
    label: "Backend Development",
    summary: "REST API architecture, JWT authentication, and server-side processing.",
    appliedIn: ["AlphaResult API", "DigitalAttendance API", "Quiz Master"],
    skills: [
      { name: "Python" },
      { name: "FastAPI" },
      { name: "Node.js", qualifier: "foundational" },
      { name: "REST API Development" },
      { name: "JWT Authentication" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    summary: "Document data modeling and relational SQL foundations.",
    appliedIn: ["AlphaResult Data Layer"],
    skills: [
      { name: "MongoDB" },
      { name: "SQL", qualifier: "foundational" },
    ],
  },
  {
    id: "ai-ds",
    label: "Data Science & AI",
    summary: "Computer vision recognition pipelines, data analysis, and applied ML.",
    appliedIn: ["IIT Madras Diplomas", "DigitalAttendance CV"],
    skills: [
      { name: "Python for Data Science" },
      { name: "Data Analysis" },
      { name: "Machine Learning Fundamentals" },
      { name: "NumPy" },
      { name: "Pandas" },
      { name: "AI / LLM Technologies", qualifier: "exploring" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    summary: "Version control, API verification, media pipelines, and cloud deployment.",
    appliedIn: ["Vercel", "Render", "Cloudinary"],
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
      { name: "Vercel" },
      { name: "Render" },
      { name: "Cloudinary" },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-alpharesult",
    role: "Independent Full Stack Developer",
    organization: "AlphaResult",
    type: "Independent Product Development",
    duration: "Ongoing",
    highlights: [
      "Architected and maintain a production web and Android platform serving Bihar Engineering University students.",
      "Built frontend interfaces, FastAPI REST endpoints, MongoDB schemas, JWT auth, and automated PyMuPDF/PIL PDF watermarking.",
      "Manage cloud deployments, monitoring, bug fixes, and iterative releases across Vercel, Render, Cloudinary, and Google Play.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "React Native",
      "FastAPI",
      "MongoDB",
      "PyMuPDF",
    ],
  },
  {
    id: "exp-ezyintern",
    role: "Web Development Intern",
    organization: "Ezyintern",
    type: "8-Week Online Internship",
    duration: "February 2025 – April 2025",
    highlights: [
      "Completed an 8-week structured internship delivering practical web development assignments.",
      "Executed project-based frontend and web workflow tasks under milestone reviews.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-kec",
    institution: "Katihar Engineering College (KEC), Katihar",
    shortName: "KEC Katihar",
    degreeOrProgram:
      "Bachelor of Technology (B.Tech) — Computer Science and Engineering",
    detail:
      "Core undergraduate studies in software engineering, data structures, algorithms, operating systems, and database management.",
    period: "2023 – 2027",
    status: "Final Year",
  },
  {
    id: "edu-iitm",
    institution: "Indian Institute of Technology Madras (IIT Madras)",
    shortName: "IIT Madras",
    degreeOrProgram:
      "BS in Data Science and Applications — Diploma in Data Science & Diploma in Programming",
    detail:
      "Completed Diploma in Data Science and Diploma in Programming within the ongoing BS in Data Science and Applications program (May 2026 term; Certificate Date: September 20, 2026).",
    period: "BS Program Ongoing · Diplomas Completed",
    status: "Diplomas Completed",
    note: "Full BS degree is in progress (not yet completed). Diplomas in Data Science and Programming within the BS program are completed.",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-nptel",
    title: "NPTEL Believer Recognition",
    issuerOrEvent: "IIT Kharagpur",
    badge: "Academic Recognition",
    details: [
      "Recognized as an NPTEL Believer by IIT Kharagpur for sustained excellence across NPTEL coursework.",
    ],
  },
  {
    id: "ach-tf25",
    title: "Multi-Event Technical Winner",
    issuerOrEvent: "Techfusion'25",
    badge: "5 Competition Wins",
    details: [
      "Hurdle Mania",
      "Robo Race",
      "Robo Soccer",
      "Bug-Hunting",
      "Competitive Programming",
    ],
  },
  {
    id: "ach-tf24-supaul",
    title: "Competitive Programming Winner",
    issuerOrEvent: "TechFest'24 · SCE Supaul",
    badge: "Winner",
    details: ["Competitive Programming"],
  },
  {
    id: "ach-tf24",
    title: "Coding & Debugging Winner",
    issuerOrEvent: "Techfusion'24",
    badge: "2 Competition Wins",
    details: ["Blind Coding", "Bug-Hunting"],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-iitm",
    title: "Diploma in Data Science & Diploma in Programming",
    issuer: "IIT Madras · Within ongoing BS in Data Science and Applications",
    meta: "May 2026 term · Certificate Date: September 20, 2026",
  },
  {
    id: "cert-ezyintern",
    title: "Web Development Internship Certificate",
    issuer: "Ezyintern",
    meta: "8-week practical internship · Feb 2025 – Apr 2025",
  },
  {
    id: "cert-nptel",
    title: "NPTEL Believer Recognition",
    issuer: "IIT Kharagpur",
    meta: "Verified academic recognition",
  },
];
