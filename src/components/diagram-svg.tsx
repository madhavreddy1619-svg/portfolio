import type { DiagramNode } from "@/content/types";

export const NODE_H = 58;
export const NODE_W = 160;

type Edge = { from: string; to: string; state: "idle" | "active" | "done" };

const KIND_LABEL: Record<NonNullable<DiagramNode["kind"]>, string> = {
  client: "CLIENT",
  service: "SERVICE",
  ai: "MODEL",
  data: "DATA",
  queue: "STREAM",
  guard: "GUARD",
};

function clip(cx: number, cy: number, tx: number, ty: number, w: number, h: number) {
  // Point where the ray from (cx,cy) toward (tx,ty) leaves a w×h box centred on (cx,cy).
  const dx = tx - cx;
  const dy = ty - cy;
  if (dx === 0 && dy === 0) return { x: cx, y: cy };
  const sx = dx !== 0 ? w / 2 / Math.abs(dx) : Infinity;
  const sy = dy !== 0 ? h / 2 / Math.abs(dy) : Infinity;
  const s = Math.min(sx, sy);
  return { x: cx + dx * s, y: cy + dy * s };
}

/**
 * Pure SVG system diagram. Scales with its container via viewBox.
 * Highlight state is passed in, so the same renderer serves the hero and the case studies.
 */
export function DiagramSvg({
  id,
  width,
  height,
  nodes,
  edges,
  activeNodes,
  title,
  onNodeClick,
}: {
  id: string;
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: Edge[];
  activeNodes: Set<string>;
  title: string;
  onNodeClick?: (nodeId: string) => void;
}) {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const center = (n: DiagramNode) => ({ x: n.x + (n.w ?? NODE_W) / 2, y: n.y + NODE_H / 2 });

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={title} className="h-auto w-full select-none">
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--line-strong)" />
        </marker>
        <marker id={`${id}-arrow-on`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--accent)" />
        </marker>
      </defs>

      {edges.map((e, i) => {
        const a = byId[e.from];
        const b = byId[e.to];
        if (!a || !b) return null;
        const ca = center(a);
        const cb = center(b);
        const p1 = clip(ca.x, ca.y, cb.x, cb.y, (a.w ?? NODE_W) + 8, NODE_H + 8);
        const p2 = clip(cb.x, cb.y, ca.x, ca.y, (b.w ?? NODE_W) + 14, NODE_H + 14);
        const on = e.state !== "idle";
        const common = {
          stroke: on ? "var(--accent)" : "var(--line-strong)",
          strokeWidth: on ? 2 : 1.25,
          strokeOpacity: e.state === "done" ? 0.55 : 1,
          className: e.state === "active" ? "edge-active" : undefined,
          markerEnd: `url(#${id}-${on ? "arrow-on" : "arrow"})`,
          style: { transition: "stroke 250ms, stroke-width 250ms" },
          fill: "none",
        };
        // Long same-row edges arc over the nodes in between instead of crossing them.
        if (Math.abs(ca.y - cb.y) < 5 && Math.abs(ca.x - cb.x) > 450) {
          const top = Math.min(a.y, b.y);
          const d = `M ${ca.x} ${top - 4} C ${ca.x} ${top - 70}, ${cb.x} ${top - 70}, ${cb.x} ${top - 8}`;
          return <path key={`${e.from}-${e.to}-${i}`} d={d} {...common} />;
        }
        return (
          <line
            key={`${e.from}-${e.to}-${i}`}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke={on ? "var(--accent)" : "var(--line-strong)"}
            strokeWidth={on ? 2 : 1.25}
            strokeOpacity={e.state === "done" ? 0.55 : 1}
            className={e.state === "active" ? "edge-active" : undefined}
            markerEnd={`url(#${id}-${on ? "arrow-on" : "arrow"})`}
            style={{ transition: "stroke 250ms, stroke-width 250ms" }}
          />
        );
      })}

      {nodes.map((n) => {
        const on = activeNodes.has(n.id);
        const w = n.w ?? NODE_W;
        const interactive = Boolean(onNodeClick);
        return (
          <g
            key={n.id}
            transform={`translate(${n.x} ${n.y})`}
            onClick={interactive ? () => onNodeClick?.(n.id) : undefined}
            style={{ cursor: interactive ? "pointer" : undefined }}
          >
            <rect
              width={w}
              height={NODE_H}
              rx={12}
              fill={on ? "var(--accent-soft)" : "var(--bg-elev)"}
              stroke={on ? "var(--accent)" : "var(--line-strong)"}
              strokeWidth={on ? 1.5 : 1}
              style={{ transition: "fill 250ms, stroke 250ms" }}
            />
            {n.kind && (
              <text x={12} y={16} fontSize={8.5} letterSpacing={1.2} fill="var(--fg-subtle)" fontFamily="var(--font-geist-mono)">
                {KIND_LABEL[n.kind]}
              </text>
            )}
            <text x={12} y={34} fontSize={14} fontWeight={600} fill="var(--fg)">
              {n.label}
            </text>
            {n.sub && (
              <text x={12} y={49} fontSize={10.5} fill="var(--fg-muted)" fontFamily="var(--font-geist-mono)">
                {n.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
