import type { ReactNode } from "react";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";
import HeroNav from "@/components/originkit/ui/hero-nav";

// Hero version: system. A centred headline flanked by all eleven parts of OriginKit's
// system, each an icon tile with its name, scattered freely around the copy above the
// app window. Black and white, a soft white glow from the top. Tiles are placed in % of
// one coordinate box, so the scatter keeps its shape at any width; below 900px they're hidden.
// Spacing lives in the stylesheet: site.css resets margins and padding outside Tailwind.

const css = `
.hsy{position:relative;overflow:clip;background:#050505;border-top:1px solid var(--line)}
.hsy::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(120px,14%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(5,5,5,0) 0%,var(--bg) 100%)}
.hsy-glow{position:absolute;left:50%;top:-30%;width:min(1100px,110%);height:90%;transform:translateX(-50%);pointer-events:none;
  background:radial-gradient(closest-side,rgba(255,255,255,.14),rgba(255,255,255,.04) 55%,transparent 100%)}
.hsy-in{position:relative;z-index:1;padding-top:104px}
.hsy-stage{position:relative;min-height:600px;display:grid;place-items:center}
.hsy-ring{position:absolute;inset:0;margin:0;padding:0;list-style:none}
.hsy-node{position:absolute;transform:translate(-50%,-22px);display:flex;flex-direction:column;align-items:center;gap:8px}
.hsy-tile{width:44px;height:44px;display:grid;place-items:center;border-radius:12px;color:#fff;
  border:1px solid rgba(255,255,255,.16);background:linear-gradient(180deg,#1c1c1c,#0b0b0b);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 10px 30px -10px rgba(0,0,0,.9)}
.hsy-tile svg{width:19px;height:19px}
.hsy-name{padding:4px 9px;border-radius:7px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.08);
  font:500 12px/1 var(--sans);color:#d4d4d4;white-space:nowrap}
.hsy-copy{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center;max-width:520px;padding-bottom:24px}
.hsy-tag{display:inline-flex;align-items:center;gap:10px;margin-bottom:24px;padding:4px 12px 4px 4px;border:1px solid rgba(255,255,255,.16);border-radius:999px;
  background:rgba(255,255,255,.05);font:500 13px/1 var(--sans);color:#e8e8e8}
.hsy-tag b{padding:5px 9px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);font-weight:500;font-size:12px;color:#fff}
.hsy h2{font:500 clamp(38px,4.6vw,60px)/1.04 var(--sans);letter-spacing:-.045em;
  background:linear-gradient(180deg,#fff 30%,#a8a8a8 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.hsy-lede{max-width:42ch;margin-top:20px;font-size:17px;line-height:1.6;color:#c9c9c9;text-wrap:balance}
.hsy-copy .btn{margin-top:30px}
.hsy-copy .btn-note{color:#bdbdbd}
.hsy-frame{position:relative;margin:0 auto;max-width:1040px;padding:10px 10px 0;border:1px solid rgba(255,255,255,.12);border-bottom:0;border-radius:16px 16px 0 0;
  background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.015))}
.hsy-frame::before{content:"";position:absolute;left:20%;right:20%;top:-1px;height:1px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent)}
@media (max-width:900px){
  .hsy-ring{display:none}
  .hsy-in{padding-top:128px}.hsy-stage{min-height:0}.hsy-frame{margin-top:56px}
}
@media (max-width:620px){.hsy-frame{padding:6px 6px 0}}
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
// freely around the copy (it fills about x 340–780, y 85–500), no two in a row or column.
const W = 1120, H = 600;
const placed: [name: string, x: number, y: number][] = [
  ["Design knowledge & skills", 140, 55],
  ["Design DNA engine", 290, 185],
  ["Creative tools", 65, 280],
  ["Creative canvas", 225, 395],
  ["Component library", 105, 520],
  ["Component builder", 340, 540],
  ["Multi-agent system", 930, 45],
  ["Design critique engine", 1030, 175],
  ["Animation engine", 860, 300],
  ["Optimization engine", 1040, 410],
  ["Publishing infrastructure", 805, 520],
];

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export default function HeroSystem() {
  return (
    <section className="hsy" aria-labelledby="hsy-h">
      <style>{css}</style>
      <HeroNav home="#hero-system" />
      <div className="hsy-glow" aria-hidden="true" />
      <div className="wrap wide hsy-in">
        <div className="hsy-stage">
          <ul className="hsy-ring" aria-label="The eleven parts of the OriginKit system">
            {placed.map(([name, x, y]) => (
              <li key={name} className="hsy-node" style={{ left: pct(x, W), top: pct(y, H) }}>
                <span className="hsy-tile" aria-hidden="true">{icons[name]}</span>
                <span className="hsy-name">{name}</span>
              </li>
            ))}
          </ul>
          <div className="hsy-copy">
            <span className="hsy-tag"><b>Beta</b>The future of web design</span>
            <h2 id="hsy-h">If you can imagine it,<br />you can build it.</h2>
            <p className="hsy-lede">
              A new way to design, build and publish high-quality marketing websites with AI.
            </p>
            <a className="btn" href="#join">{apple}Download for macOS</a>
            <p className="btn-note">For Mac with Apple silicon</p>
          </div>
        </div>
        <div className="hsy-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
          <AppWindow />
        </div>
      </div>
    </section>
  );
}
