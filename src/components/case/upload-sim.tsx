"use client";

import { useState } from "react";

const IMAGE = ["png", "jpg", "jpeg", "gif", "webp", "bmp", "avif"];
const VIDEO = ["mp4", "webm", "mov", "m4v"];
const MiB = 1024 * 1024;

type Check = { name: string; ok: boolean; note: string; status?: number };

/** Mirrors upload_media() in main.py, order of checks included. Runs in the browser; nothing is uploaded. */
export function UploadSim() {
  const [ext, setExt] = useState("mp4");
  const [sizeMb, setSizeMb] = useState(42);
  const [dbFails, setDbFails] = useState(false);

  const isVideo = VIDEO.includes(ext);
  const allowed = IMAGE.includes(ext) || isVideo;
  const cap = isVideo ? 100 : 10;
  const bytes = Math.round(sizeMb * MiB);

  const checks: Check[] = [];
  checks.push({ name: "Extension allow-list", ok: allowed, note: allowed ? `.${ext} → ${isVideo ? "video" : "image"}` : `.${ext} rejected`, status: allowed ? undefined : 400 });
  if (allowed) {
    const chunksRead = Math.min(Math.ceil(bytes / MiB), cap + 1);
    const over = bytes > cap * MiB;
    checks.push({
      name: "Chunked read with cap",
      ok: !over,
      note: over ? `stopped after ${chunksRead} × 1 MiB chunks (cap ${cap} MiB)` : `${Math.max(1, Math.ceil(bytes / MiB))} chunk(s) read`,
      status: over ? 413 : undefined,
    });
    if (!over) {
      const empty = bytes === 0;
      checks.push({ name: "Non-empty", ok: !empty, note: empty ? "empty file" : "ok", status: empty ? 400 : undefined });
      if (!empty) {
        checks.push({ name: "Upload to storage", ok: true, note: `stored as <uuid4>.${ext}, upsert off` });
        checks.push({ name: "Insert metadata", ok: !dbFails, note: dbFails ? "insert failed → stored file removed" : "row written", status: dbFails ? 500 : undefined });
        if (!dbFails) checks.push({ name: "Redirect", ok: true, note: "303 → gallery", status: 303 });
      }
    }
  }

  return (
    <section aria-labelledby="upload-h" className="card overflow-hidden">
      <div className="border-b border-line px-5 py-4">
        <h3 id="upload-h" className="text-sm font-medium">Upload validation walkthrough</h3>
        <p className="mt-0.5 text-xs leading-relaxed text-subtle">Pick a file type and size to see which check stops it. Mirrors main.py; nothing is uploaded.</p>
      </div>
      <div className="grid md:grid-cols-[16rem_1fr]">
        <div className="space-y-4 border-b border-line p-5 md:border-r md:border-b-0">
          <div>
            <label htmlFor="upload-ext" className="text-xs text-muted">File type</label>
            <select id="upload-ext" value={ext} onChange={(e) => setExt(e.target.value)} className="mt-1.5 block w-full rounded-lg border border-line-strong bg-bg px-2.5 py-2 text-sm">
              {[...IMAGE, ...VIDEO, "exe", "svg", "pdf"].map((x) => (
                <option key={x} value={x}>.{x}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="upload-size" className="flex justify-between text-xs text-muted">
              <span>File size</span>
              <span className="font-mono text-fg">{sizeMb} MiB</span>
            </label>
            <input id="upload-size" type="range" min={0} max={150} step={1} value={sizeMb} onChange={(e) => setSizeMb(Number(e.target.value))} className="mt-2 w-full accent-[var(--accent)]" />
          </div>
          <label className="flex items-center gap-2 text-xs text-muted">
            <input type="checkbox" checked={dbFails} onChange={(e) => setDbFails(e.target.checked)} className="accent-[var(--accent)]" />
            Database insert fails
          </label>
        </div>
        <ol className="space-y-2 p-5" aria-live="polite">
          {checks.map((c, i) => (
            <li key={c.name} className="flex items-start gap-3 rounded-lg border border-line px-3 py-2.5 text-sm">
              <span className={`mt-0.5 font-mono text-xs ${c.ok ? "text-ok" : "text-bad"}`} aria-hidden>{c.ok ? "✓" : "✗"}</span>
              <span className="flex-1">
                <span className="font-medium">{i + 1}. {c.name}</span>
                <span className="block text-xs text-muted">{c.note}</span>
              </span>
              {c.status && <span className="rounded-md border border-line px-1.5 font-mono text-xs">{c.status}</span>}
              <span className="sr-only">{c.ok ? "passed" : "failed"}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
