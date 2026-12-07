import type { ExperienceItem } from "./types";

/**
 * Professional employment only. Independent projects live in projects.ts.
 * Source of truth: resume (Madhav_Reddy_Full_Stack_Engineer, Dec 2026).
 * Phrasing is deliberately scoped to contributions on existing systems.
 */
export const experience: ExperienceItem[] = [
  {
    company: "Gap Inc.",
    role: "Full Stack Engineer",
    employmentType: "Contract",
    period: "Nov 2024 – Present",
    summary:
      "Full-stack work on Gap’s existing retail web applications and Node.js services: catalog, inventory, pricing, orders and customer workflows, alongside architects, QA and DevOps in an Agile team.",
    highlights: [
      "Build and maintain responsive React/TypeScript retail UIs, including reusable components and shared front-end modules.",
      "Develop Node.js/Express REST APIs and event-oriented services for product catalog, inventory, pricing, order processing and customer management.",
      "Integrate React front ends with backend and third-party APIs across cart, checkout and order-tracking flows, managing request/response contracts.",
      "Write and tune SQL schemas, queries, indexes and stored procedures in PostgreSQL, MySQL and SQL Server; use MongoDB for document data.",
      "Implement server-side validation, error handling, authentication, authorization and role-based access control.",
      "Troubleshoot production incidents from logs, write unit and integration tests, and support Jenkins/Docker CI/CD releases.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "MySQL", "SQL Server", "MongoDB", "Jenkins", "Docker"],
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
