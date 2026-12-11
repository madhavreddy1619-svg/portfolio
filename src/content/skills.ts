import type { SkillGroup } from "./types";

/**
 * Evidence types:
 *  - project: used in a public repository (links to the case study)
 *  - work:    named in a confirmed professional role
 *  - reported: self-reported, not on the resume or in public code. Avoid; prefer `learning`.
 */
const p = (slug: string) => ({ type: "project" as const, slug });
const w = (company: string) => ({ type: "work" as const, company });

export const skillGroups: SkillGroup[] = [
  {
    domain: "Python & Backend Engineering",
    summary: "Python services, typed REST APIs, microservices and asynchronous processing.",
    skills: [
      { name: "Python", evidence: [w("Gap Inc."), w("Grafikos"), p("smart-search"), p("loan-eligibility-scoring-api"), p("realtime-notification-service"), p("photo-video-sharing-api")] },
      { name: "FastAPI", evidence: [p("smart-search"), p("loan-eligibility-scoring-api"), p("realtime-notification-service"), p("photo-video-sharing-api")] },
      { name: "Pydantic", evidence: [p("smart-search"), p("loan-eligibility-scoring-api")] },
      { name: "Node.js", evidence: [w("Gap Inc."), w("Grafikos"), p("realtime-notification-service")] },
      { name: "Express.js", evidence: [w("Gap Inc."), w("Grafikos"), p("realtime-notification-service")] },
      { name: "REST APIs", evidence: [w("Gap Inc."), w("Grafikos"), p("smart-search")] },
      { name: "Event-driven architecture", evidence: [p("realtime-notification-service")] },
      { name: "Microservices", evidence: [w("Gap Inc.")] },
      { name: "JSON contracts & API validation", evidence: [w("Gap Inc."), w("Grafikos"), p("loan-eligibility-scoring-api")] },
      { name: "Python automation & data processing scripts", evidence: [w("Gap Inc."), w("Grafikos")] },
      { name: "Auth & RBAC", evidence: [w("Gap Inc.")] },
    ],
  },
  {
    domain: "Generative AI & LLM Engineering",
    summary: "Putting models behind contracts: structured outputs, validation, failover and measurement.",
    skills: [
      { name: "OpenAI API (Responses)", evidence: [p("smart-search")] },
      { name: "Claude API (Messages)", evidence: [p("smart-search")] },
      { name: "Structured outputs / JSON Schema", evidence: [p("smart-search")] },
      { name: "Provider failover", evidence: [p("smart-search")] },
      { name: "Model evaluation (accuracy, latency, cost)", evidence: [p("smart-search")] },
      { name: "Prompt-injection guardrails", evidence: [p("smart-search")] },
      { name: "Prompt engineering", evidence: [p("smart-search")] },
      { name: "Rule + LLM hybrid routing", evidence: [p("smart-search")] },
      { name: "Natural-language search, query normalization & intent classification", evidence: [p("smart-search")] },
      { name: "Retrieval-augmented generation (RAG)", evidence: [w("Gap Inc.")] },
      { name: "Vector embeddings & Pinecone retrieval", evidence: [w("Gap Inc.")] },
    ],
  },
  {
    domain: "Frontend Engineering",
    summary: "Component-based UIs wired to real APIs.",
    skills: [
      { name: "React", evidence: [w("Gap Inc."), w("Grafikos"), p("smart-search")] },
      { name: "TypeScript", evidence: [w("Gap Inc."), w("Grafikos")] },
      { name: "JavaScript", evidence: [w("Gap Inc."), w("Grafikos"), p("smart-search")] },
      { name: "HTML & CSS", evidence: [w("Grafikos"), p("photo-video-sharing-api")] },
      { name: "Vite", evidence: [p("smart-search")] },
      { name: "Jinja2 templates", evidence: [p("photo-video-sharing-api")] },
      { name: "Axios, error boundaries", evidence: [w("Grafikos")] },
    ],
  },
  {
    domain: "Databases & Messaging",
    summary: "Relational modelling, constraints that enforce correctness, and streams.",
    skills: [
      { name: "PostgreSQL", evidence: [w("Gap Inc."), p("smart-search"), p("loan-eligibility-scoring-api"), p("realtime-notification-service")] },
      { name: "SQLAlchemy", evidence: [p("smart-search"), p("loan-eligibility-scoring-api")] },
      { name: "Redis Streams", evidence: [p("realtime-notification-service")] },
      { name: "Supabase (Postgres + Storage)", evidence: [p("loan-eligibility-scoring-api"), p("photo-video-sharing-api")] },
      { name: "MySQL", evidence: [w("Gap Inc.")] },
      { name: "SQL Server", evidence: [w("Gap Inc.")] },
      { name: "Query optimization, indexes, stored procedures", evidence: [w("Gap Inc.")] },
      { name: "MongoDB", evidence: [w("Gap Inc.")] },
      { name: "Schema design", evidence: [p("loan-eligibility-scoring-api"), p("realtime-notification-service")] },
    ],
  },
  {
    domain: "Machine Learning",
    summary: "Training and serving classical models with reproducible preprocessing.",
    skills: [
      { name: "scikit-learn", evidence: [p("loan-eligibility-scoring-api")] },
      { name: "Pandas", evidence: [p("loan-eligibility-scoring-api")] },
      { name: "NumPy", evidence: [p("loan-eligibility-scoring-api")] },
      { name: "Model inference / serving", evidence: [p("loan-eligibility-scoring-api")] },
    ],
  },
  {
    domain: "Cloud, DevOps & Testing",
    summary: "Containerized, tested with pytest, shipped through CI/CD.",
    skills: [
      { name: "Docker & Docker Compose", evidence: [w("Gap Inc."), p("loan-eligibility-scoring-api"), p("realtime-notification-service")] },
      { name: "AWS EC2", evidence: [p("loan-eligibility-scoring-api")] },
      { name: "Nginx", evidence: [p("smart-search")] },
      { name: "Git & GitHub", evidence: [w("Gap Inc."), w("Grafikos"), p("smart-search")] },
      { name: "API testing & test automation", evidence: [w("Gap Inc."), w("Grafikos"), p("loan-eligibility-scoring-api")] },
      { name: "Agile/Scrum", evidence: [w("Gap Inc."), w("Grafikos")] },
      { name: "pytest", evidence: [w("Gap Inc."), p("loan-eligibility-scoring-api")] },
      { name: "Debugging, root-cause analysis & production support", evidence: [w("Gap Inc."), w("Grafikos")] },
      { name: "Unit & integration testing", evidence: [w("Gap Inc."), w("Grafikos"), p("loan-eligibility-scoring-api"), p("smart-search")] },
      { name: "OpenAPI / Swagger", evidence: [p("smart-search"), p("loan-eligibility-scoring-api")] },
      { name: "CI/CD with Jenkins", evidence: [w("Gap Inc.")] },
    ],
  },
];

/** Technologies you are actively learning. Only list what you'd be comfortable discussing as "learning". */
export const learning: string[] = ["Amazon Bedrock"];
