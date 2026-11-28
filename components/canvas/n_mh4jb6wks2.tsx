"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import FluidField from "@/components/originkit/ui/fluid-field";
// Orange A · Molten: the section sits on the Fluid Field shader in deep ember, a slow molten
// wavefront rolling under it; the circuit itself stays on a black board floating above.
// Our System, option C: the OriginKit engine as a chip. Pins line its four sides, and circuit traces
// (straight runs with 45° corners) leave them: eleven run out to the eleven systems, the rest stop
// short. Lit segments run along every trace into the chip, each in its system's colour, and the chip's
// glow turns to the colour of the system feeding it now. Hovering a system holds it.

const css = `
@property --h{syntax:"<number>";inherits:true;initial-value:330}
.wc{--h:330;transition:--h .9s ease;background:var(--bg)}
.wc .s4-top{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:72px}
.wc .s4-top .ks-lede{justify-self:end}
.wc .s4-top .ks-h{font-size:clamp(28px,3.4vw,44px)}

.wc-stage{position:relative;border:1px solid var(--line);padding:48px 32px 0;overflow:hidden}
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

.wc-foot{display:flex;align-items:center;justify-content:space-between;gap:24px;margin:24px -32px 0;padding:22px 32px;border-top:1px solid var(--line)}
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
  .wc-stage{padding:28px 18px 0}
  .wc-map{aspect-ratio:auto;display:flex;flex-direction:column;align-items:center;gap:36px}
  .wc-svg{display:none}
  .wc-core{position:relative;left:auto;top:auto;width:150px;transform:none;margin-top:16px}
  .wc-nodes{display:grid;grid-template-columns:1fr;gap:10px;width:100%}
  .wc-n,.wc-n.a-r,.wc-n.a-l{position:relative;left:auto!important;top:auto!important;width:auto;transform:none}
  .wc-foot{flex-direction:column;align-items:flex-start;gap:10px;margin:32px -18px 0;padding:20px 18px}
}
@media (prefers-reduced-motion:reduce){.wc-pl{display:none}.wc-hit .wc-rim,.wc-now p{animation:none}}

/* orange ground, black board */
.wc{background:#b8400c;isolation:isolate}
.wo-bg{position:absolute;inset:0;z-index:0;pointer-events:none}
.wo-bg > *{position:absolute!important;inset:0!important;min-width:0!important;min-height:0!important;width:100%!important;height:100%!important}
.wo-bg::after{content:"";position:absolute;inset:0;background:radial-gradient(120% 70% at 50% 0%,transparent 40%,rgba(90,22,0,.35)),linear-gradient(180deg,transparent 60%,rgba(70,16,0,.35))}
.wc > .wrap{position:relative;z-index:1}
.wc .ks-tag{border-color:rgba(20,8,2,.28);background:rgba(255,236,214,.14);color:#1a0b03}
.wc .ks-tag::before{background:#1a0b03;box-shadow:0 0 0 3px rgba(26,11,3,.15)}
.wc .ks-h{color:#160903}
.wc .ks-h em{color:#fff3e4}
.wc .ks-lede{color:rgba(22,9,3,.82)}

/* the board: frosted light glass over the molten ground, with a faint dot grid like a circuit board */
.wc-stage{border-radius:28px;border:1px solid rgba(255,255,255,.75);
  background:radial-gradient(rgba(120,48,10,.13) 1px,transparent 1.3px) 0 0/22px 22px,linear-gradient(180deg,rgba(255,250,244,.78),rgba(255,243,232,.66));
  -webkit-backdrop-filter:blur(22px) saturate(1.5);backdrop-filter:blur(22px) saturate(1.5);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(255,255,255,.25),0 70px 120px -50px rgba(90,22,0,.7),0 24px 48px -28px rgba(90,22,0,.45)}
.wc-stage::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:radial-gradient(60% 45% at 50% 52%,rgba(255,255,255,.55),transparent 70%),linear-gradient(115deg,rgba(255,255,255,.4),transparent 35%)}
.wc-map,.wc-foot{position:relative}

/* traces and pins, drawn in warm ink on the glass */
.wc-tr{stroke:rgba(70,28,8,.18)}
.wc-tr.on{stroke:hsl(var(--c) 80% 50% / .55)}
.wc-dd{stroke:rgba(70,28,8,.12)}
.wc-end{fill:rgba(70,28,8,.22)}
.wc-pl{stroke:hsl(var(--c) 85% 54%);opacity:.85}
.wc-pl.on{stroke:hsl(var(--c) 90% 48%)}
.wc-pl.dim{stroke:rgba(200,80,20,.5);opacity:.7}
.wc-pin{fill:rgba(70,28,8,.2)}
.wc-pin.on{fill:hsl(var(--c) 85% 55%)}

/* the chip stays a dark jewel at the centre, set in a light glossy rim */
.wc-core::before{background:radial-gradient(closest-side,transparent 30%,hsl(var(--h) 90% 60% / .28) 42%,hsl(var(--h) 90% 60% / .07) 65%,transparent)}
.wc-rim{background:linear-gradient(160deg,#fff,hsl(var(--h) 40% 92%) 35%,rgba(255,255,255,.7) 60%,hsl(var(--h) 60% 78%));box-shadow:inset 0 1px 0 #fff,0 0 0 1px rgba(90,40,10,.08),0 0 40px hsl(var(--h) 90% 60% / .35),0 34px 60px -26px rgba(90,25,0,.55)}

/* the systems: white glass pills */
.wc-n{background:rgba(255,255,255,.74);border-color:rgba(255,255,255,.95);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:inset 0 1px 0 #fff,0 0 0 1px rgba(90,40,10,.07),0 10px 24px -14px rgba(90,30,5,.35);transition:border-color .5s,box-shadow .5s,transform .3s}
.wc-g{background:linear-gradient(180deg,#fff,#f5ebe2);box-shadow:inset 0 0 0 1px rgba(90,40,10,.09),0 1px 2px rgba(90,40,10,.08)}
.wc-i{stroke:hsl(var(--c) 60% 44%)}
.wc-nm{color:#3b2416}
.wc-n:hover .wc-nm{color:#160903}
.wc-n.on{border-color:hsl(var(--c) 80% 62% / .8);box-shadow:inset 0 1px 0 #fff,0 0 0 4px hsl(var(--c) 90% 60% / .14),0 14px 30px -12px hsl(var(--c) 80% 45% / .45)}
.wc-n.on .wc-g{background:linear-gradient(180deg,hsl(var(--c) 90% 64%),hsl(var(--c) 85% 50%));box-shadow:inset 0 1px 0 rgba(255,255,255,.45)}
.wc-n.on .wc-i{stroke:#fff}
.wc-n.on .wc-nm{color:#160903}

.wc-foot{border-top-color:rgba(90,40,10,.12);background:rgba(255,255,255,.32)}
.wc-foot p{color:rgba(30,12,4,.8)}
.wc-foot span{color:rgba(30,12,4,.55)}
@media (max-width:760px){.wc-stage{border-radius:20px}}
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

export default function OurSystemWebC() {
  const [live, setLive] = useState(false);
  const [still, setStill] = useState(false);
  // The system whose glowing piece last reached the chip: the chip, the logo and the lit pill take its colour.
  const [hit, setHit] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const last = useRef(0);
  const on = hover ?? hit;
  // A piece reaches the chip at the end of each run of its animation. Take it, unless the colour
  // changed less than a moment ago, so the colour keeps moving without flickering.
  const touch = (k: number) => {
    const now = performance.now();
    if (now - last.current < 850) return;
    last.current = now;
    setHit(k);
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStill(true);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`ks wc${live ? " vis" : ""}`} style={{ "--h": HUES[on] } as CSSProperties}>
      <style>{css}</style>
      <div className="wo-bg" aria-hidden="true">
        {live && (
          <FluidField
            background="#b8400c"
            baseColor="#ff7a2e"
            accentColor="#ffd8a6"
            speed={30}
            hover={0}
            flow={{ scale: 60, warp: 120, beam: 160, glow: 200 }}
          />
        )}
      </div>
      <div className="wrap wide">
        <div className="s4-top">
          <div>
            <span className="ks-tag">Our system</span>
            <h2 className="ks-h">We build the system.<br /><em>You build the remarkable.</em></h2>
          </div>
          <p className="ks-lede">No more wiring up agents, hunting for tools or rewriting instructions. We keep the whole system behind your AI running and improving, so you can spend your time creating.</p>
        </div>

        <div className="wc-stage">
          <div className="wc-map" onMouseLeave={() => setHover(null)}>
            <svg className="wc-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
              {STUBS.map((s) => <path key={s.d} className="wc-dd" d={s.d} />)}
              {STUBS.map((s) => <circle key={`e${s.d}`} className="wc-end" cx={s.end[0]} cy={s.end[1]} r="2.5" />)}
              {LINKS.map((d, k) => (
                <path key={d} className={`wc-tr${k === on ? " on" : ""}`} d={d} style={{ "--c": HUES[k] } as CSSProperties} />
              ))}
              {!still && LINKS.map((d, k) => (
                <path
                  key={`p${d}`}
                  className={`wc-pl${k === on ? " on" : ""}`}
                  d={d}
                  pathLength={100}
                  style={{ "--c": HUES[k], "--d": `${3 + (k % 4) * 0.55}s`, animationDelay: `${-k * 0.61}s` } as CSSProperties}
                  onAnimationIteration={() => hover === null && touch(k)}
                />
              ))}
              {!still && STUBS.filter((_, i) => i % 2 === 0).map((s, i) => (
                <path
                  key={`q${s.d}`}
                  className="wc-pl dim"
                  d={s.d}
                  pathLength={100}
                  style={{ "--d": `${3.4 + i * 0.6}s`, animationDelay: `${-i * 0.9}s` } as CSSProperties}
                />
              ))}
              {PINS.map((p) => {
                const k = PIN_OF.indexOf(p.key);
                return (
                  <rect
                    key={p.key}
                    className={`wc-pin${k === on ? " on" : ""}`}
                    x={p.x} y={p.y} width={p.w} height={p.h} rx="2"
                    style={k >= 0 ? ({ "--c": HUES[k] } as CSSProperties) : undefined}
                  />
                );
              })}
            </svg>

            <div key={`c${still ? 0 : on}`} className={`wc-core${still ? "" : " wc-hit"}`}>
              <div className="wc-rim">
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
                  className={`wc-n a-${SLOTS[k].a}${k === on ? " on" : ""}`}
                  style={{ left: `${(SLOTS[k].x / W) * 100}%`, top: `${(SLOTS[k].y / H) * 100}%`, "--c": HUES[k] } as CSSProperties}
                  onMouseEnter={() => setHover(k)}
                  onFocus={() => setHover(k)}
                  onBlur={() => setHover(null)}
                >
                  <span className="wc-g">{I(s.ic)}</span>
                  <span className="wc-nm">{s.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="wc-foot">
            <p>Eleven systems, one engine. We maintain it and improve it every week, so every site you make gets better too.</p>
            <span>Free app · Pay only for hosting</span>
          </div>
        </div>
      </div>
    </section>
  );
}
