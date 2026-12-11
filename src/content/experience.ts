import type { ExperienceItem } from "./types";

/**
 * Professional employment only. Independent projects live in projects.ts.
 * Source of truth: resume (Madhav_Reddy_Capgemini_Python_Final, Dec 2026).
 * Phrasing is deliberately scoped to contributions on existing systems.
 */
export const experience: ExperienceItem[] = [
  {
    company: "Gap Inc.",
    role: "Full Stack Engineer",
    employmentType: "Contract",
    period: "Nov 2024 – Present",
    summary:
      "Python backend services, REST APIs and microservices behind Gap’s enterprise retail workflows (catalog, inventory, pricing and orders), working with architects, QA and DevOps in an Agile/Scrum team.",
    highlights: [
      "Enhance and maintain Python-based backend services and REST APIs supporting enterprise retail business workflows.",
      "Update Node.js/Express REST APIs for catalog, inventory, pricing and orders; optimize SQL joins, indexes and stored procedures across PostgreSQL, MySQL and SQL Server.",
      "Integrate Python services with PostgreSQL and existing microservices, improving JSON request/response handling, input validation and exception handling.",
      "Write automated unit and integration tests with Python and pytest; support code reviews, Jenkins CI/CD builds and Docker releases.",
      "Debug Python applications and resolve API integration failures and data inconsistencies using application logs and root-cause analysis.",
      "Develop Python utility scripts for data validation, batch processing and operational automation, streamlining recurring support tasks.",
      "Maintain React/TypeScript components and authentication and authorization workflows.",
    ],
    stack: ["Python", "pytest", "Node.js", "Express", "PostgreSQL", "MySQL", "SQL Server", "React", "TypeScript", "Jenkins", "Docker"],
  },
  {
    company: "Grafikos",
    role: "Frontend Developer",
    period: "Aug 2022 – Aug 2024",
    location: "Chennai, India",
    summary:
      "Built Node.js/Express REST endpoints and React/TypeScript features across 10+ client-facing web applications, plus Python automation for release preparation.",
    highlights: [
      "Built Node.js/Express REST endpoints and React/TypeScript features across 10+ client-facing web applications.",
      "Developed Python automation scripts for asset optimization and batch processing, using internal REST APIs to streamline repeatable client release preparation.",
      "Integrated backend REST APIs and JSON data contracts with client-facing web applications, handling API errors and asynchronous data fetching.",
      "Resolved 50+ production defects through API troubleshooting, root-cause analysis, debugging and regression testing.",
      "Wrote unit, integration and end-to-end tests; took part in Git-based code reviews, Agile delivery and release coordination.",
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
