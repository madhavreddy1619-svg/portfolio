"use client";

import { useState } from "react";

type Msg = { id: string; user: string; acked: boolean };
type Notif = { eventId: string; user: string; status: "SENT" | "FAILED"; retries: number };

const NAMES = ["ada", "grace", "linus", "barbara", "ken", "margaret"];
const MAX_RETRIES = 3;

/**
 * Teaching simulation of the worker loop in notification-service/app/worker.py.
 * Not connected to Redis; it reproduces the ordering of XADD → XREADGROUP → INSERT → deliver → XACK.
 */
export function StreamSim() {
  const [seq, setSeq] = useState(0);
  const [failDelivery, setFailDelivery] = useState(false);
  const [stream, setStream] = useState<Msg[]>([]);
  const [notifs, setNotifs] = useState<Notif[]>([]);
  const [log, setLog] = useState<string[]>(["Worker started · group notification-workers on user-events"]);

  const process = (msg: Msg, currentNotifs: Notif[], lines: string[]) => {
    lines.push(`XREADGROUP → ${msg.id}`);
    lines.push(`INSERT events (${msg.id})`);
    if (currentNotifs.some((n) => n.eventId === msg.id)) {
      lines.push(`UNIQUE(event_id) hit → duplicate, skip notification`);
      lines.push(`XACK ${msg.id}`);
      return { acked: true, notif: null };
    }
    if (!failDelivery) {
      lines.push(`deliver attempt 1/${MAX_RETRIES} → SENT`);
      lines.push(`XACK ${msg.id}`);
      return { acked: true, notif: { eventId: msg.id, user: msg.user, status: "SENT" as const, retries: 0 } };
    }
    for (let a = 1; a <= MAX_RETRIES; a++) lines.push(`deliver attempt ${a}/${MAX_RETRIES} → error`);
    lines.push(`status FAILED · message left pending (no XACK)`);
    return { acked: false, notif: { eventId: msg.id, user: msg.user, status: "FAILED" as const, retries: MAX_RETRIES } };
  };

  const signup = () => {
    const id = `${1733540000000 + seq}-0`;
    const msg: Msg = { id, user: NAMES[seq % NAMES.length], acked: false };
    const lines = [`POST /users/signup → 201 · XADD user-events ${id}`];
    const r = process(msg, notifs, lines);
    msg.acked = r.acked;
    setSeq(seq + 1);
    setStream((s) => [...s, msg].slice(-6));
    if (r.notif) setNotifs((n) => [...n, r.notif!].slice(-6));
    setLog((l) => [...l, ...lines].slice(-12));
  };

  const redeliver = () => {
    const last = stream.at(-1);
    if (!last) return;
    const lines = [`Redelivery of ${last.id} (e.g. worker crashed before XACK)`];
    const r = process(last, notifs, lines);
    setStream((s) => s.map((m) => (m.id === last.id ? { ...m, acked: m.acked || r.acked } : m)));
    setLog((l) => [...l, ...lines].slice(-12));
  };

  return (
    <section aria-labelledby="stream-h" className="card overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <h3 id="stream-h" className="text-sm font-medium">Event pipeline simulator</h3>
          <p className="mt-0.5 max-w-xl text-xs leading-relaxed text-subtle">
            Reproduces the worker’s ordering in the browser (no Redis). Try a failing delivery, then a redelivered duplicate.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-5 py-3">
        <button type="button" onClick={signup} className="btn-primary !py-1.5 text-xs">Sign up a user</button>
        <button type="button" onClick={redeliver} disabled={!stream.length} className="btn-secondary !py-1.5 text-xs disabled:opacity-40">Redeliver last event</button>
        <label className="ml-auto flex items-center gap-2 text-xs text-muted">
          <input type="checkbox" checked={failDelivery} onChange={(e) => setFailDelivery(e.target.checked)} className="accent-[var(--accent)]" />
          Delivery fails
        </label>
      </div>
      <div className="grid gap-px bg-line md:grid-cols-3">
        <div className="bg-elev p-4">
          <p className="eyebrow">Stream · user-events</p>
          <ul className="mt-3 space-y-1.5 font-mono text-[0.7rem]">
            {stream.length === 0 && <li className="text-subtle">empty</li>}
            {stream.map((m) => (
              <li key={m.id} className="flex justify-between gap-2 rounded-md border border-line px-2 py-1">
                <span className="truncate">{m.id} · {m.user}</span>
                <span className={m.acked ? "text-ok" : "text-warn"}>{m.acked ? "acked" : "pending"}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-elev p-4">
          <p className="eyebrow">notifications table</p>
          <ul className="mt-3 space-y-1.5 font-mono text-[0.7rem]">
            {notifs.length === 0 && <li className="text-subtle">no rows</li>}
            {notifs.map((n) => (
              <li key={n.eventId} className="flex justify-between gap-2 rounded-md border border-line px-2 py-1">
                <span className="truncate">{n.user} · retries {n.retries}</span>
                <span className={n.status === "SENT" ? "text-ok" : "text-bad"}>{n.status}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-sunken p-4">
          <p className="eyebrow">Worker log</p>
          <ol className="mt-3 space-y-0.5 font-mono text-[0.66rem] leading-relaxed text-muted" aria-live="polite">
            {log.map((l, i) => (
              <li key={i} className={l.includes("FAILED") || l.includes("error") ? "text-warn" : l.includes("UNIQUE") ? "text-accent" : undefined}>{l}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
