"use client";

import { useState } from "react";

type State = "healthy" | "timeout" | "invalid";

const LABEL: Record<State, string> = { healthy: "Healthy", timeout: "Timeout", invalid: "Invalid" };

const ERR: Record<Exclude<State, "healthy">, string> = {
  timeout: "TimeoutError",
  invalid: "ValueError (schema)",
};

function Control({ name, value, onChange, options }: { name: string; value: State; onChange: (s: State) => void; options: State[] }) {
  return (
    <fieldset>
      <legend className="text-xs text-muted">{name}</legend>
      <div className="mt-1.5 flex rounded-full border border-line p-0.5 text-xs">
        {options.map((o) => (
          <label key={o} className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${value === o ? "bg-fg/[0.08] text-fg" : "text-muted hover:text-fg"}`}>
            <input type="radio" className="sr-only" name={name} checked={value === o} onChange={() => onChange(o)} />
            {LABEL[o]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Re-enacts classify_with_ai() + classify_intent() control flow for one query that rules can't classify.
 * Behaviour was checked against the repo with mocked providers: timeout → next provider,
 * schema violation → next provider, all fail → rules fallback (test_all_providers_failure.py).
 */
export function FailoverSim() {
  const [openai, setOpenai] = useState<State>("timeout");
  const [claude, setClaude] = useState<State>("healthy");

  const order: { name: string; state: State }[] = [
    { name: "openai", state: openai },
    { name: "anthropic", state: claude },
  ];

  const log: { level: "INFO" | "WARN"; msg: string }[] = [];
  let winner: string | null = null;
  for (const p of order) {
    log.push({ level: "INFO", msg: `Trying LLM provider: ${p.name}` });
    if (p.state === "healthy") {
      log.push({ level: "INFO", msg: `Classification successful: ${p.name}` });
      winner = p.name;
      break;
    }
    log.push({ level: "WARN", msg: `Provider ${p.name} failed: ${ERR[p.state]}` });
  }
  if (!winner) log.push({ level: "WARN", msg: "AI classification failed: RuntimeError → using rules result" });

  return (
    <section aria-labelledby="failover-h" className="card overflow-hidden">
      <div className="border-b border-line px-5 py-4">
        <h3 id="failover-h" className="text-sm font-medium">Failover behaviour</h3>
        <p className="mt-0.5 text-xs leading-relaxed text-subtle">
          Break a provider and watch the control flow. A simulation of the code path, verified against the repo with mocked providers.
        </p>
      </div>
      <div className="grid md:grid-cols-[16rem_1fr]">
        <div className="space-y-4 border-b border-line p-5 md:border-r md:border-b-0">
          <Control name="OpenAI (primary)" value={openai} onChange={setOpenai} options={["healthy", "timeout", "invalid"]} />
          <Control name="Claude (secondary)" value={claude} onChange={setClaude} options={["healthy", "timeout", "invalid"]} />
          <p className="text-xs leading-relaxed text-subtle">Query: “We are onboarding 20 employees and need workstations” (no rule matches).</p>
        </div>
        <div className="p-5" aria-live="polite">
          <ol className="space-y-1 rounded-xl border border-line bg-sunken p-4 font-mono text-[0.72rem] leading-relaxed">
            {log.map((l, i) => (
              <li key={i} className={l.level === "WARN" ? "text-warn" : "text-muted"}>
                <span className="text-subtle">{l.level.padEnd(4)} </span>
                {l.msg}
              </li>
            ))}
          </ol>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-muted">Response:</span>
            {winner ? (
              <>
                <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-xs text-accent">occasion_goal · new hire desk setup</span>
                <span className="font-mono text-xs text-subtle">source: ai · provider: {winner}</span>
              </>
            ) : (
              <>
                <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs">standard_search</span>
                <span className="font-mono text-xs text-subtle">source: rules · still HTTP 200</span>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
