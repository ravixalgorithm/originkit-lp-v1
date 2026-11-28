// Shared artwork for the hero variations: curved hairline walls, a lit app tile
// with its beam, a receding line floor and a row of the tools OriginKit builds on.

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/* One wall of hairline curves sweeping from the top corner down to the horizon. */
function Wall({ side, count = 46, tint = "255,255,255" }: { side: "left" | "right"; count?: number; tint?: string }) {
  return (
    <svg
      viewBox="0 0 800 900"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        position: "absolute",
        top: 0,
        [side]: 0,
        width: "46%",
        height: "100%",
        transform: side === "right" ? "scaleX(-1)" : undefined,
        WebkitMaskImage: "linear-gradient(180deg,#000 0%,#000 55%,transparent 82%)",
        maskImage: "linear-gradient(180deg,#000 0%,#000 55%,transparent 82%)",
      }}
    >
      {range(count).map((i) => {
        const t = i / count;
        const y0 = -40 + i * 9;
        const x1 = 220 + t * 240;
        const end = 560 + t * 230;
        return (
          <path
            key={i}
            d={`M -20 ${y0} C ${x1} ${y0 + 40}, ${x1 - 60} ${end - 40}, 820 ${end}`}
            fill="none"
            stroke={`rgba(${tint},${0.05 + (1 - t) * 0.16})`}
            strokeWidth={1}
          />
        );
      })}
    </svg>
  );
}

export function Walls({ tint }: { tint?: string }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <Wall side="left" tint={tint} />
      <Wall side="right" tint={tint} />
    </div>
  );
}

/* Fine lines running to a vanishing point, laid on the floor. */
export function Floor({ top = "58%", tint = "255,255,255" }: { top?: string; tint?: string }) {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top, bottom: 0, perspective: "420px", overflow: "hidden", pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: "-60%",
          right: "-60%",
          top: 0,
          height: "220%",
          transformOrigin: "50% 0",
          transform: "rotateX(72deg)",
          backgroundImage: `repeating-linear-gradient(90deg, rgba(${tint},.22) 0 1px, transparent 1px 7px)`,
          WebkitMaskImage: "linear-gradient(180deg,transparent 0%,#000 18%,#000 60%,transparent 100%)",
          maskImage: "linear-gradient(180deg,transparent 0%,#000 18%,#000 60%,transparent 100%)",
        }}
      />
    </div>
  );
}

/* The OriginKit mark in a dark glass tile, lit from above by a narrow beam. */
export function Beacon({ size = 76, glow = "253,90,30" }: { size?: number; glow?: string }) {
  return (
    <div aria-hidden="true" style={{ position: "relative", width: size, height: size, margin: "0 auto" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "50%",
          width: 2,
          height: 140,
          transform: "translateX(-50%)",
          background: `linear-gradient(180deg, transparent, rgba(${glow},.55) 70%, rgba(255,255,255,.9))`,
          filter: "blur(.5px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: size * 3.2,
          height: size * 3.2,
          transform: "translate(-50%,-50%)",
          background: `radial-gradient(closest-side, rgba(${glow},.32), rgba(${glow},.08) 55%, transparent)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "100%",
          width: size * 1.6,
          height: 180,
          transform: "translateX(-50%)",
          background: "linear-gradient(180deg, rgba(255,255,255,.18), transparent)",
          clipPath: "polygon(30% 0,70% 0,100% 100%,0 100%)",
          filter: "blur(6px)",
        }}
      />
      <div
        style={{
          position: "relative",
          width: size,
          height: size,
          borderRadius: size * 0.26,
          display: "grid",
          placeItems: "center",
          background: "linear-gradient(160deg,#3a3a3e,#161617 60%)",
          border: "1px solid rgba(255,255,255,.14)",
          boxShadow: `0 0 0 6px rgba(255,255,255,.03), 0 0 40px rgba(${glow},.35), inset 0 1px 0 rgba(255,255,255,.18)`,
        }}
      >
        <img src="/originkit-logo.svg" alt="" width={size * 0.46} height={size * 0.44} />
      </div>
    </div>
  );
}

const TOOLS = ["Claude", "Next.js", "Tailwind CSS", "GitHub", "React", "macOS"];

export function ToolStrip() {
  return (
    <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 20px" }}>
      <p style={{ font: "400 12px/1.5 var(--mono)", color: "var(--muted)", margin: "0 0 18px", letterSpacing: ".04em" }}>
        Built on tools you already trust
      </p>
      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "14px 44px",
          font: "500 16px/1 var(--sans)",
          color: "var(--ink-2)",
          opacity: 0.75,
        }}
      >
        {TOOLS.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
