import type { Metadata } from "next";
import Link from "@/components/site-link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, ArrowRight, GitBranch } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import type { CaseSection } from "@/content/types";
import { GitHubIcon } from "@/components/icons";
import { FlowDiagram } from "@/components/case/flow-diagram";
import { SmartSearchDemo } from "@/components/case/smart-search-demo";
import { EvalDashboard } from "@/components/case/eval-dashboard";
import { FailoverSim } from "@/components/case/failover-sim";
import { StreamSim } from "@/components/case/stream-sim";
import { UploadSim } from "@/components/case/upload-sim";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.tagline}`,
    description: p.valueProp,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.name} · Case study`, description: p.valueProp, url: `/projects/${p.slug}`, type: "article" },
  };
}

const EARLY = new Set(["problem", "use-case", "why-async"]);

const WIDGETS = {
  "smart-search-demo": { title: "Interactive demo", el: <SmartSearchDemo /> },
  "eval-dashboard": { title: "Evaluation", el: <EvalDashboard /> },
  "failover-sim": { title: "Reliability", el: <FailoverSim /> },
  "stream-sim": { title: "Simulation", el: <StreamSim /> },
  "upload-sim": { title: "Simulation", el: <UploadSim /> },
} as const;

function Section({ s, repo, branch }: { s: CaseSection; repo: string; branch: string }) {
  return (
    <section id={s.id} className="scroll-mt-24">
      <h2 className="text-xl font-semibold tracking-tight">{s.title}</h2>
      {s.body?.map((b) => (
        <p key={b.slice(0, 24)} className="mt-3 leading-relaxed text-pretty text-muted">{b}</p>
      ))}
      {s.bullets && (
        <ul className="mt-4 space-y-2">
          {s.bullets.map((b) => (
            <li key={b} className="relative pl-4 text-[0.95rem] leading-relaxed text-muted before:absolute before:top-[0.65em] before:left-0 before:size-1 before:rounded-full before:bg-line-strong">{b}</li>
          ))}
        </ul>
      )}
      {s.decisions && (
        <dl className="mt-5 divide-y divide-line overflow-hidden rounded-xl border border-line">
          {s.decisions.map((d) => (
            <div key={d.choice} className="grid gap-1 bg-elev p-4 sm:grid-cols-[14rem_1fr] sm:gap-4">
              <dt className="text-sm font-medium">{d.choice}</dt>
              <dd className="text-sm leading-relaxed text-muted">{d.reason}</dd>
            </div>
          ))}
        </dl>
      )}
      {s.code && (
        <figure className="mt-5 overflow-hidden rounded-xl border border-line">
          <figcaption className="flex items-center justify-between border-b border-line bg-elev px-4 py-2 text-xs text-subtle">
            <span>{s.code.caption}</span>
            {s.code.ref && (
              <a href={`${repo}/blob/${branch}/${s.code.ref}`} target="_blank" rel="noopener noreferrer" className="font-mono hover:text-accent">{s.code.ref}</a>
            )}
          </figcaption>
          <pre className="overflow-x-auto bg-sunken p-4 font-mono text-[0.78rem] leading-relaxed text-muted"><code>{s.code.source}</code></pre>
        </figure>
      )}
    </section>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const early = p.sections.filter((s) => EARLY.has(s.id));
  const late = p.sections.filter((s) => !EARLY.has(s.id));
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];

  const toc = [
    ...early.map((s) => ({ id: s.id, title: s.title })),
    { id: "architecture", title: "Architecture" },
    ...(p.widgets?.length ? [{ id: "interactive", title: "Interactive" }] : []),
    ...late.map((s) => ({ id: s.id, title: s.title })),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.name,
    description: p.valueProp,
    codeRepository: p.repo,
    programmingLanguage: p.stack.slice(0, 3),
    author: { "@type": "Person", name: "Madhav Reddy Gundaram" },
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Header: what a recruiter needs in 15 seconds */}
      <header className="relative overflow-hidden border-b border-line">
        <div className="page-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="container-page relative py-14 sm:py-20">
          <Link href="/#projects" className="inline-flex items-center gap-1.5 text-sm text-subtle hover:text-fg">
            <ArrowLeft className="size-3.5" aria-hidden /> All projects
          </Link>
          <p className="mt-8 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[0.7rem] text-accent">{p.kind} project</span>
            <span className="font-mono text-[0.7rem] text-subtle">Independent work · {p.status}</span>
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-balance sm:text-5xl">{p.name}</h1>
          <p className="mt-3 text-lg text-muted">{p.tagline}</p>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="card p-5">
              <p className="eyebrow">In 15 seconds</p>
              <p className="mt-2 leading-relaxed text-pretty">{p.valueProp}</p>
            </div>
            <div className="flex flex-col gap-3">
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-primary self-start">
                <GitHubIcon className="size-4" /> View source on GitHub
              </a>
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-secondary self-start">Live demo</a>
              )}
              {p.branchNote && (
                <p className="flex gap-2 text-xs leading-relaxed text-subtle">
                  <GitBranch className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                  <span>
                    {p.branchNote}{" "}
                    <a className="link" href={`${p.repo}/tree/${p.codeBranch}`} target="_blank" rel="noopener noreferrer">Open branch</a>
                  </span>
                </p>
              )}
              <ul className="flex flex-wrap gap-1.5" aria-label="Technology stack">
                {p.stack.map((t) => <li key={t} className="chip">{t}</li>)}
              </ul>
            </div>
          </div>

          {p.disclaimer && (
            <p role="note" className="mt-6 flex gap-2.5 rounded-xl border border-warn/30 bg-warn/[0.06] p-4 text-sm leading-relaxed">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-warn" aria-hidden />
              {p.disclaimer}
            </p>
          )}

          {p.metrics && (
            <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
              {p.metrics.map((m) => (
                <div key={m.label} className="bg-elev p-4">
                  <dt className="text-xs text-subtle">{m.label}</dt>
                  <dd className="mt-1 font-mono text-lg">{m.value}</dd>
                  {m.note && <dd className="mt-0.5 text-[0.7rem] text-subtle">{m.note}</dd>}
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      <div className="container-page grid gap-12 py-16 lg:grid-cols-[12rem_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <ul className="sticky top-24 space-y-1.5 text-sm">
            {toc.map((t) => (
              <li key={t.id}><a href={`#${t.id}`} className="text-subtle hover:text-fg">{t.title}</a></li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-16">
          {early.map((s) => <Section key={s.id} s={s} repo={p.repo} branch={p.codeBranch} />)}

          <section id="architecture" className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-semibold tracking-tight">Architecture</h2>
            {p.diagrams.map((d) => <FlowDiagram key={d.id} diagram={d} repo={p.repo} branch={p.codeBranch} />)}
          </section>

          {p.widgets?.length ? (
            <section id="interactive" className="scroll-mt-24 space-y-6">
              <h2 className="text-xl font-semibold tracking-tight">Explore it</h2>
              {p.widgets.map((w) => <div key={w}>{WIDGETS[w].el}</div>)}
            </section>
          ) : null}

          {late.map((s) => <Section key={s.id} s={s} repo={p.repo} branch={p.codeBranch} />)}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="link text-sm">Read the code on GitHub</a>
            <Link href={`/projects/${next.slug}`} className="group inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
              Next: {next.name}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
