import type { ExperienceItem } from "./types";

/**
 * Professional employment only. Independent projects live in projects.ts.
 * Source of truth: resume (Madhav_Reddy_Achyuraa_Updated_Resume, Dec 2026).
 * Phrasing is deliberately scoped to contributions on existing systems.
 */
export const experience: ExperienceItem[] = [
  {
    company: "Gap Inc.",
    role: "Full Stack Engineer",
    employmentType: "Contract",
    period: "Nov 2024 – Present",
    summary:
      "React/TypeScript retail applications, Node.js/Express and Python services, and contributions to an LLM-powered customer-support assistant behind Gap’s catalog, inventory, pricing and order workflows, working with architects, QA, business analysts and DevOps in an Agile/Scrum team.",
    highlights: [
      "Enhance existing React/TypeScript retail applications and Node.js/Express REST APIs for catalog, inventory, pricing and order processing workflows.",
      "Maintain Python backend services and PostgreSQL integrations; develop utility scripts for data validation, batch processing and operational automation.",
      "Refine frontend-backend and third-party API integrations, improving request/response handling, input validation, exception handling, authentication and RBAC.",
      "Optimize SQL queries, joins, indexes and stored procedures across PostgreSQL, MySQL and SQL Server; support MongoDB workflows.",
      "Contribute to enhancements of an LLM-powered customer-support assistant using RAG, document ingestion, chunking, embeddings and Pinecone retrieval.",
      "Support multi-stage LLM workflows for query processing, vector search, response generation and human-in-the-loop escalation.",
      "Troubleshoot application, API and database issues using logs and root-cause analysis; contribute to unit/integration testing, code reviews and CI/CD releases.",
      "Collaborate with architects, QA, business analysts and DevOps teams in Agile/Scrum delivery, Jenkins builds and Docker releases.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "Python", "PostgreSQL", "MySQL", "SQL Server", "MongoDB", "RAG", "Pinecone", "Jenkins", "Docker"],
  },
  {
    company: "Grafikos",
    role: "Frontend Developer",
    period: "Aug 2022 – Aug 2024",
    location: "Chennai, India",
    summary:
      "Delivered React/TypeScript features and Node.js REST services across 10+ client-facing applications, with hands-on testing, defect triage and Python release automation.",
    highlights: [
      "Triaged and resolved 50+ production defects through API troubleshooting, debugging, root-cause analysis and post-fix regression testing.",
      "Developed and executed unit, integration and end-to-end test cases for UI and REST APIs, including happy-path, error and edge-case scenarios.",
      "Delivered React/TypeScript features and Node.js REST services across 10+ client-facing applications; documented APIs and supported system integration.",
      "Automated asset optimization, batch processing and release preparation using Python scripts and internal REST APIs.",
      "Participated in defect triage, code reviews and release coordination; clarified requirements with product managers, designers and stakeholders.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "Python", "REST APIs", "Git"],
  },
];

/** Resume summary facts shown in the recruiter snapshot. */
export const careerFacts = [
  { value: "4+ yrs", label: "professional software engineering experience" },
  { value: "10+", label: "client-facing web applications delivered" },
  { value: "50+", label: "production defects resolved" },
];
