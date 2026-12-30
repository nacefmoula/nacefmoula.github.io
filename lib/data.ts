import {
  Boxes,
  Cloud,
  GitBranch,
  Server,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Nacef Moula",
  title: "Cloud, DevOps and full-stack development",
  bio: "Final-year software engineering student at ESPRIT, Tunisia. I am building Janus as my graduation project, and I am open to freelance work.",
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

export const aboutText = `I am in my final year of software engineering at ESPRIT, specializing in cloud
computing and DevOps. My graduation project is Janus, a ticketing platform for
a public transport network.

I build applications end to end: the API, the website, the mobile app, and the
delivery chain that tests and releases them. I also set up what they run on:
servers described in code, containers, monitoring and backups.

I am open to freelance work, remotely, in English or French. Write to me with a
few lines about what you need.`;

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
    skills: ["Kubernetes", "Nomad", "Docker", "Docker Compose"],
  },
  {
    label: "Infrastructure & Config",
    command: "INFRA_AS_CODE",
    icon: Server,
    skills: ["Terraform", "Ansible", "Vault", "Consul", "OpenStack (Heat)"],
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
    label: "Applications",
    command: "STACK",
    icon: Server,
    skills: ["Spring Boot", "NestJS", ".NET", "Angular", "React", "Flutter", "PostgreSQL", "Kafka"],
  },
];

export interface Project {
  name: string;
  tag: string;
  year: string;
  description: string;
  challenge: string;
  solution: string;
  /** Card shown above the text, in /public/projects. */
  image: string;
  stack: string[];
  /** Missing when the code is not public. */
  repo?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: "Janus",
    tag: "Graduation project",
    year: "2026",
    image: "janus.svg",
    description:
      "Ticketing for a public transport network: contactless cards, passes sold at the counter, ticket checks and accounting. The demo covers Greater Tunis: metro, TGM and buses.",
    challenge:
      "Keep checking tickets when the network is down, and make every sale impossible to change without a trace.",
    solution:
      "Terminals apply the rules on their own and send their data later. Each sale is signed and chained to the previous one. More than 2,300 automated tests, mutual TLS for terminals and signed releases. The card hardware is simulated; the API, database and certificates are real.",
    stack: [".NET 10", "Angular", "PostgreSQL", "Flutter", "Docker", "Prometheus", "GitHub Actions"],
    repo: "https://github.com/nacefmoula/janus",
    featured: true,
  },
  {
    name: "Convoi",
    tag: "Freight management, built for a trucking company",
    year: "2026",
    image: "convoi.svg",
    description:
      "One place to run a trucking company: transports, live map, drivers, trucks, delivery notes, quotes and invoices, with an Android app for drivers. The public version has no company name and only made-up data.",
    challenge:
      "Give the office a live view of each truck while respecting drivers, who are followed only while on duty and must reach help even without a network.",
    solution:
      "A NestJS API with rights checked on every route, a React website for the office and a Flutter app that keeps its data on the phone and sends it when the network returns. Every change is written to an audit log.",
    stack: ["NestJS", "React", "Flutter", "PostgreSQL", "Prisma", "Docker", "GitHub Actions"],
    repo: "https://github.com/nacefmoula/convoi",
    featured: true,
  },
  {
    name: "Cloud Platform Nomad Lab",
    tag: "Infrastructure",
    year: "2026",
    image: "nomad-lab.svg",
    description:
      "A private cloud on seven virtual machines, created from code and without any cloud provider.",
    challenge:
      "Run applications, databases, secrets and monitoring on local machines, and be able to rebuild all of it.",
    solution:
      "Terraform creates the machines, Ansible configures them and Nomad runs the applications. A three-node control plane is kept apart from the machines that run the applications. Vault holds the secrets, and Grafana shows metrics and logs.",
    stack: ["Nomad", "Consul", "Vault", "Terraform", "Ansible", "Traefik", "Grafana"],
    repo: "https://github.com/nacefmoula/cloud-platform-nomad-lab",
    featured: true,
  },
  {
    name: "InterviewPrep TN",
    tag: "Team project of five, cloud specialization",
    year: "2025 – 2026",
    image: "interviewprep.svg",
    description:
      "Practice for technical interviews: spoken mock interviews, graded quizzes and training paths.",
    challenge:
      "Run seven services plus AI workloads at a reasonable cost, with one sign-on for everything.",
    solution:
      "Seven Spring Boot services and one Python AI service behind Keycloak. The deployment is scripted for Kubernetes on OpenStack, with the AI services on Azure. GitHub Actions tests the code and scans it for secrets and known flaws.",
    stack: ["Spring Boot", "Angular", "Kafka", "Keycloak", "Kubernetes", "OpenStack", "Azure"],
    repo: "https://github.com/nacefmoula/interviewprep-tn",
  },
  {
    name: "Takwira",
    tag: "Internship project",
    year: "2025",
    image: "takwira.svg",
    description:
      "Find players, build teams, organize football matches and chat in real time.",
    challenge:
      "Take the application from a laptop to the cloud without rebuilding it for each environment.",
    solution:
      "The same images run locally, on Kubernetes and on Azure Container Apps. Only the website is reachable from outside; the API and the database stay on a private network.",
    stack: ["Spring Boot", "Angular", "MongoDB", "WebSocket", "Docker", "Azure"],
    repo: "https://github.com/nacefmoula/takwira-app",
  },
  {
    name: "Internship Hunter",
    tag: "Command-line tool",
    year: "2026",
    image: "internship-hunter.svg",
    description:
      "Reads eight job sources, removes duplicates, ranks the offers against a profile and drafts a cover letter. It never applies on its own.",
    challenge:
      "Read unreliable sites every day without losing your own notes or getting blocked.",
    solution:
      "One broken source never stops the others, requests are spaced out, and your notes are kept from one run to the next. 82 tests, all runnable offline.",
    stack: ["Python", "asyncio", "SQLite", "Pytest"],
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
      "Specializing in Cloud Computing & DevOps in the final engineering year, with Janus as graduation project.",
      "Coursework and projects spanning IaC, Kubernetes, CI/CD, microservices, and system administration.",
    ],
    tech: ["Kubernetes", "Ansible", "OpenStack", "Linux", "CI/CD"],
  },
];
