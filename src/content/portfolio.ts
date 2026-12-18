/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — the single source of truth for the whole site.
 * ─────────────────────────────────────────────────────────────────────────────
 *  Edit this file to update the website. No component changes are needed.
 *
 *  Lines marked `TODO(resume)` need a verified value from Soumya's resume or
 *  documents. Until filled, the site shows a clearly labelled placeholder
 *  (or hides the button/link) rather than inventing anything.
 *
 *  To add a project: copy an object in `projects`, give it a unique `slug`,
 *  and a detail page at /projects/<slug> is generated automatically.
 */

import type {
  Achievement,
  Certification,
  Education,
  Experience,
  Profile,
  Project,
  Publication,
  Resume,
  SkillGroup,
} from "./types";

export const profile: Profile = {
  name: "Soumya Hugar",
  initials: "SH",
  headline: "Software Developer | Full Stack Developer | AI/ML Enthusiast",
  location: "Bengaluru, Karnataka, India",
  intro:
    "Final-year Computer Science Engineering student who builds backend services, full-stack web applications and applied machine learning systems, from REST APIs in FastAPI to an MRI classification pipeline behind a Flask app.",
  photo: "/images/profile.webp",
  email: "soumyahugar350@gmail.com",
  github: "https://github.com/Soumya-Hugar05",
  linkedin: "https://www.linkedin.com/in/soumyahugar/",
  // Set NEXT_PUBLIC_SITE_URL in Vercel to your real domain.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const about: string[] = [
  "I'm a final-year Computer Science and Engineering student at Cambridge Institute of Technology, Bengaluru. Most of what I know about software I've learned by shipping it: internships where my code ran inside real products, and projects I built end to end.",
  "My work sits mostly on the backend and across the full stack: designing REST APIs, wiring them to relational databases, handling errors properly, and connecting it all to a usable interface. As a backend intern I worked with Python, FastAPI and SQLAlchemy; as a software engineering intern I developed, tested and debugged an AI-powered healthcare application, working with engineers and clinicians on admin tooling, audit logging and clinician activity tracking.",
  "I'm also interested in applied machine learning. NeuroInsight, a brain tumour classification project I built with three classmates, pairs frozen multi-layer ResNet50 features with an RBF SVM and reached 93.49% accuracy on a locked, duplicate-free test split, served through a Flask web app. We wrote it up as a conference paper.",
  "I like problems that need careful debugging and clear thinking more than clever tricks, and I'm always learning, whether that's a new queueing pattern, a database concept or a better way to test. Outside code, I coordinate campus placements and speak English, Kannada, Hindi and Telugu.",
];

export const skillGroups: SkillGroup[] = [
  { id: "programming", title: "Programming", icon: "code", skills: ["Python", "JavaScript", "TypeScript", "Java", "SQL"] },
  { id: "backend", title: "Backend", icon: "server", skills: ["FastAPI", "Flask", "Node.js", "Express.js", "REST APIs"] },
  { id: "frontend", title: "Frontend", icon: "layout", skills: ["React.js", "HTML", "CSS"] },
  { id: "databases", title: "Databases", icon: "database", skills: ["PostgreSQL", "MySQL", "SQLite", "MongoDB", "SQLAlchemy", "Prisma"] },
  { id: "ai-ml", title: "AI and machine learning", icon: "brain", skills: ["PyTorch", "TensorFlow / Keras", "scikit-learn", "ResNet50", "SVM", "Deep Learning", "OpenCV"] },
  { id: "automation", title: "Automation", icon: "workflow", skills: ["Redis", "BullMQ", "OAuth", "Background job processing", "Nodemailer"] },
  { id: "tools", title: "Developer tools", icon: "wrench", skills: ["Git", "GitHub", "Docker", "Linux", "VS Code"] },
  { id: "concepts", title: "Core concepts", icon: "lightbulb", skills: ["DSA", "OOP", "DBMS", "SDLC", "API integration"] },
];

export const experience: Experience[] = [
  {
    id: "neuroclarity",
    organization: "NeuroClarity",
    role: "Software Engineer Intern",
    period: "", // TODO(resume): internship dates from offer/completion letter
    location: "", // TODO(resume): e.g. "Remote" or city
    summary:
      "Developed, tested and debugged AI-powered healthcare applications, working closely with engineers and clinicians.",
    highlights: [
      "Contributed to AI-powered healthcare applications used in a clinical setting.",
      "Improved admin dashboard functionality.",
      "Worked on clinician activity tracking.",
      "Implemented and extended audit logging.",
      "Tested and debugged application features.",
      "Collaborated with engineers, neurosurgeons, epileptologists and radiologists on clinical needs and imaging data.",
    ],
    stack: [], // TODO(resume): technologies used at NeuroClarity
    caseStudy: "neuroclarity",
  },
  {
    id: "andromeda",
    organization: "Andromeda Logic Corp",
    role: "Backend Developer Intern",
    period: "Three-month internship, completed Aug 2026",
    location: "", // TODO: e.g. "Bengaluru" or "Remote"
    summary:
      "Built backend services and REST APIs in Python and FastAPI for Andromeda Ignite, the company's training academy, integrated with a React.js frontend.",
    highlights: [
      "Developed backend services and REST APIs in Python and FastAPI for application data management.",
      "Integrated SQLAlchemy ORM with SQL databases to model, query and persist application data.",
      "Implemented API error handling and debugged backend issues for full-stack integration with React.js.",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "React.js", "REST APIs"],
    website: "https://andromedalc.com/",
    caseStudy: "andromeda-ignite",
  },
  {
    id: "cit-placement",
    organization: "Cambridge Institute of Technology",
    role: "Student Placement Coordinator",
    period: "", // TODO(resume)
    location: "Bengaluru",
    summary:
      "Coordinate campus placements between recruiters, the placement office and students.",
    highlights: [
      "Coordinated campus placements with the Placement Director and led communication with recruiters.",
      "Organised meetings and prepared placement material, working with students and recruiting teams.",
      "Helped coordinate an off-campus hiring drive with 600+ candidates, recognised with an appreciation from Stratogent.",
    ],
    stack: [],
  },
];

export const projects: Project[] = [
  {
    slug: "neuroinsight",
    title: "NeuroInsight",
    tagline: "Four-class brain tumour classification from MRI with frozen ResNet50 features and an RBF SVM",
    kind: "Research project",
    featured: true,
    overview:
      "NeuroInsight is a research web platform that assigns a 2D brain MRI slice to one of four classes: glioma, meningioma, pituitary tumour or no tumour. Features pooled from three stages of a frozen, ImageNet-pretrained ResNet50 feed an RBF-kernel SVM with calibrated probabilities, served through a Flask application. It was built by a team of four at Cambridge Institute of Technology and written up as a conference paper. It is a research prototype, not a clinical tool.",
    problem:
      "Telling brain tumour types apart on MRI takes specialist experience, and a single slice can be ambiguous: a skull-base meningioma can resemble a pituitary lesion. The public dataset used also contains duplicates, near-identical and mirrored slices, which inflate accuracy when they straddle the training and test splits, and its classes differ in image size and encoding, which a model can learn instead of the tumour.",
    solution:
      "Instead of training a 25-million-parameter network on fewer than 5,000 images, NeuroInsight reuses a frozen ResNet50. Average and max pooling over its conv3, conv4 and conv5 stages give a 7,168-dimensional descriptor, which is standardised and classified by a class-weighted RBF SVM with Platt-scaled probabilities. The dataset was audited for duplicates and conflicting labels and split by duplicate group, and the test split was read once, after the model was frozen. Each prediction shows all four probabilities and a confidence warning level.",
    objectives: [
      "Classify a brain MRI slice into glioma, meningioma, pituitary tumour or no tumour.",
      "Evaluate honestly: remove duplicate leakage and read the test split only once.",
      "Improve meningioma recall, the weakest class of the earlier single-layer model.",
      "Show calibrated probabilities and confidence warnings in a usable web application.",
    ],
    contributions: [
      "Built the AI-powered application for four-class brain tumour classification from MRI scans.",
      "Used frozen ResNet50 features with an RBF SVM classifier, reaching 93.49% test accuracy.",
      "Developed the Flask web app for MRI uploads, predictions, confidence scores and downloadable reports.",
      "Co-authored the conference paper with Ankitha Palled and Soumya Suresh Marennavar, under Prof. Lokesh.",
    ],
    stack: ["Python", "TensorFlow / Keras", "ResNet50", "scikit-learn (RBF SVM)", "OpenCV", "NumPy", "Flask", "SQLAlchemy", "Alembic", "SQLite", "HTML", "CSS", "JavaScript"],
    features: [
      "Four-class MRI classification: glioma, meningioma, pituitary tumour, no tumour.",
      "Audited dataset: 7,200 images checked for duplicates and conflicting labels; 6,968 kept and split 70/15/15 by duplicate group.",
      "Test split locked in code: hash-checked models, logged access, single evaluation run.",
      "Frozen multi-layer ResNet50 features (conv3, conv4, conv5; average and max pooling; 7,168 dimensions).",
      "Class-weighted RBF SVM with Platt-scaled probabilities for all four classes.",
      "Confidence warning levels: no warning, review recommended, low confidence.",
      "Flask application with authentication (email verification, Argon2 hashing, rate-limited sign-in, CSRF protection).",
      "Cases, history and reports exportable as PDF, PNG or JSON; administrator actions audit-logged.",
      "Uploaded MRI images are never stored; the model bundle's SHA-256 hash is verified at start-up.",
    ],
    futureEnhancements: [
      "Remove the image-format shortcut by harmonising image size and encoding across classes.",
      "Keep lesion location through fine-tuning or spatially aware pooling.",
      "Train, test and recalibrate on patient-separated and external data, including other MRI sequences.",
      "Reject inputs that are not brain MRI.",
      "Enable visual explanations (Grad-CAM) only once they pass sanity checks.",
    ],
    results: [
      { label: "Test accuracy (1,045 images)", value: "93.49%" },
      { label: "Macro F1-score", value: "0.933" },
      { label: "Tumour vs no-tumour sensitivity", value: "97.55%" },
      { label: "Specificity", value: "99.26%" },
    ],
    screenshots: [
      {
        src: "/images/projects/neuroinsight-app-screens.webp",
        alt: "NeuroInsight screens: MRI analysis, dashboard, research performance and reports",
        caption: "MRI analysis, dashboard, research-performance page and reports (from the paper; values shown are not test results)",
      },
      {
        src: "/images/projects/neuroinsight-architecture.webp",
        alt: "NeuroInsight web application architecture diagram",
        caption: "Web application architecture: Flask blueprints, inference service, model bundle and database",
      },
    ],
    githubUrl: "https://github.com/Soumya-Hugar05/Brain-tumor-detection-using-deep-learning",
    liveUrl: "",
    diagram: "neuroinsight",
    relatedResearch: true,
    confidentialityNote:
      "NeuroInsight is a research and teaching prototype, not a diagnostic device. Results are retrospective, on one public dataset.",
  },
  {
    slug: "outbox",
    title: "Outbox",
    tagline: "ReachInbox email scheduling and automation platform",
    kind: "Internship assignment",
    featured: true,
    overview:
      "A full-stack email scheduler built as the SDE internship assignment for Outbox Labs, branded ReachInbox. Users sign in with Google, upload a recipient list and schedule a campaign. BullMQ workers on Redis send the emails over SMTP with per-sender hourly limits and a minimum gap between sends, recover after restarts, and post a Slack alert when a limit is hit.",
    problem:
      "Scheduling thousands of emails across several senders means respecting each sender's hourly limit, never sending an email twice, and not losing queued work when a worker or container restarts.",
    solution:
      "PostgreSQL is the source of truth and BullMQ on Redis holds the delayed jobs. Each email is claimed exactly once, a distributed rate limiter moves emails over the hourly limit to the next window instead of dropping them, and the whole stack runs in Docker so a restarted worker picks up where it left off.",
    contributions: [
      "Built the full-stack email scheduler, including an interactive React.js dashboard for scheduled and sent emails.",
      "Developed REST APIs in Node.js and Express.js with Google OAuth authentication.",
      "Automated email delivery with persistent BullMQ and Redis background jobs and retry handling.",
      "Added Slack OAuth integration, Elasticsearch search, and unit, integration, end-to-end, load and restart-recovery tests.",
    ],
    stack: [
      "TypeScript", "Node.js 22", "Express 5", "PostgreSQL", "Prisma", "BullMQ", "Redis", "Nodemailer", "Elasticsearch", "Zod",
      "React 19", "Vite", "Tailwind CSS", "TanStack Query", "Google OAuth", "Slack API", "Docker", "Vitest", "Playwright",
    ],
    features: [
      "Google OAuth 2.0 sign-in with a personalised dashboard.",
      "Multiple independent SMTP senders (Ethereal for testing), each with its own hourly limit.",
      "CSV and TXT recipient upload with address validation and duplicate detection.",
      "Campaign scheduling with a start time, delay between emails and hourly limit.",
      "Persistent jobs in PostgreSQL and Redis that survive worker and container restarts.",
      "Exactly-once processing: each email is claimed by one worker only.",
      "Distributed rate limiting: emails over the limit move to the next window, none are dropped.",
      "Sent view with email preview and delivery tracking, plus full-text search via Elasticsearch.",
      "Slack integration via OAuth: automatic alerts when a sender hits its rate limit.",
      "Admin-only, read-only Bull Board queue dashboard.",
      "Docker Compose setup for the full application.",
    ],
    futureEnhancements: [],
    results: [
      { label: "Emails in the load test", value: "1,000" },
      { label: "Sent exactly once; the other 250 moved to the next hour", value: "750" },
      { label: "Failed or duplicate sends", value: "0" },
      { label: "Load-test checks passed", value: "11 / 11" },
    ],
    resultsNote:
      "Load test: 1,000 emails, 5 senders, hourly limit 150, 3 workers. Other suites: backend unit 58/58, backend integration 50/50, restart recovery 10/10, frontend 44/44, Playwright 8/8.",
    screenshots: [
      { src: "/images/projects/outbox-schedule-campaign.webp", alt: "Compose and schedule a campaign in ReachInbox", caption: "Compose and schedule a campaign" },
      { src: "/images/projects/outbox-scheduled.webp", alt: "Scheduled emails dashboard", caption: "Scheduled emails dashboard" },
      { src: "/images/projects/outbox-senders.webp", alt: "SMTP senders and Slack settings", caption: "SMTP senders and Slack connection" },
      { src: "/images/projects/outbox-rate-limiting.webp", alt: "Rate-limited emails moved to the next window", caption: "Rate limiting: excess emails rescheduled, none dropped" },
      { src: "/images/projects/outbox-slack-alert.webp", alt: "Slack rate-limit alert", caption: "Automatic Slack rate-limit alert" },
      { src: "/images/projects/outbox-test-results.webp", alt: "Test results table from the README", caption: "Test results recorded in the README" },
    ],
    demoVideo: {
      src: "/videos/outbox-demo.mp4",
      poster: "/videos/outbox-demo-poster.jpg",
      caption: "Demo walkthrough (4 min 22 s)",
    },
    githubUrl: "https://github.com/Soumya-Hugar05/reachinbox-email-scheduler", // must be public, or visitors get a 404
    liveUrl: "https://reachinbox.tail8e5a0e.ts.net", // served from Soumya's machine via Tailscale Funnel: only up while it runs
  },
  {
    slug: "andromeda-ignite",
    title: "Andromeda Ignite",
    tagline: "Backend contributions to a training platform",
    kind: "Internship case study",
    overview:
      "Andromeda Ignite is Andromeda Logic Corp's online training academy, offering structured courses from beginner to advanced in areas such as software development, data and AI, cloud and DevOps. During my three-month backend internship I contributed to its API and data layer. The platform itself was built by the wider team; this page describes my part in it.",
    problem:
      "A training platform needs dependable APIs for its users and content, a consistent database layer, and access control so each user only reaches what they are allowed to.",
    solution:
      "I worked on Python and FastAPI backend services, implemented REST endpoints, integrated SQL databases through SQLAlchemy, worked on authentication and authorization, and helped connect the backend to the rest of the application.",
    contributions: [
      "Developed backend features in Python with FastAPI.",
      "Implemented REST API endpoints.",
      "Integrated SQL databases through the SQLAlchemy ORM.",
      "Worked on authentication and authorization.",
      "Integrated backend services with the React.js frontend.",
      "Handled API errors and debugged backend issues.",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite / MySQL", "React.js", "REST APIs"],
    features: [],
    futureEnhancements: [],
    results: [],
    screenshots: [],
    githubUrl: "",
    liveUrl: "https://ignite.andromedalc.com/",
    liveLabel: "Visit Andromeda Ignite",
    companyUrl: "https://andromedalc.com/",
    confidentialityNote:
      "Source code and internal details belong to Andromeda Logic Corp and are not shown here.",
  },
  {
    slug: "neuroclarity",
    title: "NeuroClarity",
    tagline: "Internship case study: healthcare web application",
    kind: "Internship case study",
    overview:
      "NeuroClarity builds an AI-powered healthcare web application. As a software engineer intern I worked on administrative features, audit logging, clinician activity tracking, UI improvements, and testing and debugging, together with clinical and engineering teams.",
    problem:
      "Healthcare software has to be accountable: administrators need to manage the platform, and the organisation needs a reliable record of who did what and when.",
    solution:
      "My work focused on making the application easier to administer and audit, through admin functionality, audit logs and clinician activity tracking, alongside UI improvements and testing.",
    contributions: [
      "Built and improved admin functionality.",
      "Worked on audit logs.",
      "Worked on clinician activity tracking.",
      "Made UI improvements.",
      "Tested and debugged application features.",
      "Collaborated with engineers, neurosurgeons, epileptologists and radiologists on clinical needs and imaging data.",
    ],
    stack: [], // TODO(resume)
    features: [],
    futureEnhancements: [],
    results: [],
    screenshots: [],
    githubUrl: "",
    liveUrl: "",
    confidentialityNote:
      "No proprietary source code, patient information, internal URLs, credentials or confidential company information is shown.",
  },
  {
    slug: "networks-and-security",
    title: "Networks and Security",
    tagline: "MITM, ARP spoofing and RSA encryption concepts",
    kind: "Academic project",
    overview:
      "An academic project on network security fundamentals, covering how man-in-the-middle attacks and ARP spoofing work and how RSA encryption protects data in transit. It won second place in CGEP – Networks and Security.",
    problem:
      "Local networks trust ARP replies by default, which lets an attacker position themselves between two hosts. Understanding the attack is the first step to defending against it.",
    solution:
      "A hands-on project working through the mechanics of MITM attacks and ARP spoofing, and RSA encryption as a way to keep intercepted traffic unreadable.",
    contributions: [], // TODO(resume)
    stack: [], // TODO: tools used, if you want them listed
    features: [
      "Explanation of man-in-the-middle (MITM) attack concepts.",
      "Explanation of ARP spoofing concepts.",
      "RSA encryption.",
      "Network security fundamentals.",
    ],
    futureEnhancements: [],
    results: [{ label: "CGEP – Networks and Security", value: "2nd place" }],
    screenshots: [],
    githubUrl: "",
    liveUrl: "",
  },
];

export const publications: Publication[] = [
  {
    title:
      "NeuroInsight: Four-Class Brain Tumor Classification in MRI Using Frozen Multi-Layer ResNet50 Features and an RBF Support Vector Machine",
    venue:
      "International Conference on Artificial Intelligence, Data Science & Quantum Computing",
    venueShort: "ICAIDSQC",
    status: "", // TODO(resume): "Accepted" / "Presented" / "Published" — only once confirmed
    date: "", // TODO(resume)
    authors: "Prof. Lokesh, Soumya, Ankitha Palled, Soumya Suresh Marennavar",
    abstract:
      "NeuroInsight assigns a 2D brain MRI slice to glioma, meningioma, pituitary tumour or no tumour. Average and max pooling over three stages of a frozen ImageNet ResNet50 give a 7,168-dimensional descriptor, classified by an RBF SVM with Platt-scaled probabilities. After auditing the public 7,200-image dataset for duplicates and conflicting labels and splitting the remaining 6,968 images by duplicate group, the model reached 93.49% accuracy (95% CI 90.80–95.78%) and a macro F1 of 0.933 on the locked 1,045-image test split, against 91.67% and 0.914 for the earlier single-layer model. Tumour-versus-no-tumour sensitivity was 97.55% and specificity 99.26%. The paper also analyses dataset shortcuts, meningioma errors and confidence warnings.",
    doiUrl: "",
    pdfUrl: "",
    projectSlug: "neuroinsight",
  },
];

export const education: Education[] = [
  {
    institution: "Cambridge Institute of Technology",
    degree: "Bachelor of Engineering, Computer Science and Engineering",
    period: "2023 – 2027",
    location: "Bengaluru, Karnataka",
    details: ["CGPA: 8.8", "CIT Merit Award and D K Mohan Merit Award (SGPA 9.00 and 9.45)"],
  },
  {
    institution: "Shri Vidhyaniketan P.U. College",
    degree: "Class XII, PCMB",
    period: "2020 – 2022",
    location: "",
    details: ["94.8%"],
  },
  {
    institution: "Duddupudi English Medium High School, Sindhanur",
    degree: "Class X, CBSE",
    period: "2019 – 2020",
    location: "Sindhanur",
    details: ["77.4%"],
  },
];

export const achievements: Achievement[] = [
  {
    id: "cit-merit",
    title: "CIT Merit Award",
    issuer: "Cambridge Institute of Technology",
    date: "",
    description: "Awarded for academic excellence. Together with the D K Mohan Merit Award, it recognised semester SGPAs of 9.00 and 9.45.",
    certificate: "",
  },
  {
    id: "dk-mohan-merit",
    title: "D K Mohan Merit Award",
    issuer: "",
    date: "",
    description: "Awarded for academic excellence.",
    certificate: "",
  },
  {
    id: "cgep",
    title: "Second place, CGEP – Networks and Security",
    issuer: "",
    date: "",
    description: "Hands-on project on MITM, ARP spoofing and RSA encryption concepts.",
    certificate: "",
  },
  {
    id: "hiring-drive",
    title: "Appreciation for coordinating an off-campus hiring drive",
    issuer: "Stratogent",
    date: "",
    description: "Appreciated for effectively coordinating an off-campus hiring drive with 600+ candidates.",
    certificate: "",
  },
];

export const certifications: Certification[] = [
  {
    id: "andromeda-internship",
    title: "Three-month internship, Project Executive",
    issuer: "Andromeda Logic Corp",
    date: "5 Aug 2026",
    kind: "Internship",
    certificate: "/certificates/andromeda-logic-corp-internship.pdf",
    preview: "/certificates/andromeda-logic-corp-internship.webp",
  },
  {
    id: "skillcraft-internship",
    title: "Prompt Engineering Internship (1 month, 1–31 July 2026)",
    issuer: "SkillCraft Technology",
    date: "1 Aug 2026",
    kind: "Internship",
    credentialId: "SCT/JUL26/2502",
    certificate: "/certificates/skillcraft-prompt-engineering-internship.pdf",
    preview: "/certificates/skillcraft-prompt-engineering-internship.webp",
  },
  {
    id: "infosys-ml-foundation",
    title: "Machine Learning Foundation Certification",
    issuer: "Infosys Springboard",
    date: "20 Apr 2026",
    kind: "Course",
    certificate: "/certificates/infosys-machine-learning-foundation.pdf",
    preview: "/certificates/infosys-machine-learning-foundation.webp",
    verifyUrl: "https://verify.onwingspan.com",
  },
  {
    id: "vtu-social-networks",
    title: "Social Networks (3 credits, Elite Gold)",
    issuer: "VTU Centre for Online Education",
    date: "29 Nov 2025",
    kind: "Course",
    certificate: "/certificates/vtu-social-networks.pdf",
    preview: "/certificates/vtu-social-networks.webp",
  },
  {
    id: "freecodecamp-responsive-web-design",
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    date: "6 Feb 2025",
    kind: "Web Development",
    logo: "freecodecamp",
    certificate: "/certificates/freecodecamp-responsive-web-design.webp",
    preview: "/certificates/freecodecamp-responsive-web-design.webp",
    verifyUrl: "https://freecodecamp.org/certification/fcc52cf095c-262b-4991-89f1-bcedbc84d028/responsive-web-design",
  },
  {
    id: "infosys-java",
    title: "Programming using Java",
    issuer: "Infosys Springboard",
    date: "16 Nov 2024",
    kind: "Course",
    certificate: "/certificates/infosys-programming-using-java.pdf",
    preview: "/certificates/infosys-programming-using-java.webp",
    verifyUrl: "https://verify.onwingspan.com",
  },
  {
    id: "neuroclarity-internship",
    title: "Software Engineer Intern",
    issuer: "NeuroClarity",
    date: "",
    kind: "Internship",
    certificate: "", // TODO(asset): add /certificates/neuroclarity-internship.pdf
  },
];

export const resume: Resume = {
  file: "/resume/soumya-hugar-resume.pdf",
  available: true, // set to false to hide the preview and download buttons
  updated: "",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;
