export const profile = {
  name: "Nacef Moula",
  title: "Cloud, DevOps and full-stack development",
  bio: "I build software that keeps working when things go wrong. Final-year software engineering student at ESPRIT, Tunisia, open to freelance work.",
  email: "nacefmoula@outlook.com",
  phone: "+216 29 899 834",
  github: "https://github.com/nacefmoula",
  linkedin: "https://www.linkedin.com/in/nacef-moula-775041192/",
};

/** The three stories told in full. The order is the order of the page. */
export const stories = [
  { id: "janus", name: "Janus", event: "Networks drop.", color: "#2a63ff" },
  { id: "convoi", name: "Convoi", event: "People press twice.", color: "#f6b400" },
  { id: "nomad-lab", name: "Nomad Lab", event: "Machines die.", color: "#00a88f" },
];

export const facts = {
  janus: [
    { title: "The phone can decide", text: "It keeps the last list of blocked cards it received, so a stolen card is refused even in a tunnel." },
    { title: "Nothing is lost, nothing counts twice", text: "Checks wait on the phone and leave when the network returns. Sending one again changes nothing." },
    { title: "More than 2,300 automated tests", text: "They run on each change, from the business rules to the two Android apps. The card hardware is simulated; the API, database and certificates are real." },
  ],
  convoi: [
    { title: "One number per action", text: "Payments, invoices, breakdowns and expenses work the same way: a second send never creates a second record." },
    { title: "Drivers keep their privacy", text: "They are followed only while on duty, from the phone that started it, and positions are deleted after 60 days." },
    { title: "Updates can be undone", text: "The database is saved first. If the new version does not start, the previous one comes back." },
  ],
  nomad: [
    { title: "Rebuilt from code", text: "Terraform creates the seven machines and Ansible configures them. Nothing is set up by hand." },
    { title: "No password in the code", text: "Vault gives each service its secrets when it starts." },
    { title: "Watched all the time", text: "Prometheus, Loki and Grafana show what the machines and the applications are doing." },
  ],
};

export const others = [
  {
    id: "interviewprep",
    name: "InterviewPrep TN",
    tag: "Team project of five",
    text: "Practice for technical interviews: spoken mock interviews, graded quizzes and training paths. Seven Spring Boot services and one Python AI service, scripted for Kubernetes on OpenStack.",
    repo: "https://github.com/nacefmoula/interviewprep-tn",
    color: "#6a35d9",
  },
  {
    id: "takwira",
    name: "Takwira",
    tag: "Internship at 9antra.tn",
    text: "Find players, build teams, organize football matches and chat live. The same images run on a laptop, on Kubernetes and on Azure, and only the website can be reached from outside.",
    repo: "https://github.com/nacefmoula/takwira-app",
    color: "#0b7f3c",
  },
  {
    id: "internship-hunter",
    name: "Internship Hunter",
    tag: "Command-line tool",
    text: "Eight job sources in, one ranked shortlist out, with a draft cover letter. One broken source never stops the others, and it never applies on its own.",
    repo: "https://github.com/nacefmoula/internship-hunter",
    color: "#c93a12",
  },
];

export const services = [
  { title: "Build your application", text: "The API, the website and the mobile app, from the first screen to the day it goes live.", tools: "NestJS, Spring Boot, .NET, React, Angular, Flutter, PostgreSQL" },
  { title: "Automate your delivery", text: "Tests, security checks and releases on every change, and a way back when something goes wrong.", tools: "GitHub Actions, Docker, Trivy, Gitleaks, CodeQL" },
  { title: "Set up your servers", text: "Machines described in code, containers, monitoring, and backups that have been restored for real.", tools: "Terraform, Ansible, Nomad, Kubernetes, Vault, Azure, Grafana" },
];

export const journey = [
  { when: "2022", what: "ESPRIT", text: "Software engineering, then cloud computing and DevOps." },
  { when: "Summer 2025", what: "9antra.tn", text: "Full-stack internship. I built Takwira and deployed it on Azure." },
  { when: "2026", what: "Janus", text: "Graduation project, in my final year." },
  { when: "Next stop", what: "Your project", text: "Freelance work, remotely, in English or French." },
];
