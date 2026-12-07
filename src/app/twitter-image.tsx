import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Madhav Reddy Gundaram · Software Engineer, Generative AI & LLM Applications";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const Node = ({ label, sub, on }: { label: string; sub: string; on?: boolean }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      padding: "14px 18px",
      borderRadius: 14,
      border: `2px solid ${on ? "#8fb0ff" : "#2a2a2e"}`,
      background: on ? "rgba(143,176,255,0.12)" : "#111113",
      width: 190,
    }}
  >
    <div style={{ fontSize: 22, color: "#ededef", fontWeight: 600 }}>{label}</div>
    <div style={{ fontSize: 15, color: "#8a8d94", marginTop: 4 }}>{sub}</div>
  </div>
);

const Arrow = () => <div style={{ width: 36, height: 2, background: "#8fb0ff", margin: "0 8px" }} />;

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(900px 500px at 10% -10%, rgba(110,150,255,0.18), transparent 60%), #0a0a0b",
          color: "#ededef",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", width: 52, height: 52, borderRadius: 12, border: "2px solid #2a2a2e", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 600 }}>MG</div>
          <div style={{ fontSize: 26, color: "#a1a3aa" }}>Madhav Reddy Gundaram</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>Building Intelligent Software.</div>
          <div style={{ fontSize: 64, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05, color: "#80838b" }}>Engineering Reliable Systems.</div>
          <div style={{ fontSize: 26, color: "#a1a3aa", marginTop: 24 }}>Software Engineer · Generative AI & LLM Applications · Full-Stack & Backend</div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <Node label="Rules engine" sub="deterministic" />
          <Arrow />
          <Node label="OpenAI → Claude" sub="failover" on />
          <Arrow />
          <Node label="Schema check" sub="validated output" />
          <Arrow />
          <Node label="PostgreSQL" sub="real catalog" />
        </div>
      </div>
    ),
    size,
  );
}
