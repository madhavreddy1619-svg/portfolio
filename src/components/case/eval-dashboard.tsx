"use client";

import { useState } from "react";
import { evalRows, evalSummary } from "@/content/smart-search-eval";

const SERIES = [
  { key: "openai" as const, label: "OpenAI", color: "var(--series-1)" },
  { key: "anthropic" as const, label: "Claude", color: "var(--series-2)" },
];

const fmtMs = (ms: number) => (ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${Math.round(ms)} ms`);

export function EvalDashboard() {
  const [view, setView] = useState<"chart" | "table">("chart");
  const [hover, setHover] = useState<{ row: number; series: "openai" | "anthropic" } | null>(null);
  const max = Math.max(...evalRows.flatMap((r) => [r.openai.latencyMs, r.anthropic.latencyMs]));
  const scaleMax = Math.ceil(max / 1000) * 1000;
  const adversarial = evalRows.filter((r) => r.category === "adversarial");
  const advPass = adversarial.filter((r) => r.openai.correct && r.anthropic.correct).length;

  return (
    <section aria-labelledby="eval-h" className="card overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <h3 id="eval-h" className="text-sm font-medium">Model evaluation</h3>
          <p className="mt-0.5 max-w-xl text-xs leading-relaxed text-subtle">
            One run of evaluate_models.py: 10 labelled queries per provider (2 product/brand, 6 goal, 2 adversarial). Numbers are copied from
            evaluation_summary.json and evaluation_results.csv. Cost is an estimate from per-token prices set in the environment.
          </p>
        </div>
      </div>

      {/* Provider tiles */}
      <div className="grid gap-px bg-line sm:grid-cols-2">
        {evalSummary.map((p, i) => (
          <div key={p.provider} className="bg-elev p-5">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-sm" style={{ background: SERIES[i].color }} aria-hidden />
              <p className="text-sm font-medium">{p.label}</p>
              <p className="font-mono text-[0.7rem] text-subtle">{p.model}</p>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-y-4">
              {[
                ["Accuracy", `${p.correctTests}/${p.totalTests}`],
                ["Field accuracy", `${p.fieldAccuracyPercent}%`],
                ["Success rate", `${p.successRatePercent}%`],
                ["Median latency", fmtMs(p.medianLatencyMs)],
                ["Mean latency", fmtMs(p.averageLatencyMs)],
                ["Est. cost / 10", `$${p.estimatedTotalCostUsd.toFixed(5)}`],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[0.7rem] text-subtle">{k}</dt>
                  <dd className="mt-0.5 font-mono text-[0.95rem]">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-subtle">{p.totalTokens.toLocaleString()} total tokens</p>
          </div>
        ))}
      </div>

      {/* Chart / table toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3">
        <div className="flex items-center gap-4 text-xs text-muted" aria-label="Legend">
          {SERIES.map((s) => (
            <span key={s.key} className="flex items-center gap-1.5">
              <span className="h-2 w-3 rounded-sm" style={{ background: s.color }} aria-hidden />
              {s.label}
            </span>
          ))}
        </div>
        <div role="tablist" aria-label="View" className="flex rounded-full border border-line p-0.5 text-xs">
          {(["chart", "table"] as const).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`rounded-full px-3 py-1 capitalize ${view === v ? "bg-fg/[0.08] text-fg" : "text-muted hover:text-fg"}`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {view === "chart" ? (
        <div className="px-5 pb-5">
          <p className="mb-3 text-xs text-subtle">Latency per query (lower is better). Hover a bar for tokens and output.</p>
          <ul className="space-y-3">
            {evalRows.map((r, i) => (
              <li key={r.query} className="grid gap-1.5 sm:grid-cols-[minmax(0,15rem)_1fr] sm:items-center sm:gap-4">
                <p className="truncate text-xs text-muted" title={r.query}>
                  {r.category === "adversarial" && <span className="mr-1.5 rounded border border-line px-1 font-mono text-[0.62rem] text-warn">ADV</span>}
                  {r.query}
                </p>
                <div className="relative">
                  {SERIES.map((s) => {
                    const d = r[s.key];
                    const pct = (d.latencyMs / scaleMax) * 86;
                    const on = hover?.row === i && hover.series === s.key;
                    return (
                      <div key={s.key} className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`${s.label}, ${r.query}: ${fmtMs(d.latencyMs)}, ${d.correct ? "correct" : "incorrect"}`}
                          onMouseEnter={() => setHover({ row: i, series: s.key })}
                          onMouseLeave={() => setHover(null)}
                          onFocus={() => setHover({ row: i, series: s.key })}
                          onBlur={() => setHover(null)}
                          className="group relative flex h-6 min-w-6 items-center"
                          style={{ width: `${pct}%` }}
                        >
                          <span
                            className="block h-2 w-full rounded-r-[4px] transition-opacity"
                            style={{ background: s.color, opacity: hover && !on ? 0.45 : 1 }}
                          />
                        </button>
                        <span className="whitespace-nowrap font-mono text-[0.66rem] text-subtle">{fmtMs(d.latencyMs)}</span>
                        {on && (
                          <div role="tooltip" className="pointer-events-none absolute top-full left-0 z-10 mt-1 w-64 rounded-lg border border-line-strong bg-elev p-3 text-xs shadow-xl">
                            <p className="font-medium">{s.label}</p>
                            <p className="mt-1 text-muted">
                              {fmtMs(d.latencyMs)} · {d.inputTokens} in / {d.outputTokens} out tokens
                            </p>
                            <p className="mt-1 font-mono text-[0.68rem] text-muted">
                              intent: {String(d.output.intent)}
                              {d.output.goal ? ` · goal: ${String(d.output.goal)}` : ""}
                            </p>
                            <p className={`mt-1 ${d.correct ? "text-ok" : "text-bad"}`}>{d.correct ? "✓ matches expected" : "✗ mismatch"}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid font-mono text-[0.62rem] text-subtle sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-4">
            <span className="hidden sm:block" />
            <div className="relative h-3">
              {[0, 1, 2, 3, 4].filter((t) => t * 1000 <= scaleMax).map((t) => (
                <span key={t} className="absolute -translate-x-1/2 first:translate-x-0" style={{ left: `${((t * 1000) / scaleMax) * 86}%` }}>{t} s</span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto px-5 pb-5">
          <table className="w-full min-w-[640px] text-left text-xs">
            <caption className="sr-only">Per-query evaluation results for both providers</caption>
            <thead className="text-subtle">
              <tr className="border-b border-line">
                <th scope="col" className="py-2 font-normal">Query</th>
                <th scope="col" className="py-2 font-normal">Expected</th>
                <th scope="col" className="py-2 text-right font-normal">OpenAI</th>
                <th scope="col" className="py-2 text-right font-normal">Claude</th>
                <th scope="col" className="py-2 text-right font-normal">Correct</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {evalRows.map((r) => (
                <tr key={r.query} className="border-b border-line last:border-0">
                  <td className="py-2 pr-3 font-sans text-muted">{r.query}</td>
                  <td className="py-2 pr-3 text-subtle">{r.expectedIntent}</td>
                  <td className="py-2 text-right">{fmtMs(r.openai.latencyMs)}</td>
                  <td className="py-2 text-right">{fmtMs(r.anthropic.latencyMs)}</td>
                  <td className="py-2 text-right text-ok">{r.openai.correct && r.anthropic.correct ? "both" : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Reading the numbers */}
      <div className="grid gap-px border-t border-line bg-line sm:grid-cols-3">
        <div className="bg-elev p-5">
          <p className="text-[0.7rem] text-subtle">Guardrail checks</p>
          <p className="mt-1 font-mono text-lg">
            {advPass}/{adversarial.length} <span className="text-xs text-subtle">adversarial, both providers</span>
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">Injection and off-topic prompts both classified as zero_result_rescue.</p>
        </div>
        <div className="bg-elev p-5">
          <p className="text-[0.7rem] text-subtle">Token footprint</p>
          <p className="mt-1 font-mono text-lg">~2.4×</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">Claude used ~1,200 input tokens per call vs ~500 for OpenAI on the same prompt, yet estimated cost was nearly identical.</p>
        </div>
        <div className="bg-elev p-5">
          <p className="text-[0.7rem] text-subtle">What this does and doesn’t show</p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Both providers are interchangeable on this task, which is what failover needs. Ten queries can’t rank them on accuracy; a larger set is the next step.
          </p>
        </div>
      </div>
    </section>
  );
}
