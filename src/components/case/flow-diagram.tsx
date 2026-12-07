"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Diagram } from "@/content/types";
import { DiagramSvg } from "../diagram-svg";

export function FlowDiagram({ diagram, repo, branch }: { diagram: Diagram; repo: string; branch: string }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const total = diagram.steps.length;
  const current = diagram.steps[step];

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (step >= total - 1) setPlaying(false);
      else setStep((s) => s + 1);
    }, 3200);
    return () => clearTimeout(t);
  }, [playing, step, total]);

  const { edges, activeNodes } = useMemo(() => {
    const seen = new Set<string>();
    const unique = diagram.steps.filter((s) => {
      const k = `${s.from}>${s.to}`;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    const doneKeys = new Set(diagram.steps.slice(0, step).map((s) => `${s.from}>${s.to}`));
    return {
      edges: unique.map((s) => ({
        from: s.from,
        to: s.to,
        state: (s.from === current.from && s.to === current.to ? "active" : doneKeys.has(`${s.from}>${s.to}`) ? "done" : "idle") as
          | "active"
          | "done"
          | "idle",
      })),
      activeNodes: new Set([current.from, current.to]),
    };
  }, [diagram.steps, step, current]);

  const onNodeClick = (nodeId: string) => {
    const idx = diagram.steps.findIndex((s) => s.to === nodeId || s.from === nodeId);
    if (idx >= 0) {
      setPlaying(false);
      setStep(idx);
    }
  };

  return (
    <figure className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div>
          <p className="text-sm font-medium">{diagram.title}</p>
          <p className="text-xs text-subtle">{diagram.caption}</p>
        </div>
        <div className="flex items-center gap-1">
          <button type="button" className="inline-flex size-8 items-center justify-center rounded-full border border-line text-muted hover:text-fg disabled:opacity-40" onClick={() => { setPlaying(false); setStep((s) => Math.max(0, s - 1)); }} disabled={step === 0} aria-label="Previous step">
            <ChevronLeft className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-line px-3 text-xs text-muted hover:text-fg"
            onClick={() => {
              if (!playing && step >= total - 1) setStep(0);
              setPlaying((p) => !p);
            }}
            aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
          >
            {playing ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" className="inline-flex size-8 items-center justify-center rounded-full border border-line text-muted hover:text-fg disabled:opacity-40" onClick={() => { setPlaying(false); setStep((s) => Math.min(total - 1, s + 1)); }} disabled={step === total - 1} aria-label="Next step">
            <ChevronRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>

      <div>
        <div className="overflow-x-auto bg-sunken/60 p-4 sm:p-6">
          <div className="min-w-[620px]">
            <DiagramSvg
              id={diagram.id}
              width={diagram.width}
              height={diagram.height}
              nodes={diagram.nodes}
              edges={edges}
              activeNodes={activeNodes}
              title={`${diagram.title}: ${diagram.steps.map((s, i) => `${i + 1}. ${s.title}`).join("; ")}`}
              onNodeClick={onNodeClick}
            />
          </div>
        </div>

        <div className="grid border-t border-line md:grid-cols-[1fr_1fr]">
          <div className="p-5" aria-live="polite">
            <p className="font-mono text-xs text-accent">
              Step {step + 1} / {total}
            </p>
            <h3 className="mt-1.5 text-base font-semibold tracking-tight">{current.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{current.detail}</p>
            {current.ref && (
              <a href={`${repo}/blob/${branch}/${current.ref}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-mono text-[0.72rem] text-subtle hover:text-accent">
                {current.ref}
              </a>
            )}
          </div>
          <ol className="border-t border-line p-2 md:border-t-0 md:border-l">
            {diagram.steps.map((s, i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => { setPlaying(false); setStep(i); }}
                  aria-current={i === step ? "step" : undefined}
                  className={`flex w-full items-baseline gap-2.5 rounded-lg px-3 py-1.5 text-left text-[0.8rem] transition-colors ${
                    i === step ? "bg-accent-soft text-fg" : "text-muted hover:bg-fg/[0.04] hover:text-fg"
                  }`}
                >
                  <span className={`font-mono text-[0.7rem] ${i === step ? "text-accent" : "text-subtle"}`}>{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </figure>
  );
}
