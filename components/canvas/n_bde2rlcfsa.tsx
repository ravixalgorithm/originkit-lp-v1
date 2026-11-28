"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
// Our System, option H: Web C's circuit (the OriginKit engine as a chip, eleven traces out to the
// systems, signals running in, the chip taking each one's colour) set in Web G's board: the hero's
// frosted frame round a graphite app window with a dotted canvas. Behind it, the opposite of the hero's
// light: the section starts pure black, flowing on from the showcase above, and a warm light rises from
// below over a faint grid floor drifting toward the viewer, as if the engine were running underneath.

const css = `
@property --h{syntax:"<number>";inherits:true;initial-value:330}
.wc{--h:330;transition:--h .28s ease-out;background:#000;isolation:isolate}

/* the background: black at the top, a warm light rising from below, a grid floor in perspective */
.wh-bg{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden;
  -webkit-mask-image:linear-gradient(180deg,#000 0%,#000 86%,transparent 100%);mask-image:linear-gradient(180deg,#000 0%,#000 86%,transparent 100%)}
.wh-rise{position:absolute;left:-10%;right:-10%;top:20%;bottom:0;background:
  radial-gradient(48% 52% at 50% 78%,rgba(253,90,30,.36),rgba(253,90,30,.12) 45%,transparent 75%),
  radial-gradient(75% 38% at 50% 82%,rgba(255,173,47,.12),transparent 70%)}
.wh-floor{position:absolute;left:-40%;right:-40%;bottom:2%;height:62%;transform-origin:50% 100%;transform:perspective(520px) rotateX(64deg);
  background-image:linear-gradient(rgba(255,160,100,.34) 1px,transparent 1px),linear-gradient(90deg,rgba(255,160,100,.34) 1px,transparent 1px);background-size:64px 64px;
  animation:whDrift 6s linear infinite;
  -webkit-mask-image:radial-gradient(60% 100% at 50% 100%,#000 20%,transparent 75%),linear-gradient(0deg,#000 35%,transparent 88%);-webkit-mask-composite:source-in;
  mask-image:radial-gradient(60% 100% at 50% 100%,#000 20%,transparent 75%),linear-gradient(0deg,#000 35%,transparent 88%);mask-composite:intersect}
@keyframes whDrift{to{background-position:0 64px}}
.wh-bg::after{content:"";position:absolute;left:0;right:0;top:0;height:30%;background:linear-gradient(#000,transparent)}

/* Web G's board: the frosted frame, the app window, its bar */
.wh-frame{padding:10px;border:1px solid rgba(255,255,255,.12);border-radius:18px;background:rgba(255,255,255,.04);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.wh-win{background:#0e0e0f;border:1px solid #2a2a2d;border-radius:12px;overflow:hidden;box-shadow:0 50px 120px -40px rgba(253,90,30,.3),0 30px 60px -30px rgba(0,0,0,.8)}
.wh-bar{display:flex;align-items:center;gap:12px;height:44px;padding:0 10px 0 14px;border-bottom:1px solid #222;background:#121212;font-size:13px;color:#d6d3cd}
.wh-dots{display:flex;gap:7px}.wh-dots i{width:11px;height:11px;border-radius:50%;background:#3d3d40}
.wh-bar b{font-weight:500;color:#f2f1ee;margin-left:6px}
.wh-bar-r{margin-left:auto;display:flex;gap:6px}
.wh-chip{height:28px;padding:0 12px;border-radius:999px;background:#1e1e1f;border:1px solid #2e2e30;display:flex;align-items:center;gap:7px;font-size:12px;color:#d6d3cd;white-space:nowrap}
.wh-chip i{width:6px;height:6px;border-radius:50%;background:#58c26c;box-shadow:0 0 0 3px rgba(88,194,108,.15)}
.wh-chip.now i{background:hsl(var(--h) 90% 68%);box-shadow:0 0 0 3px hsl(var(--h) 90% 60% / .18),0 0 8px hsl(var(--h) 90% 62%);transition:background .3s}
.wh-chip.now em{font-style:normal;color:#f2f1ee;display:inline-block;min-width:13ch;animation:wcIn .4s var(--ease)}
.wh-chip.w{background:#fff;border-color:#fff;color:#111;font-weight:500}

/* a signal: a bright head with a soft glow, leaving the card and speeding up into the chip */
.wc-sg{fill:none;stroke:hsl(var(--c) 95% 80%);stroke-width:3;stroke-linecap:round;stroke-dasharray:8 400;stroke-dashoffset:-100;animation:wcGo var(--d) cubic-bezier(.4,0,.85,.7) forwards}
.wc-sg.glow{stroke:hsl(var(--c) 95% 65%);stroke-width:9;stroke-dasharray:16 400;opacity:.28}
@keyframes wcGo{from{stroke-dashoffset:-100}to{stroke-dashoffset:10}}
/* the pin a signal lands on flashes in its colour */
.wc-pf{fill:hsl(var(--c) 95% 78%);animation:wcPf .7s ease-out forwards}
@keyframes wcPf{from{opacity:1}to{opacity:0}}
/* each hit flashes the chip outward; hits close together overlap, so a run of them reads as a run */
.wc-flash{position:absolute;inset:0;z-index:-1;border-radius:24%;pointer-events:none;box-shadow:0 0 0 2px hsl(var(--c) 95% 72% / .8),0 0 46px hsl(var(--c) 95% 62% / .7);animation:wcFlash .75s cubic-bezier(.2,.7,.3,1) forwards}
@keyframes wcFlash{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(1.32)}}
.wc-rim.wc-pop{animation:wcPop .45s cubic-bezier(.2,.7,.3,1)}
@keyframes wcPop{0%{transform:scale(1)}30%{transform:scale(1.035);filter:brightness(1.35)}100%{transform:scale(1);filter:none}}
/* a card about to send: lit, with a ring going out from it */
.wc-n.on::after{content:"";position:absolute;inset:-1px;border-radius:inherit;border:1px solid hsl(var(--c) 90% 70%);animation:wcSend .8s ease-out forwards;pointer-events:none}
@keyframes wcSend{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(1.12,1.4)}}
/* the sound switch */
.wc-snd{position:absolute;right:20px;top:16px;z-index:3;display:inline-flex;align-items:center;gap:7px;height:28px;padding:0 11px;border:1px solid var(--line);border-radius:999px;background:rgba(255,255,255,.03);font:400 11px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);cursor:pointer;transition:color .3s,border-color .3s}
.wc-snd svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.wc-snd:hover,.wc-snd.on{color:var(--ink-2);border-color:var(--line-2)}
.wc .s4-top{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:72px}
.wc .s4-top .ks-lede{justify-self:end}
.wc .s4-top .ks-h{font-size:clamp(28px,3.4vw,44px)}

.wc-stage{position:relative;padding:44px 32px 40px;overflow:hidden;background:
  radial-gradient(30% 40% at 50% 50%,hsl(var(--h) 80% 50% / .07),transparent 70%),
  radial-gradient(circle,rgba(255,255,255,.07) 1px,transparent 1.3px) 0 0/22px 22px,#0e0e0f}
.wc-stage::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(80% 90% at 50% 50%,transparent 55%,rgba(14,14,15,.92) 100%)}
.wc-map{z-index:1}
.wc-now{position:absolute;left:32px;top:28px;z-index:3;display:flex;flex-direction:column;gap:8px;max-width:230px}
.wc-now span{display:flex;align-items:center;gap:8px;font:400 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.wc-now span i{width:6px;height:6px;border-radius:50%;background:hsl(var(--h) 90% 72%);box-shadow:0 0 8px hsl(var(--h) 90% 62%)}
.wc-now span b{font-weight:400;color:var(--ink-2)}
.wc-now p{font-size:14px;line-height:1.45;color:var(--ink-2);animation:wcIn .5s var(--ease)}
.wc-key{position:absolute;right:32px;top:28px;z-index:3;font:400 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}

.wc-map{position:relative;width:100%;max-width:1040px;margin:0 auto;aspect-ratio:1000/660}
.wc-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.wc-svg path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.wc-tr{stroke:rgba(255,255,255,.11);stroke-width:1.2;transition:stroke .6s}
.wc-tr.on{stroke:hsl(var(--c) 85% 70% / .55)}
.wc-dd{stroke:rgba(255,255,255,.08);stroke-width:1.2}
.wc-end{fill:rgba(255,255,255,.14)}
/* the lit segment running along a trace, toward the chip */
.wc-pl{stroke:hsl(var(--c) 90% 72%);stroke-width:2.6;stroke-dasharray:7 120;stroke-dashoffset:-100;animation:wcRun var(--d,2.8s) linear infinite;opacity:.75}
.wc-pl.on{stroke-width:3;opacity:1;stroke:hsl(var(--c) 95% 80%)}
.wc-pl.dim{stroke:rgba(255,214,180,.55);stroke-width:2.2;opacity:.6}
@keyframes wcRun{from{stroke-dashoffset:-100}to{stroke-dashoffset:8}}
.wc-pin{fill:rgba(255,255,255,.16);transition:fill .6s}
.wc-pin.on{fill:hsl(var(--c) 90% 78%)}

/* the chip */
.wc-core{position:absolute;left:50%;top:50%;z-index:2;width:18%;aspect-ratio:1;transform:translate(-50%,-50%);padding:5.5%;padding:0;border-radius:24%}
.wc-core::before{content:"";position:absolute;z-index:-1;left:50%;top:50%;width:260%;height:260%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,transparent 30%,hsl(var(--h) 90% 58% / .2) 42%,hsl(var(--h) 90% 55% / .05) 65%,transparent);pointer-events:none}
.wc-rim{position:absolute;inset:0;border-radius:24%;padding:6%;background:linear-gradient(160deg,hsl(var(--h) 40% 88% / .75),rgba(255,255,255,.12) 30%,rgba(255,255,255,.04) 60%,hsl(var(--h) 60% 70% / .4));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 34px hsl(var(--h) 90% 60% / .35),0 40px 70px -24px #000}
.wc-well{position:relative;display:grid;place-items:center;width:100%;height:100%;border-radius:20%;overflow:hidden;background:radial-gradient(110% 80% at 50% 0%,#2a2428 0%,#121014 45%,#0a0a0b 100%),#0a0a0b;box-shadow:inset 0 3px 12px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,255,255,.06)}
.wc-well > svg{grid-area:1/1;width:44%;height:44%;overflow:visible}
.wc-lg-a{stop-color:hsl(calc(var(--h) + 22) 100% 74%)}
.wc-lg-b{stop-color:hsl(var(--h) 95% 58%)}
.wc-well .c{filter:drop-shadow(0 2px 6px rgba(0,0,0,.6)) drop-shadow(0 0 10px hsl(var(--h) 90% 60% / .35))}
.wc-hit .wc-rim{animation:wcHit .9s var(--ease)}
@keyframes wcHit{40%{filter:brightness(1.3)}}

/* the systems: a pill each, where its trace ends */
.wc-n{position:absolute;z-index:2;display:flex;align-items:center;gap:10px;width:max-content;white-space:nowrap;min-height:46px;padding:6px 16px 6px 6px;transform:translate(-50%,-50%);border:1px solid var(--line);border-radius:14px;background:#0b0b0c;cursor:pointer;text-align:left;transition:border-color .5s,box-shadow .5s}
.wc-n.a-r{transform:translate(-100%,-50%)}
.wc-n.a-l{transform:translate(0,-50%)}
.wc-g{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:radial-gradient(110% 80% at 50% 0%,#1c1a1f 0%,#0e0e10 60%,#0a0a0b 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07);transition:background .5s}
.wc-i{width:16px;height:16px;fill:none;stroke:hsl(var(--c) 50% 70%);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:stroke .5s}
.wc-nm{min-width:0;font:450 13px/1.25 var(--sans);color:var(--muted);transition:color .5s}
.wc-nm small{margin-left:6px;font:400 9px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;border:1px dashed var(--line-2);border-radius:999px;padding:2px 5px;vertical-align:1px}
.wc-n:hover .wc-nm{color:var(--ink-2)}
.wc-n.on{border-color:hsl(var(--c) 85% 70% / .7);box-shadow:0 0 0 4px hsl(var(--c) 90% 65% / .08),0 0 24px hsl(var(--c) 90% 60% / .25)}
.wc-n.on .wc-g{background:radial-gradient(90% 70% at 50% 115%,hsl(var(--c) 85% 58% / .55),transparent 72%),#0e0e10}
.wc-n.on .wc-i{stroke:#fff}
.wc-n.on .wc-nm{color:var(--ink)}

.wc-foot{position:relative;display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:28px}
.wc-foot p{max-width:64ch;font-size:15px;line-height:1.55;color:var(--ink-2)}
.wc-foot span{font:400 12px/1.5 var(--mono);color:var(--muted);white-space:nowrap}

@keyframes wcIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.wc:not(.vis) *{animation-play-state:paused}

@media (max-width:1024px){
  .wc .s4-top{grid-template-columns:1fr;gap:20px;margin-bottom:56px}
  .wc .s4-top .ks-lede{justify-self:start}
  .wc-now,.wc-key{position:static;max-width:none;margin-bottom:16px}
  .wc-n{gap:8px;padding-right:10px;min-height:38px}
  .wc-g{width:26px;height:26px}
  .wc-nm{font-size:11.5px}
}
@media (max-width:760px){
  .wh-frame{padding:6px}
  .wh-bar-r .wh-chip:not(.w){display:none}
  .wh-floor{height:40%}
  .wc-stage{padding:28px 18px 28px}
  .wc-map{aspect-ratio:auto;display:flex;flex-direction:column;align-items:center;gap:36px}
  .wc-svg{display:none}
  .wc-core{position:relative;left:auto;top:auto;width:150px;transform:none;margin-top:16px}
  .wc-nodes{display:grid;grid-template-columns:1fr;gap:10px;width:100%}
  .wc-n,.wc-n.a-r,.wc-n.a-l{position:relative;left:auto!important;top:auto!important;width:auto;transform:none}
  .wc-foot{flex-direction:column;align-items:flex-start;gap:10px}
}
@media (prefers-reduced-motion:reduce){.wh-floor{animation:none}.wc-pl{display:none}.wc-hit .wc-rim,.wc-now p{animation:none}}
`;

const I = (d: ReactNode) => <svg className="wc-i" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

type Sys = { name: string; ic: ReactNode; soon?: boolean; made: string };
const systems: Sys[] = [
  { name: "Design knowledge & skills", made: "Sets the type, the spacing and the words.", ic: <><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h11" /></> },
  { name: "Design DNA engine", made: "Takes a brand's look from a reference.", ic: <><path d="M7 3c0 6 10 6 10 9s-10 3-10 9" /><path d="M17 3c0 6-10 6-10 9s10 3 10 9" /><path d="M8.5 7h7M8.5 17h7" /></> },
  { name: "Component library", made: "Hundreds of parts, restyled to the brand.", ic: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></> },
  { name: "Creative tools", made: "Logos and artwork, made on the spot.", ic: <><path d="M4 20 14 10" /><path d="m15 3 1.4 3.1L19.5 7.5l-3.1 1.4L15 12l-1.4-3.1-3.1-1.4 3.1-1.4z" /></> },
  { name: "Component builder", made: "Builds the piece nobody has made yet.", ic: <><path d="m8 6-5 6 5 6" /><path d="m16 6 5 6-5 6" /><path d="m13.5 4-3 16" /></> },
  { name: "Animation engine", made: "Motion that feels considered, not busy.", ic: <path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3.5-4 5-4" /> },
  { name: "Design critique engine", made: "Looks at the page and fixes what's off.", ic: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> },
  { name: "Creative canvas", made: "Versions side by side, to compare.", ic: <><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="16" rx="1.5" /><rect x="3" y="13" width="8" height="7" rx="1.5" /></> },
  { name: "Multi-agent system", made: "Several hands on one page, at once.", ic: <><circle cx="12" cy="6" r="2.6" /><circle cx="5.5" cy="17.5" r="2.6" /><circle cx="18.5" cy="17.5" r="2.6" /><path d="M10.6 8.2 7 15.2M13.4 8.2l3.6 7M8.1 17.5h7.8" /></> },
  { name: "Optimization engine", made: "Tunes the page as visitors use it.", ic: <><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 18 4-6" /></> },
  { name: "Publishing infrastructure", made: "A live address, in one click.", ic: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></> },
];
const N = systems.length;
const HUES = [330, 25, 205, 270, 160, 45, 300, 190, 225, 120, 285];

// The board, 1000×660. The chip is 180 square at the centre (sides at x 410/590, y 240/420), with
// five pins a side at -60…60 from the middle; traces start at the pins' outer ends (14 out).
const W = 1000, H = 660, CX = 500, CY = 330, HALF = 90, PIN = 14;
const OFF = [-60, -30, 0, 30, 60];
type Side = "T" | "R" | "B" | "L";
const pinEnd = (s: Side, o: number): [number, number] =>
  s === "T" ? [CX + o, CY - HALF - PIN] : s === "B" ? [CX + o, CY + HALF + PIN] : s === "L" ? [CX - HALF - PIN, CY + o] : [CX + HALF + PIN, CY + o];

// A right-angled route with each corner cut at 45°, as on a circuit board.
type P = [number, number];
function route(pts: P[], c = 18) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i - 1], [px, py] = pts[i], [bx, by] = pts[i + 1];
    const la = Math.hypot(px - ax, py - ay) || 1, lb = Math.hypot(bx - px, by - py) || 1;
    const k1 = Math.min(c, la / 2), k2 = Math.min(c, lb / 2);
    d += `L${px - ((px - ax) / la) * k1} ${py - ((py - ay) / la) * k1}L${px + ((bx - px) / lb) * k2} ${py + ((by - py) / lb) * k2}`;
  }
  const [lx, ly] = pts[pts.length - 1];
  return d + `L${lx} ${ly}`;
}

// The eleven systems clockwise from the top: two above the chip, four down each side, one below, so the
// board mirrors itself left to right. a is how the pill hangs on (x, y): "c" centred on it, "r" its right
// edge on it (left column), "l" its left edge on it (right column). Each pill sizes to its name, one line.
// On each side, the trace going furthest turns nearest the chip, so no two traces cross.
type A = "c" | "l" | "r";
const SLOTS: { x: number; y: number; a: A; side: Side; o: number; via: P[] }[] = [
  { x: 360, y: 54, a: "c", side: "T", o: -30, via: [[470, 150], [360, 150]] },
  { x: 640, y: 54, a: "c", side: "T", o: 30, via: [[530, 150], [640, 150]] },
  { x: 702, y: 132, a: "l", side: "R", o: -60, via: [[650, 270], [650, 132]] },
  { x: 702, y: 262, a: "l", side: "R", o: -30, via: [[678, 300], [678, 262]] },
  { x: 702, y: 398, a: "l", side: "R", o: 30, via: [[678, 360], [678, 398]] },
  { x: 702, y: 528, a: "l", side: "R", o: 60, via: [[650, 390], [650, 528]] },
  { x: 500, y: 606, a: "c", side: "B", o: 0, via: [] },
  { x: 298, y: 528, a: "r", side: "L", o: 60, via: [[350, 390], [350, 528]] },
  { x: 298, y: 398, a: "r", side: "L", o: 30, via: [[322, 360], [322, 398]] },
  { x: 298, y: 262, a: "r", side: "L", o: -30, via: [[322, 300], [322, 262]] },
  { x: 298, y: 132, a: "r", side: "L", o: -60, via: [[350, 270], [350, 132]] },
];
const LINKS = SLOTS.map((s) => {
  const start = pinEnd(s.side, s.o);
  // the trace runs a little way under its pill, so it always meets it, whatever the name's length
  const end: P = s.a === "r" ? [s.x - 14, s.y] : s.a === "l" ? [s.x + 14, s.y] : [s.x, s.y];
  return route([start, ...s.via, end]);
});
const USED = new Set(SLOTS.map((s) => `${s.side}${s.o}`));
// How long each signal takes to reach the chip: the same speed on every trace, so longer ones take longer.
const SPEED = 260; // board units a second
const DUR = SLOTS.map((s) => {
  const pts: P[] = [pinEnd(s.side, s.o), ...s.via, [s.x, s.y]];
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return Math.max(0.75, len / SPEED);
});
const CHARGE = 260; // ms a card glows before its signal leaves

// The pins no system takes: a short trace each, out, a 45° jog, a little further, then a pad.
const OUT: Record<Side, P> = { T: [0, -1], B: [0, 1], L: [-1, 0], R: [1, 0] };
const STUBS = (["T", "R", "B", "L"] as Side[]).flatMap((side, si) =>
  OFF.filter((o) => !USED.has(`${side}${o}`)).map((o, j) => {
    const [sx, sy] = pinEnd(side, o), [dx, dy] = OUT[side];
    const px = -dy, py = dx, flip = (si + j) % 2 ? 1 : -1;
    const a = 22 + ((si * 3 + j * 5) % 3) * 10, b = 18 + ((si + j) % 2) * 14;
    const p1: P = [sx + dx * a, sy + dy * a];
    const p2: P = [p1[0] + dx * 16 + px * 16 * flip, p1[1] + dy * 16 + py * 16 * flip];
    const p3: P = [p2[0] + dx * b, p2[1] + dy * b];
    return { d: `M${sx} ${sy}L${p1[0]} ${p1[1]}L${p2[0]} ${p2[1]}L${p3[0]} ${p3[1]}`, end: p3 };
  })
);
// The pins themselves, on all four sides of the chip.
const PINS = (["T", "R", "B", "L"] as Side[]).flatMap((side) =>
  OFF.map((o) => {
    const [ex, ey] = pinEnd(side, o);
    const v = side === "T" || side === "B";
    const x = v ? ex - 3.5 : side === "L" ? ex : ex - PIN;
    const y = v ? (side === "T" ? ey : ey - PIN) : ey - 3.5;
    return { key: `${side}${o}`, x, y, w: v ? 7 : PIN, h: v ? PIN : 7 };
  })
);
const PIN_OF = SLOTS.map((s) => `${s.side}${s.o}`);

// The OriginKit mark, drawn here (not as a picture) so its gradient follows the colour of the system
// feeding the engine: light at the top (the hue warmed a little), deep at the bottom (the hue itself).
const MARK = "M187.309 30.6269C187.35 30.6205 187.392 30.6194 187.433 30.6237L187.465 30.6271C187.655 30.6473 187.809 30.7919 187.841 30.9809C187.865 31.1247 187.816 31.2674 187.711 31.3676C185.092 33.8441 178.626 42.395 177.32 44.2959C169.414 55.8033 163.136 68.0433 159.562 81.5202C158.405 85.887 157.767 90.7782 157.141 95.5519C156.596 99.7138 159.475 103.678 163.641 104.194C210.338 109.98 255.291 83.4909 278.033 43.3006C280.083 39.6791 281.573 35.8707 283.922 32.2891C284.063 32.0728 284.295 31.9328 284.552 31.9033C284.721 31.8839 284.894 31.9103 285.037 32.0026C287.313 33.4739 290.629 40.4931 291.965 43.053C294.738 48.6046 298.453 54.4026 300.89 60.0857C314.997 92.9855 321.809 127.081 311.72 162.166C301.318 198.338 280.104 231.153 250.711 254.847C243.523 260.642 236.959 265.933 228.945 270.557C224.528 273.877 218.436 276.852 213.459 279.37C193.07 289.688 169.745 296.869 146.774 297.36C135.906 297.593 124.642 297.455 113.95 295.554C111.781 295.078 109.627 294.453 107.468 293.954C90.958 290.136 73.235 281.884 60.3516 270.831C43.4966 256.406 31.3493 237.263 25.4766 215.869C13.9287 173.177 32.4597 127.322 59.9279 94.6836C85.3111 64.5513 119.834 43.5252 158.254 34.7974C163.63 33.5657 169.068 32.6192 174.544 31.9621C178.807 31.4827 183.086 31.2945 187.309 30.6269ZM99.8371 230.35C101.005 231.284 107.626 235.65 108.839 236.15C118.802 241.501 132.525 243.615 143.336 240.396C156.064 236.667 166.744 227.949 172.948 216.225C177.49 207.77 176.403 196.131 174.418 187.149L173.997 186.68L173.351 186.66L119.576 218.439C112.55 222.667 106.751 225.04 100.008 230.217L99.8371 230.35ZM80.0254 233.866C81.8287 232.751 83.5954 230.832 84.9804 229.231L47.8168 196.119C42.925 209.005 49.139 231.392 63.1078 236.552C67.2972 238.14 71.9472 237.987 76.023 236.127C77.4472 235.463 78.7465 234.49 80.0254 233.866Z";
function Logo({ className, label }: { className: string; label?: string }) {
  const id = `wc-lg-${className}`;
  return (
    <svg className={className} viewBox="0 0 340 329" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <linearGradient id={id} x1="169" y1="30" x2="169" y2="297" gradientUnits="userSpaceOnUse">
          <stop offset="0" className="wc-lg-a" />
          <stop offset=".94" className="wc-lg-b" />
        </linearGradient>
      </defs>
      <path d={MARK} fill={`url(#${id})`} />
      {label && <path d="M35.95 199.945C35.17 158.051 60.654 67.27 168.826 39.301C152.398 55.507 79.896 121.899 35.95 199.945Z" fill="#fff" fillOpacity=".22" style={{ filter: "blur(8px)" }} />}
    </svg>
  );
}

type Signal = { id: number; k: number };
type Hit = { id: number; k: number };

export default function OurSystemWebC() {
  const [live, setLive] = useState(false);
  const [still, setStill] = useState(false);
  // The colour of the last signal to reach the chip.
  const [hue, setHue] = useState(0);
  // Systems sending a signal right now (a count each, in case one sends twice close together).
  const [sending, setSending] = useState<Record<number, number>>({});
  const [signals, setSignals] = useState<Signal[]>([]);
  const [hits, setHits] = useState<Hit[]>([]);
  const ref = useRef<HTMLElement>(null);
  const seq = useRef(0);
  const timers = useRef<number[]>([]);
  const arriveRef = useRef<(id: number, k: number) => void>(() => {});

  const later = useCallback((fn: () => void, ms: number) => {
    const t = window.setTimeout(fn, ms);
    timers.current.push(t);
  }, []);

  // A system sends: its card lights, a moment later the signal leaves along its trace,
  // and the card settles once the signal is on its way.
  const fire = useCallback((k: number) => {
    setSending((s) => ({ ...s, [k]: (s[k] || 0) + 1 }));
    later(() => {
      const id = ++seq.current;
      // on a phone the traces are hidden, so the signal lands after its time instead of being drawn
      if (window.matchMedia("(max-width:760px)").matches) later(() => arriveRef.current(id, k), DUR[k] * 1000);
      else setSignals((a) => [...a, { id, k }]);
      later(() => setSending((s) => {
        const n = { ...s };
        n[k] = (n[k] || 1) - 1;
        if (n[k] <= 0) delete n[k];
        return n;
      }), 520);
    }, CHARGE);
  }, [later]);

  // The signal reaches the chip: the chip takes its colour, flashes and its pin lights.
  const arrive = useCallback((id: number, k: number) => {
    setSignals((a) => a.filter((x) => x.id !== id));
    setHue(k);
    setHits((h) => [...h.slice(-7), { id, k }]);
  }, []);
  arriveRef.current = arrive;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStill(true);
    const ts = timers.current;
    return () => {
      io.disconnect();
      ts.forEach(clearTimeout);
    };
  }, []);

  // The traffic: single signals at uneven gaps, and now and then a burst of two to four from different
  // systems, timed so they land on the chip one right after another.
  useEffect(() => {
    if (!live || still) return;
    let stop = false;
    let t = 0;
    const pick = (not: Set<number>) => {
      let k = Math.floor(Math.random() * N);
      while (not.has(k)) k = Math.floor(Math.random() * N);
      return k;
    };
    const tick = () => {
      if (stop) return;
      if (Math.random() < 0.28) {
        const used = new Set<number>();
        const n = 2 + Math.floor(Math.random() * 3);
        const ks = Array.from({ length: n }, () => { const k = pick(used); used.add(k); return k; });
        const longest = Math.max(...ks.map((k) => DUR[k]));
        const gap = 90 + Math.random() * 110;
        ks.forEach((k, i) => later(() => !stop && fire(k), (longest - DUR[k]) * 1000 + i * gap));
        t = window.setTimeout(tick, longest * 1000 + n * gap + 700 + Math.random() * 900);
      } else {
        fire(pick(new Set(Object.keys(sending).map(Number))));
        t = window.setTimeout(tick, 600 + Math.random() * 1300);
      }
    };
    t = window.setTimeout(tick, 500);
    return () => { stop = true; clearTimeout(t); };
    // sending is read only to avoid a busy card; the loop needn't restart when it changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, still, fire, later]);

  const inFlight = new Set(signals.map((s) => s.k));
  const lastHit = hits.length ? hits[hits.length - 1].id : 0;

  return (
    <section ref={ref} className={`ks wc${live ? " vis" : ""}`} style={{ "--h": HUES[hue] } as CSSProperties}>
      <style>{css}</style>
      <div className="wh-bg" aria-hidden="true">
        <div className="wh-rise" />
        <div className="wh-floor" />
      </div>
      <div className="wrap wide">
        <div className="s4-top">
          <div>
            <span className="ks-tag">Our system</span>
            <h2 className="ks-h">We build the system.<br /><em>You build the remarkable.</em></h2>
          </div>
          <p className="ks-lede">No more wiring up agents, hunting for tools or rewriting instructions. We keep the whole system behind your AI running and improving, so you can spend your time creating.</p>
        </div>

        <div className="wh-frame">
        <div className="wh-win">
        <div className="wh-bar">
          <span className="wh-dots" aria-hidden="true"><i /><i /><i /></span>
          <b>OriginKit engine</b>
          <span className="wh-bar-r">
            <span className="wh-chip now" aria-live="polite"><i />Receiving <em key={lastHit}>{systems[hue].name}</em></span>
            <span className="wh-chip"><i />11 connected</span>
            <span className="wh-chip w">Updated weekly</span>
          </span>
        </div>
        <div className="wc-stage">
          <div className="wc-map">
            <svg className="wc-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
              {STUBS.map((s) => <path key={s.d} className="wc-dd" d={s.d} />)}
              {STUBS.map((s) => <circle key={`e${s.d}`} className="wc-end" cx={s.end[0]} cy={s.end[1]} r="2.5" />)}
              {LINKS.map((d, k) => (
                <path key={d} className={`wc-tr${inFlight.has(k) ? " on" : ""}`} d={d} style={{ "--c": HUES[k] } as CSSProperties} />
              ))}
              {signals.map((s) => (
                <g key={s.id} style={{ "--c": HUES[s.k], "--d": `${DUR[s.k]}s` } as CSSProperties}>
                  <path className="wc-sg glow" d={LINKS[s.k]} pathLength={100} />
                  <path className="wc-sg" d={LINKS[s.k]} pathLength={100} onAnimationEnd={() => arrive(s.id, s.k)} />
                </g>
              ))}
              {PINS.map((p) => (
                <rect key={p.key} className="wc-pin" x={p.x} y={p.y} width={p.w} height={p.h} rx="2" />
              ))}
              {hits.map((h) => {
                const p = PINS.find((q) => q.key === PIN_OF[h.k])!;
                return <rect key={h.id} className="wc-pf" x={p.x} y={p.y} width={p.w} height={p.h} rx="2" style={{ "--c": HUES[h.k] } as CSSProperties} />;
              })}
            </svg>

            <div className="wc-core">
              {hits.map((h) => <span key={h.id} className="wc-flash" style={{ "--c": HUES[h.k] } as CSSProperties} />)}
              <div key={lastHit} className={`wc-rim${lastHit ? " wc-pop" : ""}`}>
                <div className="wc-well">
                  <Logo className="c" label="OriginKit engine" />
                </div>
              </div>
            </div>

            <div className="wc-nodes">
              {systems.map((s, k) => (
                <button
                  key={s.name}
                  type="button"
                  className={`wc-n a-${SLOTS[k].a}${sending[k] ? " on" : ""}`}
                  style={{ left: `${(SLOTS[k].x / W) * 100}%`, top: `${(SLOTS[k].y / H) * 100}%`, "--c": HUES[k] } as CSSProperties}
                  onClick={() => !still && !sending[k] && fire(k)}
                  title="Send a signal"
                >
                  <span className="wc-g">{I(s.ic)}</span>
                  <span className="wc-nm">{s.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        </div>
        </div>

        <div className="wc-foot">
          <p>Eleven systems, one engine. We maintain it and improve it every week, so every site you make gets better too.</p>
          <span>Free app · Pay only for hosting</span>
        </div>
      </div>
    </section>
  );
}
