export const profile = {
  name: "Nacef Moula",
  title: "Cloud, DevOps and full-stack development",
  bio: "Final-year software engineering student at ESPRIT, Tunisia. I am building Janus as my graduation project, and I am open to freelance work.",
  email: "nacefmoula@outlook.com",
  phone: "+216 29 899 834",
  github: "https://github.com/nacefmoula",
  linkedin: "https://www.linkedin.com/in/nacef-moula-775041192/",
};

export interface Project {
  id: string;
  name: string;
  tag: string;
  summary: string;
  problem: string;
  built: string;
  stack: string[];
  repo: string;
  /** Line on the map, then background and text of the panel. */
  line: string;
  color: string;
  ink?: string;
}

export const projects: Project[] = [
  {
    id: "janus",
    name: "Janus",
    tag: "Graduation project",
    summary:
      "Ticketing for a public transport network: contactless cards, passes, ticket checks and accounting.",
    problem:
      "Tickets must be checked even when the network is down, and nobody should be able to change a sale without a trace.",
    built:
      "Terminals apply the rules on their own and send their data later. Each sale is signed and chained to the previous one. More than 2,300 automated tests. The card hardware is simulated; the API, database and certificates are real.",
    stack: [".NET", "Angular", "PostgreSQL", "Flutter", "Docker", "Prometheus"],
    repo: "https://github.com/nacefmoula/janus",
    line: "#2A63FF",
    color: "#1546D8",
  },
  {
    id: "convoi",
    name: "Convoi",
    tag: "Built for a trucking company",
    summary:
      "One place to run a trucking company: transports, live map, drivers, invoices, and an Android app for the road.",
    problem:
      "The office needs to see each truck. Drivers need privacy off duty, and help that arrives even without a network.",
    built:
      "Drivers are followed only while on duty. An emergency call is kept on the phone and sent again until the office has it. Six roles, with rights checked on every request. This public version has no company name and only made-up data.",
    stack: ["NestJS", "React", "Flutter", "PostgreSQL", "Docker", "GitHub Actions"],
    repo: "https://github.com/nacefmoula/convoi",
    line: "#F6B400",
    color: "#FFC52E",
    ink: "#101B33",
  },
  {
    id: "nomad-lab",
    name: "Nomad Lab",
    tag: "Infrastructure",
    summary:
      "A private cloud on seven virtual machines, created from code and without any cloud provider.",
    problem:
      "Applications, databases, secrets and monitoring on local machines, and all of it must be easy to rebuild.",
    built:
      "Terraform creates the machines, Ansible configures them and Nomad runs the applications. Three machines keep control, separate from those that do the work. Vault holds the secrets, and Grafana shows metrics and logs.",
    stack: ["Nomad", "Consul", "Vault", "Terraform", "Ansible", "Grafana"],
    repo: "https://github.com/nacefmoula/cloud-platform-nomad-lab",
    line: "#00A88F",
    color: "#00756A",
  },
  {
    id: "interviewprep",
    name: "InterviewPrep TN",
    tag: "Team project of five",
    summary:
      "Practice for technical interviews: spoken mock interviews, graded quizzes and training paths.",
    problem:
      "Seven services and AI workloads, one sign-on for everything, and a student budget.",
    built:
      "Seven Spring Boot services and one Python AI service. The deployment is scripted for Kubernetes on OpenStack, with the AI services on Azure. Each change is tested and scanned for secrets and known flaws.",
    stack: ["Spring Boot", "Angular", "Kafka", "Keycloak", "Kubernetes", "OpenStack"],
    repo: "https://github.com/nacefmoula/interviewprep-tn",
    line: "#8A4DFF",
    color: "#6A35D9",
  },
  {
    id: "takwira",
    name: "Takwira",
    tag: "Internship at 9antra.tn",
    summary:
      "Find players, build teams, organize football matches and chat live.",
    problem:
      "Take the application from a laptop to the cloud without rebuilding it for each environment.",
    built:
      "The same images run locally, on Kubernetes and on Azure. Only the website can be reached from outside; the API and the database stay on a private network.",
    stack: ["Spring Boot", "Angular", "MongoDB", "WebSocket", "Docker", "Azure"],
    repo: "https://github.com/nacefmoula/takwira-app",
    line: "#17A34A",
    color: "#0B7F3C",
  },
  {
    id: "internship-hunter",
    name: "Internship Hunter",
    tag: "Command-line tool",
    summary:
      "Eight job sources in, one ranked shortlist out, with a draft cover letter.",
    problem:
      "The same offer appears everywhere, most offers do not fit, and the sites break without warning.",
    built:
      "It removes duplicates and ranks offers against a profile. One broken source never stops the others, and it never applies on its own. 82 tests, all runnable offline.",
    stack: ["Python", "asyncio", "SQLite", "Pytest"],
    repo: "https://github.com/nacefmoula/internship-hunter",
    line: "#F0522B",
    color: "#C93A12",
  },
];

export const services = [
  {
    title: "Build your application",
    text: "The API, the website and the mobile app, from the first screen to the day it goes live.",
  },
  {
    title: "Automate your delivery",
    text: "Tests, security checks and releases on every change, and a way back when something goes wrong.",
  },
  {
    title: "Set up your servers",
    text: "Machines described in code, containers, monitoring, and backups that have been restored for real.",
  },
];

export const tools = [
  { name: "Applications", list: "Spring Boot, NestJS, .NET, Angular, React, Flutter" },
  { name: "Data", list: "PostgreSQL, MongoDB, Redis, Kafka" },
  { name: "Infrastructure", list: "Docker, Kubernetes, Nomad, Terraform, Ansible, Vault" },
  { name: "Cloud and delivery", list: "Azure, OpenStack, GitHub Actions, Prometheus, Grafana" },
];

export const journey = [
  { when: "2022", what: "ESPRIT", text: "Software engineering, then cloud computing and DevOps." },
  { when: "Summer 2025", what: "9antra.tn", text: "Full-stack internship. I built Takwira and deployed it on Azure." },
  { when: "2026", what: "Janus", text: "Graduation project, in my final year." },
  { when: "Next stop", what: "Your project", text: "Freelance work, remotely, in English or French." },
];
