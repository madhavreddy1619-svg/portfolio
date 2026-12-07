import type { SiteConfig } from "./types";
import { route } from "@/lib/route";

const url = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const site: SiteConfig = {
  name: "Madhav Reddy Gundaram",
  shortName: "Madhav Gundaram",
  initials: "MG",
  headline: "Building Intelligent Software. Engineering Reliable Systems.",
  positioning: "Software Engineer · Generative AI & LLM Applications · Full-Stack & Backend Engineering",
  intro:
    "I'm Madhav Reddy Gundaram, a Software Engineer focused on Generative AI, LLM-powered applications, full-stack development, and scalable backend systems. I build practical solutions that combine intelligent decision-making with reliable software engineering.",
  location: "Greater Boston, MA",
  targetRoles: [
    "Generative AI Engineer",
    "LLM Engineer",
    "AI Engineer",
    "Applied AI Engineer",
    "Software Engineer",
    "Backend Engineer",
    "Full-Stack Engineer",
  ],
  url,
  github: "https://github.com/madhavreddy1619-svg",
  linkedin: "https://www.linkedin.com/in/madhav-g-123360394/",
  email: "madhavreddy1619@gmail.com",
  // Replace the PDF in public/resume/ when your resume changes. Note: it includes your phone number.
  resume: route("/resume/Madhav-Reddy-Gundaram-Resume.pdf"),
  description:
    "Madhav Reddy Gundaram — Software Engineer in Greater Boston building Generative AI and LLM applications, full-stack products, and backend systems. Case studies: multi-LLM intent search with provider failover, ML scoring API, event-driven notifications.",
  keywords: [
    "Madhav Reddy Gundaram",
    "Generative AI Engineer",
    "LLM Engineer",
    "Software Engineer Boston",
    "Backend Engineer",
    "Full-Stack Engineer",
    "FastAPI",
    "React",
    "OpenAI API",
    "Claude API",
  ],
};
