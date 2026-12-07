import type { Metadata } from "next";
import Link from "@/components/site-link";
import { ArrowRight } from "lucide-react";
import { getArticles } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Engineering insights",
  description: "Notes on building LLM applications, provider failover, evaluation, guardrails and backend systems.",
  alternates: { canonical: "/insights" },
};

const PLANNED = [
  "Building multi-LLM applications",
  "LLM provider failover",
  "Rule-based vs. AI-powered decisions",
  "Evaluating models on a small labelled set",
  "Prompt injection and input guardrails",
  "Event-driven architecture with Redis Streams",
];

export default function InsightsPage() {
  const articles = getArticles();
  return (
    <div className="container-page py-20">
      <p className="eyebrow">Insights</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Engineering insights</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">Write-ups of decisions and lessons from the projects on this site.</p>

      {articles.length > 0 ? (
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/insights/${a.slug}`} className="group grid gap-2 py-6 sm:grid-cols-[8rem_1fr_auto] sm:items-baseline">
                <time className="font-mono text-xs text-subtle" dateTime={a.date}>{a.date}</time>
                <div>
                  <h2 className="font-medium tracking-tight group-hover:text-accent">{a.title}</h2>
                  <p className="mt-1 text-sm text-muted">{a.summary}</p>
                </div>
                <span className="text-xs text-subtle">{a.readingMinutes} min</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="card mt-12 p-8">
          <p className="font-medium">No articles published yet.</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
            Topics in progress are listed below. Until they’re published, the case studies cover the same ground with architecture and code.
          </p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {PLANNED.map((t) => (
              <li key={t} className="rounded-lg border border-dashed border-line px-3 py-2 text-sm text-subtle">{t}</li>
            ))}
          </ul>
          <Link href="/projects/smart-search" className="link mt-6 inline-flex items-center gap-1.5 text-sm">
            Read the Smart Search case study <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      )}
    </div>
  );
}
