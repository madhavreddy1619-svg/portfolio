import Link from "@/components/site-link";
import { ArrowRight, ArrowUpRight, Award, Download, GraduationCap, Mail, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { careerFacts, experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { learning, skillGroups } from "@/content/skills";
import { certifications, coursework, education } from "@/content/education";
import type { SkillEvidence } from "@/content/types";
import { GitHubIcon, LinkedInIcon } from "../icons";
import { HeroGraph } from "./hero-graph";

function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{title}</h2>
      {lead && <p className="mt-3 text-[0.95rem] leading-relaxed text-pretty text-muted">{lead}</p>}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────── Hero */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="page-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="grid-fade pointer-events-none absolute inset-x-0 top-0 h-[38rem]" aria-hidden />
      <div className="container-page relative grid gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10 lg:pb-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-elev/60 px-3 py-1 text-xs text-muted">
            <span className="size-1.5 rounded-full bg-ok" aria-hidden />
            Open to full-stack, Python & generative AI roles
          </p>
          <h1 className="mt-6 text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.03em] text-balance sm:text-5xl lg:text-[3.3rem]">
            Full-Stack Apps. Reliable APIs.{" "}
            <span className="block text-muted">Practical Generative AI.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-pretty text-muted">{site.intro}</p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            <a href="#projects" className="btn-primary">
              Explore my work <ArrowRight className="size-4" aria-hidden />
            </a>
            {site.resume && (
              <a href={site.resume} download className="btn-secondary">
                <Download className="size-4" aria-hidden /> Resume
              </a>
            )}
            {site.linkedin && (
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                <LinkedInIcon className="size-4" /> Connect
              </a>
            )}
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <GitHubIcon className="size-4" /> GitHub
            </a>
          </div>

          <p className="mt-8 flex items-center gap-1.5 text-sm text-subtle">
            <MapPin className="size-3.5" aria-hidden /> {site.location}
          </p>
        </div>

        <HeroGraph />
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────── Recruiter snapshot (15 s) */
export function Snapshot() {
  return (
    <section aria-label="At a glance" className="border-y border-line bg-sunken/50">
      <div className="container-page grid grid-cols-2 gap-x-6 lg:grid-cols-4">
        {[
          { k: "Now", v: "Full Stack Engineer (Contract), Gap Inc.", s: "Nov 2024 – Present" },
          ...careerFacts.slice(0, 2).map((f) => ({ k: f.value, v: f.label, s: "" })),
          { k: "Education", v: "M.S. Computer Science & IT", s: "Sacred Heart University · GPA 3.80" },
        ].map((x) => (
          <div key={x.k} className="py-5 sm:py-6">
            <p className="font-mono text-xs text-accent">{x.k}</p>
            <p className="mt-1.5 text-sm font-medium">{x.v}</p>
            {x.s && <p className="mt-0.5 text-xs text-subtle">{x.s}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────── About */
export function About() {
  return (
    <section id="about" className="container-page py-24">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHead eyebrow="About" title="A Python backend engineer who builds for production, and treats models as components." />
        <div className="prose-tight space-y-4 text-[0.98rem] leading-relaxed text-muted">
          <p>
            I’ve spent four years building enterprise applications, most of it on the backend. At Grafikos I built Node.js/Express endpoints
            and React features across 10+ client apps, plus Python scripts that automated release preparation. At Gap I maintain Python
            services and REST APIs behind retail workflows, write pytest suites, tune SQL across PostgreSQL, MySQL and SQL Server, and debug
            production issues from the logs. That work taught me most bugs live at the boundaries: between services, between data shapes,
            between what an API promises and what it returns.
          </p>
          <p>
            That’s also how I approach Generative AI. An LLM is one more service with an unreliable contract, so I build around it the way I’d build
            around any dependency: <span className="text-fg">rules first</span> where the answer is known,{" "}
            <span className="text-fg">strict schemas</span> on what the model may return, <span className="text-fg">validation</span> before
            anything downstream trusts it, <span className="text-fg">failover</span> when a provider is down, and{" "}
            <span className="text-fg">evaluation</span> so model choices rest on numbers.
          </p>
          <p>
            I learn by building small, complete systems and writing down what broke. When something fails I start from logs and reproduce it
            before I change code. I’m looking for Python and backend teams shipping reliable services, AI features included, where that discipline matters.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── Experience */
export function Experience() {
  return (
    <section id="experience" className="border-t border-line">
      <div className="container-page py-24">
        <SectionHead eyebrow="Experience" title="Professional experience" lead="Employment only. Independent engineering projects are in the next section." />
        <ol className="mt-12 space-y-4">
          {experience.map((job) => (
            <li key={job.company} className="card grid gap-6 p-6 sm:p-8 lg:grid-cols-[15rem_1fr]">
              <div>
                <p className="font-mono text-xs text-subtle">{job.period}</p>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">{job.company}</h3>
                <p className="text-sm text-muted">
                  {job.role}
                  {job.employmentType && <span className="text-subtle"> · {job.employmentType}</span>}
                </p>
                {job.location && <p className="mt-1 text-xs text-subtle">{job.location}</p>}
              </div>
              <div>
                <p className="text-[0.95rem] leading-relaxed text-pretty">{job.summary}</p>
                <ul className="mt-4 space-y-2">
                  {job.highlights.map((h) => (
                    <li key={h} className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:top-[0.6em] before:left-0 before:size-1 before:rounded-full before:bg-line-strong">
                      {h}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {job.stack.map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ──────────────────────────────────────────────────────────────── Projects */
export function Projects() {
  const [flagship, ...rest] = projects;
  return (
    <section id="projects" className="border-t border-line">
      <div className="container-page py-24">
        <SectionHead
          eyebrow="Engineering projects"
          title="Case studies, not cards"
          lead="Independent projects with public source. Each page walks through the architecture, the decisions, how it fails, and what I’d change."
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <Link href={`/projects/${flagship.slug}`} className="card group relative overflow-hidden p-6 transition-colors hover:border-line-strong sm:p-8 lg:col-span-3">
            <div className="page-glow pointer-events-none absolute inset-0 opacity-70" aria-hidden />
            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_1fr]">
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[0.7rem] text-accent">Flagship · GenAI</span>
                  <span className="font-mono text-[0.7rem] text-subtle">{flagship.status}</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{flagship.name}</h3>
                <p className="mt-1 text-sm text-muted">{flagship.tagline}</p>
                <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-pretty">{flagship.valueProp}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium text-accent">
                  Explore architecture, evaluation and demo
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </div>
              <div>
                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
                  {flagship.metrics?.map((m) => (
                    <div key={m.label} className="bg-elev p-3.5">
                      <dt className="text-[0.7rem] leading-snug text-subtle">{m.label}</dt>
                      <dd className="mt-1 font-mono text-base font-medium">{m.value}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm text-muted sm:grid-cols-2">
                  {flagship.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Link>

          {rest.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="card group flex flex-col p-6 transition-colors hover:border-line-strong">
              <p className="font-mono text-[0.7rem] text-subtle">{p.stack.slice(0, 4).join(" · ")}</p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-muted">{p.valueProp}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm text-fg">
                Case study
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────── Skills */
function evidenceLabel(e: SkillEvidence) {
  if (e.type === "work") return e.company;
  if (e.type === "project") return projects.find((p) => p.slug === e.slug)?.name ?? e.slug;
  return "Self-reported";
}

export function Skills() {
  return (
    <section id="skills" className="border-t border-line">
      <div className="container-page py-24">
        <SectionHead
          eyebrow="Skills"
          title="Grouped by what they’re used for"
          lead="Each skill names where I’ve used it: at work, or in a project you can open. No percentage bars."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <div key={g.domain} className="card p-6">
              <h3 className="font-semibold tracking-tight">{g.domain}</h3>
              <p className="mt-1 text-xs leading-relaxed text-subtle">{g.summary}</p>
              <ul className="mt-5 space-y-2.5">
                {g.skills.map((s) => (
                  <li key={s.name} className="text-sm">
                    <span className="text-fg">{s.name}</span>
                    <span className="mt-0.5 block text-xs text-subtle">
                      {s.evidence.map((e, i) => (
                        <span key={i}>
                          {i > 0 && " · "}
                          {e.type === "project" ? (
                            <Link href={`/projects/${e.slug}`} className="hover:text-accent">{evidenceLabel(e)}</Link>
                          ) : (
                            evidenceLabel(e)
                          )}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {learning.length > 0 && (
          <p className="mt-6 text-sm text-muted">
            <span className="text-fg">Currently learning:</span> {learning.join(", ")}
          </p>
        )}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────── Education */
export function Education() {
  return (
    <section id="education" className="border-t border-line">
      <div className="container-page py-24">
        <SectionHead eyebrow="Education" title="Education & certification" />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {education.map((e) => (
            <div key={e.school} className="card p-6">
              <GraduationCap className="size-5 text-subtle" aria-hidden />
              <h3 className="mt-4 font-semibold tracking-tight">{e.school}</h3>
              <p className="mt-1 text-sm text-muted">{e.degree}</p>
              <p className="mt-3 text-xs text-subtle">
                {e.location}
                {e.period && ` · ${e.period}`}
                {e.detail && <span className="ml-2 rounded-full border border-line px-2 py-0.5 font-mono text-fg">{e.detail}</span>}
              </p>
            </div>
          ))}
          {certifications.map((c) => (
            <div key={c.name} className="card p-6">
              <Award className="size-5 text-subtle" aria-hidden />
              <h3 className="mt-4 font-semibold tracking-tight">{c.name}</h3>
              <p className="mt-1 text-sm text-muted">{c.issuer}</p>
              <p className="mt-3 text-xs text-subtle">
                {c.date}
                {c.credentialUrl && (
                  <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="link ml-2">Verify</a>
                )}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">
          <span className="text-fg">Relevant coursework:</span> {coursework.join(" · ")}
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────────────────────────────────────────────── Contact */
export function Contact() {
  return (
    <section id="contact" className="border-t border-line">
      <div className="container-page py-24">
        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div className="page-glow pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">Let’s talk about what you’re building.</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-muted">
                I’m interested in Python developer, backend and full-stack engineering roles, including AI-focused ones. The fastest way to reach me is LinkedIn or email.
              </p>
            </div>
            <ul className="space-y-2">
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className="group flex items-center justify-between rounded-xl border border-line bg-elev px-4 py-3 text-sm transition-colors hover:border-line-strong">
                    <span className="flex items-center gap-3"><Mail className="size-4 text-subtle" aria-hidden />{site.email}</span>
                    <ArrowUpRight className="size-4 text-subtle group-hover:text-fg" aria-hidden />
                  </a>
                </li>
              )}
              {site.linkedin && (
                <li>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-xl border border-line bg-elev px-4 py-3 text-sm transition-colors hover:border-line-strong">
                    <span className="flex items-center gap-3"><LinkedInIcon className="size-4 text-subtle" />Connect on LinkedIn</span>
                    <ArrowUpRight className="size-4 text-subtle group-hover:text-fg" aria-hidden />
                  </a>
                </li>
              )}
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-xl border border-line bg-elev px-4 py-3 text-sm transition-colors hover:border-line-strong">
                  <span className="flex items-center gap-3"><GitHubIcon className="size-4 text-subtle" />github.com/madhavreddy1619-svg</span>
                  <ArrowUpRight className="size-4 text-subtle group-hover:text-fg" aria-hidden />
                </a>
              </li>
              {site.resume && (
                <li>
                  <a href={site.resume} download className="group flex items-center justify-between rounded-xl border border-line bg-elev px-4 py-3 text-sm transition-colors hover:border-line-strong">
                    <span className="flex items-center gap-3"><Download className="size-4 text-subtle" aria-hidden />Download resume (PDF)</span>
                    <ArrowUpRight className="size-4 text-subtle group-hover:text-fg" aria-hidden />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
