import type { SiteConfig } from "./types";
import { route } from "@/lib/route";

const url = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site: SiteConfig = {
  name: "Madhav Reddy Gundaram",
  shortName: "Madhav Gundaram",
  initials: "MG",
  headline: "Full-Stack Apps. Reliable APIs. Practical Generative AI.",
  positioning: "Full Stack Software Engineer · Python · Generative AI · REST APIs · AWS",
  intro:
    "I'm Madhav Reddy Gundaram, a Full Stack Software Engineer with 4+ years of experience in application development, backend services, REST APIs, system integration and software testing. I work with Python, FastAPI, Node.js, React, TypeScript and SQL, have contributed to RAG-powered customer support, and build independent AI/ML applications with OpenAI, Anthropic and scikit-learn. I've delivered 10+ client-facing applications and resolved 50+ production defects through debugging and regression testing.",
  location: "Massachusetts, USA",
  targetRoles: [
    "Full Stack Software Engineer",
    "Software Engineer",
    "Python Developer",
    "Backend Engineer",
    "Generative AI Engineer",
    "API Developer",
  ],
  url,
  github: "https://github.com/madhavreddy1619-svg",
  linkedin: "https://www.linkedin.com/in/madhav-reddy-gundaram-123360394/",
  email: "madhavreddy1619@gmail.com",
  // Replace the PDF in public/resume/ when your resume changes. Note: it includes your phone number.
  resume: route("/resume/Madhav-Reddy-Gundaram-Resume.pdf"),
  description:
    "Madhav Reddy Gundaram — Full Stack Software Engineer in Massachusetts building Python and Node.js services, REST APIs, React apps and generative AI features with FastAPI, PostgreSQL, Docker and AWS. Case studies: multi-LLM intent search with provider failover, ML scoring API, event-driven notifications.",
  keywords: [
    "Madhav Reddy Gundaram",
    "Full Stack Software Engineer",
    "Python Developer",
    "Generative AI",
    "Software Engineer Massachusetts",
    "REST APIs",
    "Microservices",
    "FastAPI",
    "PostgreSQL",
    "AWS",
    "React",
    "TypeScript",
    "RAG",
    "OpenAI API",
    "Claude API",
  ],
};
