/**
 * Content model for the portfolio.
 * Every user-facing fact lives in src/content so it can be edited without touching components.
 * Rule: never add a claim here that is not backed by the resume, LinkedIn, a public repository,
 * or something Madhav has explicitly confirmed.
 */

export type Link = { label: string; href: string };

export type SiteConfig = {
  name: string;
  shortName: string;
  initials: string;
  headline: string;
  positioning: string;
  intro: string;
  location: string;
  targetRoles: string[];
  /** Public site URL. Comes from NEXT_PUBLIC_SITE_URL so preview deploys stay correct. */
  url: string;
  github: string;
  /** null until the real LinkedIn URL is provided. Every LinkedIn button hides itself while null. */
  linkedin: string | null;
  /** null until a public contact email is confirmed. */
  email: string | null;
  /** Path under /public, e.g. "/resume/Madhav-Reddy-Gundaram-Resume.pdf". null hides resume buttons. */
  resume: string | null;
  description: string;
  keywords: string[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  employmentType?: string;
  /** e.g. "Jan 2025 – Present". Leave undefined until confirmed from the resume. */
  period?: string;
  location?: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type Metric = { label: string; value: string; note?: string };

export type DiagramNode = {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w?: number;
  kind?: "client" | "service" | "ai" | "data" | "queue" | "guard";
};

export type DiagramStep = {
  from: string;
  to: string;
  title: string;
  detail: string;
  /** Optional code reference, e.g. "app/services/ai_intent_service.py" */
  ref?: string;
};

export type Diagram = {
  id: string;
  title: string;
  caption: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  steps: DiagramStep[];
};

export type CaseSection = {
  id: string;
  title: string;
  /** Short paragraphs. Keep each under ~60 words. */
  body?: string[];
  bullets?: string[];
  /** Two-column "decision → reason" rows */
  decisions?: { choice: string; reason: string }[];
  code?: { lang: string; caption: string; source: string; ref?: string };
};

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  kind: "Flagship" | "Featured";
  /** One sentence a recruiter can read in five seconds. */
  valueProp: string;
  repo: string;
  /** Branch that code references link to. */
  codeBranch: string;
  /** Only set if a live demo genuinely exists and is reachable. */
  live?: string;
  /** Branch the case study describes, when it is not the default branch. */
  branchNote?: string;
  status: string;
  disclaimer?: string;
  stack: string[];
  highlights: string[];
  metrics?: Metric[];
  diagrams: Diagram[];
  sections: CaseSection[];
  /** Interactive widgets rendered by the case-study page */
  widgets?: ("smart-search-demo" | "eval-dashboard" | "failover-sim" | "stream-sim" | "upload-sim")[];
};

export type SkillEvidence =
  | { type: "project"; slug: string }
  | { type: "work"; company: string }
  | { type: "reported" };

export type Skill = { name: string; evidence: SkillEvidence[] };

export type SkillGroup = {
  domain: string;
  summary: string;
  skills: Skill[];
};

export type EducationItem = {
  degree: string;
  school: string;
  location: string;
  period?: string;
  detail?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
};
