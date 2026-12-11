import type { SiteConfig } from "./types";
import { route } from "@/lib/route";

const url = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site: SiteConfig = {
  name: "Madhav Reddy Gundaram",
  shortName: "Madhav Gundaram",
  initials: "MG",
  headline: "Reliable Python Backends. Clean APIs. Practical AI.",
  positioning: "Python Developer · Backend Development · REST APIs · Microservices · AWS",
  intro:
    "I'm Madhav Reddy Gundaram, a Software Engineer with 4+ years of experience building enterprise applications, specializing in Python backend services, REST APIs, microservices, SQL databases and workflow automation. I work with FastAPI, SQLAlchemy, PostgreSQL, pytest, Node.js, Docker, AWS EC2 and Jenkins CI/CD, and I care about tested, debuggable services that hold up in production.",
  location: "Massachusetts, USA",
  targetRoles: [
    "Python Developer",
    "Backend Engineer",
    "Software Engineer",
    "API Developer",
    "Full-Stack Engineer",
    "AI Engineer",
  ],
  url,
  github: "https://github.com/madhavreddy1619-svg",
  linkedin: "https://www.linkedin.com/in/madhav-g-123360394/",
  email: "madhavreddy1619@gmail.com",
  // Replace the PDF in public/resume/ when your resume changes. Note: it includes your phone number.
  resume: route("/resume/Madhav-Reddy-Gundaram-Resume.pdf"),
  description:
    "Madhav Reddy Gundaram — Python Developer and Software Engineer in Massachusetts building backend services, REST APIs and microservices with FastAPI, PostgreSQL, Docker and AWS. Case studies: multi-LLM intent search with provider failover, ML scoring API, event-driven notifications.",
  keywords: [
    "Madhav Reddy Gundaram",
    "Python Developer",
    "Backend Engineer",
    "Software Engineer Massachusetts",
    "REST APIs",
    "Microservices",
    "FastAPI",
    "PostgreSQL",
    "AWS",
    "React",
    "OpenAI API",
    "Claude API",
  ],
};
