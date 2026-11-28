import type { ReactNode } from "react";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";
import HeroNav from "@/components/originkit/ui/hero-nav";

// Hero version: system, wired. A centred headline among all eleven parts of OriginKit's
// system, each an icon tile with its name. Every tile's trace runs to its own lane and
// plugs into the top of the app window below, so the whole system visibly feeds the
// product; a spark of light runs each trace in turn. Black and white, a soft white glow
// from the top. Traces and tiles share one coordinate box (both placed in %), so they
// stay joined at any width; below 900px they're hidden.
// Spacing lives in the stylesheet: site.css resets margins and padding outside Tailwind.

const css = `
.hsl{position:relative;overflow:clip;background:#050505;border-top:1px solid var(--line)}
.hsl::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(120px,14%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(5,5,5,0) 0%,var(--bg) 100%)}
.hsl-glow{position:absolute;left:50%;top:-30%;width:min(1100px,110%);height:90%;transform:translateX(-50%);pointer-events:none;
  background:radial-gradient(closest-side,rgba(255,255,255,.14),rgba(255,255,255,.04) 55%,transparent 100%)}
.hsl-in{position:relative;z-index:1;padding-top:104px}
.hsl-stage{position:relative;min-height:720px;display:grid;place-items:center}
.hsl-lines{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.hsl-lines .base{fill:none;stroke:rgba(255,255,255,.14);stroke-width:1}
.hsl-lines .spark{fill:none;stroke:#fff;stroke-width:1.5;stroke-linecap:round;stroke-dasharray:7 93;stroke-dashoffset:100;opacity:0;filter:drop-shadow(0 0 4px rgba(255,255,255,.9))}
@media (prefers-reduced-motion:no-preference){
  .hsl-lines .spark{opacity:1;animation:hsl-run 5s cubic-bezier(.45,0,.55,1) infinite}
  @keyframes hsl-run{0%{stroke-dashoffset:100}60%,100%{stroke-dashoffset:0}}
}
.hsl-ring{position:absolute;inset:0;margin:0;padding:0;list-style:none}
.hsl-node{position:absolute;transform:translate(-50%,-22px);display:flex;flex-direction:column;align-items:center;gap:8px}
.hsl-tile{width:44px;height:44px;display:grid;place-items:center;border-radius:12px;color:#fff;
  border:1px solid rgba(255,255,255,.16);background:linear-gradient(180deg,#1c1c1c,#0b0b0b);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 10px 30px -10px rgba(0,0,0,.9)}
.hsl-tile svg{width:19px;height:19px}
.hsl-name{padding:4px 9px;border-radius:7px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.08);
  font:500 12px/1 var(--sans);color:#d4d4d4;white-space:nowrap}
.hsl-port{position:absolute;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:#fff;box-shadow:0 0 6px 1px rgba(255,255,255,.8);z-index:2}
.hsl-copy{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center;max-width:520px;padding-bottom:24px}
.hsl-tag{display:inline-flex;align-items:center;gap:10px;margin-bottom:24px;padding:4px 12px 4px 4px;border:1px solid rgba(255,255,255,.16);border-radius:999px;
  background:rgba(255,255,255,.05);font:500 13px/1 var(--sans);color:#e8e8e8}
.hsl-tag b{padding:5px 9px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);font-weight:500;font-size:12px;color:#fff}
.hsl h2{font:500 clamp(36px,4.2vw,54px)/1.06 var(--sans);letter-spacing:-.045em;
  background:linear-gradient(180deg,#fff 30%,#a8a8a8 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.hsl-lede{max-width:42ch;margin-top:20px;font-size:17px;line-height:1.6;color:#c9c9c9;text-wrap:balance}
.hsl-copy .btn{margin-top:30px}
.hsl-copy .btn-note{color:#bdbdbd}
.hsl-frame{position:relative;margin:0 auto;max-width:1040px;padding:10px 10px 0;border:1px solid rgba(255,255,255,.12);border-bottom:0;border-radius:16px 16px 0 0;
  background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.015))}
.hsl-frame::before{content:"";position:absolute;left:20%;right:20%;top:-1px;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent)}
@media (max-width:900px){
  .hsl-lines,.hsl-ring{display:none}
  .hsl-in{padding-top:128px}.hsl-stage{min-height:0}.hsl-frame{margin-top:56px}
}
@media (max-width:620px){.hsl-frame{padding:6px 6px 0}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

const ic = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const icons: Record<string, ReactNode> = {
  "Design knowledge & skills": <svg {...ic}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15ZM4 20.5A2.5 2.5 0 0 0 6.5 21H20M8 8h8" /></svg>,
  "Design DNA engine": <svg {...ic}><path d="M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12M8.5 7h7M8.5 17h7" /></svg>,
  "Creative tools": <svg {...ic}><path d="m14.5 4.5 5 5L9 20H4v-5L14.5 4.5ZM12 7l5 5" /></svg>,
  "Creative canvas": <svg {...ic}><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4M7 9h4M7 12h7" /></svg>,
  "Component library": <svg {...ic}><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></svg>,
  "Component builder": <svg {...ic}><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><path d="M17 14v6M14 17h6" /></svg>,
  "Multi-agent system": <svg {...ic}><circle cx="12" cy="5.5" r="2.5" /><circle cx="5.5" cy="17.5" r="2.5" /><circle cx="18.5" cy="17.5" r="2.5" /><path d="M10.8 7.7 6.8 15.3M13.2 7.7l4 7.6M8 17.5h8" /></svg>,
  "Design critique engine": <svg {...ic}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></svg>,
  "Animation engine": <svg {...ic}><path d="M3 17c3 0 4-10 7-10s4 10 7 10 3-4 4-4" /><circle cx="10" cy="7" r="1.2" fill="currentColor" /></svg>,
  "Optimization engine": <svg {...ic}><path d="M13 3 5 14h6l-1 7 8-11h-6l1-7Z" /></svg>,
  "Publishing infrastructure": <svg {...ic}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" /></svg>,
};

// The stage's coordinate box is W × H; x and y place each tile's centre there, scattered
// freely around the copy (two sit low, either side of the button's note). Each trace leaves
// its tile sideways, may take a stair [at, drop] (turns down at x `at`, drops `drop` ≥ 2R),
// then runs to its own lane and straight down into the window. On each side a higher tile's
// lane sits nearer the copy, and every tile and label below stays clear of the lanes above
// it, so no trace crosses another or runs through a label.
const W = 1120, H = 720, R = 10;
type Node = [name: string, x: number, y: number, lane: number, step?: [at: number, drop: number]];
const placed: Node[] = [
  ["Design knowledge & skills", 140, 40, 290, [245, 40]],
  ["Design DNA engine", 195, 180, 275],
  ["Creative tools", 70, 305, 260, [170, 40]],
  ["Creative canvas", 175, 440, 245],
  ["Component library", 80, 570, 230, [165, 30]],
  ["Component builder", 430, 640, 525],
  ["Multi-agent system", 1000, 45, 830, [910, 40]],
  ["Design critique engine", 945, 185, 845],
  ["Animation engine", 1050, 320, 860, [970, 45]],
  ["Optimization engine", 965, 460, 875],
  ["Publishing infrastructure", 700, 640, 585],
];

// s is the direction the trace leaves its tile: 1 to the right, -1 to the left.
function trace(x: number, y: number, lane: number, s: number, step?: [number, number]) {
  let d = `M${x + 30 * s} ${y}`;
  if (step) {
    const [at, drop] = step;
    d += ` H${at - R * s} Q${at} ${y} ${at} ${y + R} V${y + drop - R} Q${at} ${y + drop} ${at + R * s} ${y + drop}`;
    y += drop;
  }
  return `${d} H${lane - R * s} Q${lane} ${y} ${lane} ${y + R} V${H}`;
}

const nodes = placed.map(([name, x, y, lane, step]) => ({
  name, x, y, lane, d: trace(x, y, lane, lane > x ? 1 : -1, step),
}));

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export default function HeroSystemLines() {
  return (
    <section className="hsl" aria-labelledby="hsl-h">
      <style>{css}</style>
      <HeroNav home="#hero-system-lines" />
      <div className="hsl-glow" aria-hidden="true" />
      <div className="wrap wide hsl-in">
        <div className="hsl-stage">
          <svg className="hsl-lines" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            {nodes.map((n, i) => (
              <g key={n.name}>
                <path className="base" d={n.d} vectorEffect="non-scaling-stroke" />
                <path className="spark" d={n.d} pathLength={100} vectorEffect="non-scaling-stroke" style={{ animationDelay: `${(i * 0.45).toFixed(2)}s` }} />
              </g>
            ))}
          </svg>
          <ul className="hsl-ring" aria-label="The eleven parts of the OriginKit system">
            {nodes.map((n) => (
              <li key={n.name} className="hsl-node" style={{ left: pct(n.x, W), top: pct(n.y, H) }}>
                <span className="hsl-tile" aria-hidden="true">{icons[n.name]}</span>
                <span className="hsl-name">{n.name}</span>
              </li>
            ))}
            {nodes.map((n) => (
              <li key={`port-${n.name}`} className="hsl-port" aria-hidden="true" style={{ left: pct(n.lane, W), top: "100%" }} />
            ))}
          </ul>
          <div className="hsl-copy">
            <span className="hsl-tag"><b>Beta</b>The future of web design</span>
            <h2 id="hsl-h">If you can imagine it,<br />you can build it.</h2>
            <p className="hsl-lede">
              A new way to design, build and publish high-quality marketing websites with AI.
            </p>
            <a className="btn" href="#join">{apple}Download for macOS</a>
            <p className="btn-note">For Mac with Apple silicon</p>
          </div>
        </div>
        <div className="hsl-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
          <AppWindow />
        </div>
      </div>
    </section>
  );
}
