import type { Certification, EducationItem } from "./types";

// Source: resume. Add graduation dates (`period`) if you want them shown.
export const education: EducationItem[] = [
  {
    degree: "Master of Science, Computer Science & Information Technology",
    school: "Sacred Heart University",
    location: "Fairfield, CT",
    period: "Dec 2025",
    detail: "GPA 3.80 / 4.00",
  },
  {
    degree: "Bachelor of Technology, Computer Science & Engineering",
    school: "St. Martin's Engineering College",
    location: "Hyderabad, India",
    period: "Apr 2024",
  },
];

export const coursework = [
  "Data Structures & Algorithms",
  "Advanced Database Design",
  "Cloud Computing",
  "Big Data Analytics",
  "Artificial Intelligence",
];

/** Only certifications on the resume or LinkedIn. Add credentialUrl if you have a verification link. */
export const certifications: Certification[] = [
  { name: "AI Fluency: Framework & Foundations", issuer: "Anthropic", date: "Aug 2026" },
];
