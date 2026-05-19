import {
  Boxes,
  Cloud,
  GitBranch,
  Server,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Nacef Moula",
  title: "Cloud & DevOps Engineering Student @ ESPRIT",
  bio: "I architect scalable, containerized infrastructure and automate the deployment pipelines that ship it — turning manual ops into reproducible, self-healing systems.",
  email: "nacefmoula@outlook.com",
  phone: "+216 29 899 834",
  location: "Tunisia",
  github: "https://github.com/nacefmoula",
  linkedin: "https://www.linkedin.com/in/nacef-moula-775041192/",
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Tech Stack" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const aboutText = `I'm a 4th-year Software Engineering student at ESPRIT, specializing in Cloud
Computing & DevOps. My focus is the layer most people never see: the cloud
infrastructure, CI/CD pipelines, and system administration that keep modern
applications reliable and fast.

I'm most at home in a Linux terminal — provisioning servers, writing
Infrastructure as Code, and wiring up GitHub Actions so a git push becomes a
production deployment without anyone touching a console. I containerize
services with Docker, orchestrate them on Kubernetes, and obsess over the
details that decide whether a system stays up at 3 a.m.

What drives me is optimization: squeezing latency out of a request path,
hardening an attack surface, and making sure security is designed in rather
than bolted on. I'm seeking a summer internship in DevOps, Cloud, or Backend
Engineering where I can help build infrastructure that scales.`;

export interface SkillGroup {
  label: string;
  command: string;
  icon: LucideIcon;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: "Orchestration & Containers",
    command: "ORCHESTRATION",
    icon: Boxes,
    skills: ["Kubernetes", "Docker", "Docker Compose"],
  },
  {
    label: "Infrastructure & Config",
    command: "INFRA_AS_CODE",
    icon: Server,
    skills: ["Terraform", "Ansible", "OpenStack (Heat)"],
  },
  {
    label: "CI/CD & Automation",
    command: "PIPELINES",
    icon: GitBranch,
    skills: ["GitHub Actions", "Trivy", "Gitleaks", "CodeQL"],
  },
  {
    label: "OS & Cloud",
    command: "PLATFORM",
    icon: Cloud,
    skills: ["Linux (Ubuntu)", "Microsoft Azure", "Cloudflare"],
  },
  {
    label: "Backend & Other",
    command: "STACK",
    icon: Server,
    skills: ["Spring Boot", "Angular", "Kafka", "Redis", "Keycloak"],
  },
];

export interface Project {
  name: string;
  tag: string;
  year: string;
  description: string;
  challenge: string;
  solution: string;
  stack: string[];
  repo: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: "InterviewPrep TN",
    tag: "Hybrid-Cloud Capstone · Microservices",
    year: "2025 – 2026",
    description:
      "A production-grade platform that helps Tunisian graduates rehearse technical interviews — AI mock interviews, voice-graded quizzes, and ML-personalized training paths.",
    challenge:
      "Run a 7-service Spring Boot system plus GPU-hungry AI workloads cost-effectively, with production-grade auth and a fully automated, security-scanned delivery path.",
    solution:
      "Designed a deliberate hybrid topology: Spring services, Keycloak and data stores on an OpenStack-hosted Kubernetes cluster (provisioned via Heat + Ansible), AI services on Azure Container Apps with scale-to-zero GPU, and the Angular SPA on Vercel's CDN. GitHub Actions builds every image and gates merges with CodeQL, Gitleaks, Trivy and kube-linter.",
    stack: [
      "Kubernetes",
      "OpenStack",
      "Ansible",
      "Azure",
      "Spring Boot",
      "Angular",
      "Kafka",
      "Redis",
      "Keycloak",
      "PostgreSQL",
      "GitHub Actions",
    ],
    repo: "https://github.com/nacefmoula/interviewprep-tn",
    featured: true,
  },
  {
    name: "Takwira",
    tag: "Azure Cloud Deployment · Real-Time Platform",
    year: "2025",
    description:
      "A football match-making platform — find players, organize matches, build teams, and get AI-powered lineup suggestions. Built end-to-end during my internship at 9antra.tn.",
    challenge:
      "Take a real-time Angular + Spring Boot application from local development to a secure, portable cloud deployment without rebuilding images per environment.",
    solution:
      "Adopted a security-first network design where only the frontend is publicly reachable over HTTPS while the backend, AI service and database stay on isolated private networks. Packaged everything with Docker Compose, kept it 12-factor so identical images run locally, on a kind/AKS Kubernetes cluster, and on Azure Container Apps with managed Cosmos DB; CI/CD publishes SHA-tagged images to GHCR for traceable rollbacks.",
    stack: [
      "Docker",
      "Kubernetes",
      "Azure",
      "Spring Boot",
      "Angular",
      "MongoDB / Cosmos DB",
      "WebSocket",
      "GitHub Actions",
    ],
    repo: "https://github.com/nacefmoula/takwira-app",
    featured: true,
  },
  {
    name: "Internship Hunter",
    tag: "Automation Pipeline · Reliability Engineering",
    year: "2025",
    description:
      "A CLI tool that automates the internship hunt: it aggregates 9 job boards, deduplicates, ranks matches against a profile, and drafts tailored cover letters — never auto-submitting.",
    challenge:
      "Scrape unreliable third-party sources on a schedule, unattended, without ever clobbering the user's own application state or getting the scraper blocked.",
    solution:
      "Built a modular fetch → dedupe → score → rank → draft pipeline with fail-soft source adapters, idempotent SQLite upserts that preserve user-owned data, and polite scraping (robots.txt, rate limiting, bot-challenge detection). Runs unattended via systemd timers or cron in --no-input mode, covered by 82 offline tests and fully Ruff-linted.",
    stack: [
      "Python",
      "asyncio / httpx",
      "SQLite",
      "systemd / cron",
      "Pytest",
      "Ruff",
      "LLM (Groq / Anthropic)",
    ],
    repo: "https://github.com/nacefmoula/internship-hunter",
  },
];

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  points: string[];
  tech: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Full-Stack Developer Intern",
    org: "9antra.tn — The Bridge",
    period: "Jul 2025 – Sep 2025",
    points: [
      "Built and deployed Takwira, a real-time social platform for football, end-to-end and autonomously.",
      "Designed secure Spring Boot REST APIs with authentication and role management, plus an Angular front-end.",
      "Implemented real-time individual & group messaging over WebSocket and an Ollama-powered chatbot.",
      "Deployed the full application on Microsoft Azure for scalable infrastructure.",
    ],
    tech: ["Spring Boot", "Angular", "WebSocket", "MongoDB", "Azure", "Ollama"],
  },
  {
    role: "Software Engineering — Cloud Computing & DevOps",
    org: "ESPRIT — Private Higher School of Engineering and Technology",
    period: "Sep 2022 – Present",
    points: [
      "Specializing in Cloud Computing & DevOps in the 4th engineering year.",
      "Coursework and projects spanning IaC, Kubernetes, CI/CD, microservices, and system administration.",
    ],
    tech: ["Kubernetes", "Ansible", "OpenStack", "Linux", "CI/CD"],
  },
];
