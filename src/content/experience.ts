import type { ExperienceItem } from "./types";

/**
 * Professional employment only. Independent projects live in projects.ts.
 * Source of truth: resume (Madhav_Reddy_Deloitte_Resume_Portfolio, Dec 2026).
 * Phrasing is deliberately scoped to contributions on existing systems.
 */
export const experience: ExperienceItem[] = [
  {
    company: "Gap Inc.",
    role: "Full Stack Engineer",
    employmentType: "Contract",
    period: "Nov 2024 – Present",
    summary:
      "Full-stack work on Gap’s existing retail web applications and Node.js services (catalog, inventory, pricing and orders), plus contributions to an LLM-powered customer-support assistant, alongside architects, QA and DevOps in an Agile team.",
    highlights: [
      "Enhance responsive React/TypeScript retail UIs and update reusable components and shared front-end modules.",
      "Update existing Node.js/Express REST APIs and event-oriented services for product catalog, inventory, pricing and order processing.",
      "Refine front-end, backend and third-party API integrations, resolving data-exchange issues in cart, checkout and order-tracking flows.",
      "Optimize SQL queries, indexes and stored procedures in PostgreSQL, MySQL and SQL Server; support MongoDB document workflows.",
      "Improve server-side validation, error handling, authentication, authorization and role-based access control.",
      "Contribute to enhancements of an LLM-powered customer-support assistant that uses retrieval-augmented generation (RAG) for FAQ resolution and self-service.",
      "Work on document ingestion, chunking, vector embeddings and Pinecone retrieval that ground the assistant’s answers in knowledge-base passages.",
      "Support its multi-stage workflow: query processing, vector search, response generation and human-in-the-loop escalation for unresolved inquiries.",
      "Troubleshoot production issues from logs, write unit and integration tests, and support Jenkins/Docker CI/CD releases.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Jenkins", "Docker", "RAG", "Pinecone"],
  },
  {
    company: "Grafikos",
    role: "Frontend Developer",
    period: "Aug 2022 – Aug 2024",
    location: "Chennai, India",
    summary:
      "Built customer-facing single-page applications for client projects, from reusable React components to the Node.js/Express endpoints behind them.",
    highlights: [
      "Built SPAs with React, TypeScript and JavaScript and reusable, responsive UI components.",
      "Integrated REST APIs with Axios, handling async loading and error states, with React error boundaries for render failures.",
      "Built and documented Node.js/Express REST endpoints supporting React front ends and third-party integrations.",
      "Resolved 50+ production defects through API troubleshooting, root-cause analysis and regression testing.",
      "Worked with product managers, designers and stakeholders on requirements, contributing to roughly 30% fewer client revision cycles.",
      "Automated asset optimization and batch-processing tasks with Python scripts to simplify release preparation.",
    ],
    stack: ["React", "TypeScript", "JavaScript", "Node.js", "Express", "Axios", "Python", "Git"],
  },
];

/** Resume summary facts shown in the recruiter snapshot. */
export const careerFacts = [
  { value: "4+ yrs", label: "professional full-stack experience" },
  { value: "10+", label: "production web applications delivered" },
  { value: "50+", label: "production defects resolved" },
];
