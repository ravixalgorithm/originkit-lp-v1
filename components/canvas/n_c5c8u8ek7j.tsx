"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
// Our System, option F: the circuit with no frame around it. The board runs the full width of the
// section, a field of faint traces fills the space out to both edges, an ember glow sits behind the chip,
// and the eleven systems are big, tinted tags in their own colours. Lit segments run along every trace
// all the time; now and then a system sends a bright signal into the chip, which takes its colour.

const css = `
@property --h{syntax:"<number>";inherits:true;initial-value:330}
.wf{--h:330;transition:--h .28s ease-out;background:var(--bg);overflow:hidden}
.wf .s4-top{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:24px;position:relative;z-index:3}
.wf .s4-top .ks-lede{justify-self:end}
.wf .s4-top .ks-h{font-size:clamp(28px,3.4vw,44px)}

/* the field: full width, no frame */
.wf-field{position:relative;width:100%;padding:40px 0 24px}
.wf-bg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;
  -webkit-mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent),radial-gradient(ellipse 30% 38% at 50% 50%,transparent 35%,#000 85%);
  -webkit-mask-composite:source-in;
  mask-image:linear-gradient(180deg,transparent,#000 14%,#000 86%,transparent),radial-gradient(ellipse 30% 38% at 50% 50%,transparent 35%,#000 85%);
  mask-composite:intersect}
.wf-bg path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.wf-bt{stroke:rgba(255,160,110,.13);stroke-width:1.2}
.wf-bp{fill:rgba(255,170,120,.28)}
.wf-bl{stroke:var(--accent-2);stroke-width:2.2;stroke-dasharray:6 140;opacity:.8;animation:wfRun var(--d) linear infinite}
.wf-bl.e{stroke:var(--accent)}
/* the glow behind the chip: the site's ember, with the colour of the system feeding it now */
/* the hero's light: soft rust and amber columns falling from the top, fading out by the chip */
.wf-light{position:absolute;left:0;right:0;top:-40px;height:84%;pointer-events:none;opacity:.7;
  background:
    radial-gradient(60% 70% at 50% 0%,rgba(214,120,60,.55),transparent 70%),
    repeating-linear-gradient(90deg,rgba(150,52,22,.0) 0,rgba(196,84,36,.75) 46px,rgba(110,36,14,.25) 92px,rgba(220,110,50,.7) 150px,rgba(90,28,10,.1) 210px);
  filter:blur(26px);
  -webkit-mask-image:linear-gradient(180deg,transparent 0%,#000 22%,rgba(0,0,0,.6) 50%,transparent 100%);
  mask-image:linear-gradient(180deg,transparent 0%,#000 22%,rgba(0,0,0,.6) 50%,transparent 100%)}
.wf-glow{position:absolute;left:50%;top:52%;width:min(820px,70vw);aspect-ratio:1.5;transform:translate(-50%,-50%);pointer-events:none;
  background:radial-gradient(closest-side,rgba(253,110,40,.22),transparent 75%)}

/* a signal: a bright head with a soft glow, speeding up into the chip */
.wf-sg{fill:none;stroke:hsl(var(--c) 95% 82%);stroke-width:3.4;stroke-linecap:round;stroke-dasharray:8 400;stroke-dashoffset:-100;animation:wfGo var(--d) cubic-bezier(.4,0,.85,.7) forwards}
.wf-sg.glow{stroke:hsl(var(--c) 95% 65%);stroke-width:11;stroke-dasharray:16 400;opacity:.35}
@keyframes wfGo{from{stroke-dashoffset:-100}to{stroke-dashoffset:10}}
.wf-pf{fill:hsl(var(--c) 95% 78%);animation:wfPf .7s ease-out forwards}
@keyframes wfPf{from{opacity:1}to{opacity:0}}
.wf-flash{position:absolute;inset:0;z-index:-1;border-radius:24%;pointer-events:none;box-shadow:0 0 0 2px hsl(var(--c) 95% 72% / .8),0 0 56px hsl(var(--c) 95% 62% / .75);animation:wfFlash .75s cubic-bezier(.2,.7,.3,1) forwards}
@keyframes wfFlash{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(1.34)}}
.wf-rim.wf-pop{animation:wfPop .45s cubic-bezier(.2,.7,.3,1)}
@keyframes wfPop{0%{transform:scale(1)}30%{transform:scale(1.035);filter:brightness(1.35)}100%{transform:scale(1);filter:none}}

.wf-snd{position:absolute;right:max(24px,calc((100% - 1280px)/2 + 40px));top:8px;z-index:4;display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 12px;border:1px solid var(--line-2);border-radius:999px;background:rgba(0,0,0,.4);backdrop-filter:blur(6px);font:400 11px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2);cursor:pointer;transition:color .3s,border-color .3s}
.wf-snd svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.wf-snd:hover,.wf-snd.on{color:var(--ink);border-color:var(--ink-2)}

.wf-map{position:relative;z-index:2;width:100%;max-width:1440px;margin:0 auto;aspect-ratio:1200/660}
.wf-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.wf-svg path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.wf-tr{stroke:rgba(255,226,204,.2);stroke-width:1.3;transition:stroke .6s}
.wf-tr.on{stroke:hsl(var(--c) 100% 78% / .8)}
.wf-dd{stroke:rgba(255,226,204,.12);stroke-width:1.2}
.wf-end{fill:rgba(255,226,204,.26)}
.wf-pl{stroke:hsl(var(--c) 95% 74%);stroke-width:2.6;stroke-dasharray:6 120;stroke-dashoffset:-100;animation:wfRun var(--d,2.8s) linear infinite;opacity:.85}
@keyframes wfRun{from{stroke-dashoffset:-100}to{stroke-dashoffset:8}}
.wf-pin{fill:rgba(255,226,204,.3);transition:fill .6s}

.wf-core{position:absolute;left:50%;top:50%;z-index:2;width:15%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:24%}
.wf-core::before{content:"";position:absolute;z-index:-1;left:50%;top:50%;width:260%;height:260%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,transparent 30%,hsl(var(--h) 90% 58% / .2) 42%,hsl(var(--h) 90% 55% / .05) 65%,transparent);pointer-events:none}
.wf-rim{position:absolute;inset:0;border-radius:24%;padding:6%;background:linear-gradient(160deg,hsl(var(--h) 50% 88% / .85),rgba(255,255,255,.14) 30%,rgba(255,255,255,.05) 60%,hsl(var(--h) 70% 70% / .5));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 34px hsl(var(--h) 90% 60% / .35),0 40px 70px -24px #000}
.wf-well{position:relative;display:grid;place-items:center;width:100%;height:100%;border-radius:20%;overflow:hidden;background:radial-gradient(110% 80% at 50% 0%,#2a2428 0%,#121014 45%,#0a0a0b 100%),#0a0a0b;box-shadow:inset 0 3px 12px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,255,255,.06)}
.wf-well > svg{grid-area:1/1;width:46%;height:46%;overflow:visible}
.wf-lg-a{stop-color:hsl(calc(var(--h) + 22) 100% 74%)}
.wf-lg-b{stop-color:hsl(var(--h) 95% 58%)}
.wf-well .c{filter:drop-shadow(0 2px 6px rgba(0,0,0,.6)) drop-shadow(0 0 12px hsl(var(--h) 90% 60% / .45))}

/* the systems: big tags, each tinted with its own colour */
.wf-n{position:absolute;z-index:2;display:flex;align-items:center;gap:10px;width:max-content;white-space:nowrap;min-height:54px;padding:6px 24px 6px 8px;transform:translate(-50%,-50%);
  border:1px solid rgba(255,236,222,.16);border-radius:999px;
  background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.03)),rgba(18,10,7,.45);
  -webkit-backdrop-filter:blur(16px) saturate(140%);backdrop-filter:blur(16px) saturate(140%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 34px -18px rgba(0,0,0,.9);
  cursor:pointer;text-align:left;transition:border-color .5s,box-shadow .5s,background .5s}
.wf-n.a-r{transform:translate(-100%,-50%)}
.wf-n.a-l{transform:translate(0,-50%)}
.wf-g{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:rgba(255,236,222,.07);box-shadow:inset 0 0 0 1px rgba(255,236,222,.1);transition:background .5s}
.wf-i{width:18px;height:18px;fill:none;stroke:#ffd9b8;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:stroke .5s}
.wf-nm{min-width:0;font:500 17px/1.25 var(--sans);letter-spacing:-.01em;color:var(--ink)}
.wf-n:hover{border-color:rgba(255,236,222,.32)}
.wf-n.on{border-color:hsl(var(--c) 100% 76% / .6);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 16px hsl(var(--c) 100% 60% / .2)}
.wf-n.on .wf-g{background:linear-gradient(180deg,#ffe0b8,#ffad2f 45%,#fd5a1e)}
.wf-n.on .wf-i{stroke:#1a0d06}

.wf-foot{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;gap:24px;padding-top:28px;border-top:1px solid var(--line)}
.wf-foot p{max-width:64ch;font-size:16px;line-height:1.55;color:var(--ink-2)}
.wf-foot span{font:400 12px/1.5 var(--mono);color:var(--muted);white-space:nowrap}
.wf-foot span b{font-weight:400;color:var(--accent-2)}

.wf:not(.vis) *{animation-play-state:paused}

@media (max-width:1024px){
  .wf .s4-top{grid-template-columns:1fr;gap:20px}
  .wf .s4-top .ks-lede{justify-self:start}
  .wf-n{gap:8px;padding:5px 14px 5px 6px;min-height:42px}
  .wf-g{width:30px;height:30px}
  .wf-i{width:16px;height:16px}
  .wf-nm{font-size:12.5px}
}
@media (max-width:760px){
  .wf-field{padding:56px 18px 24px}
  .wf-map{aspect-ratio:auto;display:flex;flex-direction:column;align-items:center;gap:36px}
  .wf-svg{display:none}
  .wf-core{position:relative;left:auto;top:auto;width:150px;transform:none;margin-top:8px}
  .wf-nodes{display:grid;grid-template-columns:1fr;gap:10px;width:100%}
  .wf-n,.wf-n.a-r,.wf-n.a-l{position:relative;left:auto!important;top:auto!important;width:auto;transform:none;min-height:54px;padding:7px 16px 7px 7px;gap:12px}
  .wf-g{width:38px;height:38px}
  .wf-nm{font-size:15px}
  .wf-foot{flex-direction:column;align-items:flex-start;gap:10px}
}
@media (prefers-reduced-motion:reduce){.wf-pl,.wf-bl{display:none}}
`;

const I = (d: ReactNode) => <svg className="wf-i" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

type Sys = { name: string; ic: ReactNode };
const systems: Sys[] = [
  { name: "Design knowledge & skills", ic: <><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h11" /></> },
  { name: "Design DNA engine", ic: <><path d="M7 3c0 6 10 6 10 9s-10 3-10 9" /><path d="M17 3c0 6-10 6-10 9s10 3 10 9" /><path d="M8.5 7h7M8.5 17h7" /></> },
  { name: "Component library", ic: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></> },
  { name: "Creative tools", ic: <><path d="M4 20 14 10" /><path d="m15 3 1.4 3.1L19.5 7.5l-3.1 1.4L15 12l-1.4-3.1-3.1-1.4 3.1-1.4z" /></> },
  { name: "Component builder", ic: <><path d="m8 6-5 6 5 6" /><path d="m16 6 5 6-5 6" /><path d="m13.5 4-3 16" /></> },
  { name: "Animation engine", ic: <path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3.5-4 5-4" /> },
  { name: "Design critique engine", ic: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> },
  { name: "Creative canvas", ic: <><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="16" rx="1.5" /><rect x="3" y="13" width="8" height="7" rx="1.5" /></> },
  { name: "Multi-agent system", ic: <><circle cx="12" cy="6" r="2.6" /><circle cx="5.5" cy="17.5" r="2.6" /><circle cx="18.5" cy="17.5" r="2.6" /><path d="M10.6 8.2 7 15.2M13.4 8.2l3.6 7M8.1 17.5h7.8" /></> },
  { name: "Optimization engine", ic: <><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 18 4-6" /></> },
  { name: "Publishing infrastructure", ic: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></> },
];
const N = systems.length;
// Warm-led colours: ember, amber and rose first, so the board sits with the orange sections around it.
// Warm, light signals: amber, peach and gold, like the light in the hero.
const HUES = [24, 36, 18, 42, 30, 14, 38, 22, 46, 28, 32];

// The board, 1200×660, wider than before so it runs the section's width. The chip is 180 square at the
// centre, with five pins a side; traces start at the pins' outer ends.
const W = 1200, H = 660, CX = 600, CY = 330, HALF = 90, PIN = 14;
const OFF = [-60, -30, 0, 30, 60];
type Side = "T" | "R" | "B" | "L";
const pinEnd = (s: Side, o: number): [number, number] =>
  s === "T" ? [CX + o, CY - HALF - PIN] : s === "B" ? [CX + o, CY + HALF + PIN] : s === "L" ? [CX - HALF - PIN, CY + o] : [CX + HALF + PIN, CY + o];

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

// Clockwise from the top: two above, four down each side, one below. The side columns sit further out
// than before, so the board fills the width.
type A = "c" | "l" | "r";
const SLOTS: { x: number; y: number; a: A; side: Side; o: number; via: P[] }[] = [
  { x: 430, y: 52, a: "c", side: "T", o: -30, via: [[570, 150], [430, 150]] },
  { x: 770, y: 52, a: "c", side: "T", o: 30, via: [[630, 150], [770, 150]] },
  { x: 872, y: 136, a: "l", side: "R", o: -60, via: [[750, 270], [750, 136]] },
  { x: 872, y: 266, a: "l", side: "R", o: -30, via: [[778, 300], [778, 266]] },
  { x: 872, y: 394, a: "l", side: "R", o: 30, via: [[778, 360], [778, 394]] },
  { x: 872, y: 524, a: "l", side: "R", o: 60, via: [[750, 390], [750, 524]] },
  { x: 600, y: 608, a: "c", side: "B", o: 0, via: [] },
  { x: 328, y: 524, a: "r", side: "L", o: 60, via: [[450, 390], [450, 524]] },
  { x: 328, y: 394, a: "r", side: "L", o: 30, via: [[422, 360], [422, 394]] },
  { x: 328, y: 266, a: "r", side: "L", o: -30, via: [[422, 300], [422, 266]] },
  { x: 328, y: 136, a: "r", side: "L", o: -60, via: [[450, 270], [450, 136]] },
];
const LINKS = SLOTS.map((s) => {
  const start = pinEnd(s.side, s.o);
  const end: P = s.a === "r" ? [s.x - 14, s.y] : s.a === "l" ? [s.x + 14, s.y] : [s.x, s.y];
  return route([start, ...s.via, end]);
});
const USED = new Set(SLOTS.map((s) => `${s.side}${s.o}`));
const SPEED = 280;
const DUR = SLOTS.map((s) => {
  const pts: P[] = [pinEnd(s.side, s.o), ...s.via, [s.x, s.y]];
  let len = 0;
  for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return Math.max(0.75, len / SPEED);
});
const CHARGE = 260;
const NOTES = [440, 493.88, 554.37, 659.25, 739.99, 880, 987.77, 1108.73, 1318.51, 1479.98, 1760];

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

const MARK = "M187.309 30.6269C187.35 30.6205 187.392 30.6194 187.433 30.6237L187.465 30.6271C187.655 30.6473 187.809 30.7919 187.841 30.9809C187.865 31.1247 187.816 31.2674 187.711 31.3676C185.092 33.8441 178.626 42.395 177.32 44.2959C169.414 55.8033 163.136 68.0433 159.562 81.5202C158.405 85.887 157.767 90.7782 157.141 95.5519C156.596 99.7138 159.475 103.678 163.641 104.194C210.338 109.98 255.291 83.4909 278.033 43.3006C280.083 39.6791 281.573 35.8707 283.922 32.2891C284.063 32.0728 284.295 31.9328 284.552 31.9033C284.721 31.8839 284.894 31.9103 285.037 32.0026C287.313 33.4739 290.629 40.4931 291.965 43.053C294.738 48.6046 298.453 54.4026 300.89 60.0857C314.997 92.9855 321.809 127.081 311.72 162.166C301.318 198.338 280.104 231.153 250.711 254.847C243.523 260.642 236.959 265.933 228.945 270.557C224.528 273.877 218.436 276.852 213.459 279.37C193.07 289.688 169.745 296.869 146.774 297.36C135.906 297.593 124.642 297.455 113.95 295.554C111.781 295.078 109.627 294.453 107.468 293.954C90.958 290.136 73.235 281.884 60.3516 270.831C43.4966 256.406 31.3493 237.263 25.4766 215.869C13.9287 173.177 32.4597 127.322 59.9279 94.6836C85.3111 64.5513 119.834 43.5252 158.254 34.7974C163.63 33.5657 169.068 32.6192 174.544 31.9621C178.807 31.4827 183.086 31.2945 187.309 30.6269ZM99.8371 230.35C101.005 231.284 107.626 235.65 108.839 236.15C118.802 241.501 132.525 243.615 143.336 240.396C156.064 236.667 166.744 227.949 172.948 216.225C177.49 207.77 176.403 196.131 174.418 187.149L173.997 186.68L173.351 186.66L119.576 218.439C112.55 222.667 106.751 225.04 100.008 230.217L99.8371 230.35ZM80.0254 233.866C81.8287 232.751 83.5954 230.832 84.9804 229.231L47.8168 196.119C42.925 209.005 49.139 231.392 63.1078 236.552C67.2972 238.14 71.9472 237.987 76.023 236.127C77.4472 235.463 78.7465 234.49 80.0254 233.866Z";
function Logo({ className, label }: { className: string; label?: string }) {
  const id = `wf-lg-${className}`;
  return (
    <svg className={className} viewBox="0 0 340 329" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <linearGradient id={id} x1="169" y1="30" x2="169" y2="297" gradientUnits="userSpaceOnUse">
          <stop offset="0" className="wf-lg-a" />
          <stop offset=".94" className="wf-lg-b" />
        </linearGradient>
      </defs>
      <path d={MARK} fill={`url(#${id})`} />
      {label && <path d="M35.95 199.945C35.17 158.051 60.654 67.27 168.826 39.301C152.398 55.507 79.896 121.899 35.95 199.945Z" fill="#fff" fillOpacity=".22" style={{ filter: "blur(8px)" }} />}
    </svg>
  );
}

type Signal = { id: number; k: number };
type Hit = { id: number; k: number };

export default function OurSystemWebF() {
  const [live, setLive] = useState(false);
  const [still, setStill] = useState(false);
  const [hue, setHue] = useState(0);
  const [sending, setSending] = useState<Record<number, number>>({});
  const [signals, setSignals] = useState<Signal[]>([]);
  const [hits, setHits] = useState<Hit[]>([]);
  const [sound, setSound] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const seq = useRef(0);
  const timers = useRef<number[]>([]);
  const audio = useRef<AudioContext | null>(null);
  const soundRef = useRef(false);
  soundRef.current = sound;
  const arriveRef = useRef<(id: number, k: number) => void>(() => {});

  const later = useCallback((fn: () => void, ms: number) => {
    const t = window.setTimeout(fn, ms);
    timers.current.push(t);
  }, []);

  const fire = useCallback((k: number) => {
    setSending((s) => ({ ...s, [k]: (s[k] || 0) + 1 }));
    later(() => {
      const id = ++seq.current;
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

  const beep = useCallback((k: number) => {
    const ctx = audio.current;
    if (!soundRef.current || !ctx || ctx.state !== "running") return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(NOTES[k], t);
    o.frequency.exponentialRampToValueAtTime(NOTES[k] * 0.985, t + 0.12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + 0.18);
  }, []);

  const arrive = useCallback((id: number, k: number) => {
    setSignals((a) => a.filter((x) => x.id !== id));
    setHue(k);
    setHits((h) => [...h.slice(-7), { id, k }]);
    beep(k);
  }, [beep]);
  arriveRef.current = arrive;

  const toggleSound = () => {
    if (!audio.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) audio.current = new AC();
    }
    audio.current?.resume();
    setSound((v) => !v);
  };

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
      audio.current?.close();
    };
  }, []);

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
      if (Math.random() < 0.3) {
        const used = new Set<number>();
        const n = 2 + Math.floor(Math.random() * 3);
        const ks = Array.from({ length: n }, () => { const k = pick(used); used.add(k); return k; });
        const longest = Math.max(...ks.map((k) => DUR[k]));
        const gap = 90 + Math.random() * 110;
        ks.forEach((k, i) => later(() => !stop && fire(k), (longest - DUR[k]) * 1000 + i * gap));
        t = window.setTimeout(tick, longest * 1000 + n * gap + 600 + Math.random() * 800);
      } else {
        fire(pick(new Set(Object.keys(sending).map(Number))));
        t = window.setTimeout(tick, 500 + Math.random() * 1100);
      }
    };
    t = window.setTimeout(tick, 400);
    return () => { stop = true; clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, still, fire, later]);

  const inFlight = new Set(signals.map((s) => s.k));
  const lastHit = hits.length ? hits[hits.length - 1].id : 0;

  return (
    <section ref={ref} className={`ks wf${live ? " vis" : ""}`} style={{ "--h": HUES[hue] } as CSSProperties}>
      <style>{css}</style>
      <div className="wrap wide">
        <div className="s4-top">
          <div>
            <span className="ks-tag">Our system</span>
            <h2 className="ks-h">We build the system.<br /><em>You build the remarkable.</em></h2>
          </div>
          <p className="ks-lede">No more wiring up agents, hunting for tools or rewriting instructions. We keep the whole system behind your AI running and improving, so you can spend your time creating.</p>
        </div>
      </div>

      <div className="wf-field">
        <div className="wf-light" aria-hidden="true" />
        <div className="wf-glow" aria-hidden="true" />
        <button type="button" className={`wf-snd${sound ? " on" : ""}`} onClick={toggleSound} aria-pressed={sound}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9h4l5-4v14l-5-4H4z" />
            {sound ? <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /> : <path d="m17 9 5 6M22 9l-5 6" />}
          </svg>
          {sound ? "Sound on" : "Sound off"}
        </button>

        <div className="wf-map">
          <svg className="wf-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            {STUBS.map((s) => <path key={s.d} className="wf-dd" d={s.d} />)}
            {STUBS.map((s) => <circle key={`e${s.d}`} className="wf-end" cx={s.end[0]} cy={s.end[1]} r="2.6" />)}
            {LINKS.map((d, k) => (
              <path key={d} className={`wf-tr${inFlight.has(k) ? " on" : ""}`} d={d} style={{ "--c": HUES[k] } as CSSProperties} />
            ))}
            {signals.map((s) => (
              <g key={s.id} style={{ "--c": HUES[s.k], "--d": `${DUR[s.k]}s` } as CSSProperties}>
                <path className="wf-sg glow" d={LINKS[s.k]} pathLength={100} />
                <path className="wf-sg" d={LINKS[s.k]} pathLength={100} onAnimationEnd={() => arrive(s.id, s.k)} />
              </g>
            ))}
            {PINS.map((p) => (
              <rect key={p.key} className="wf-pin" x={p.x} y={p.y} width={p.w} height={p.h} rx="2" />
            ))}
            {hits.map((h) => {
              const p = PINS.find((q) => q.key === PIN_OF[h.k])!;
              return <rect key={h.id} className="wf-pf" x={p.x} y={p.y} width={p.w} height={p.h} rx="2" style={{ "--c": HUES[h.k] } as CSSProperties} />;
            })}
          </svg>

          <div className="wf-core">
            {hits.map((h) => <span key={h.id} className="wf-flash" style={{ "--c": HUES[h.k] } as CSSProperties} />)}
            <div key={lastHit} className={`wf-rim${lastHit ? " wf-pop" : ""}`}>
              <div className="wf-well">
                <Logo className="c" label="OriginKit engine" />
              </div>
            </div>
          </div>

          <div className="wf-nodes">
            {systems.map((s, k) => (
              <button
                key={s.name}
                type="button"
                className={`wf-n a-${SLOTS[k].a}${sending[k] ? " on" : ""}`}
                style={{ left: `${(SLOTS[k].x / W) * 100}%`, top: `${(SLOTS[k].y / H) * 100}%`, "--c": HUES[k] } as CSSProperties}
                onClick={() => !still && !sending[k] && fire(k)}
                title="Send a signal"
              >
                <span className="wf-g">{I(s.ic)}</span>
                <span className="wf-nm">{s.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap wide">
        <div className="wf-foot">
          <p>Eleven systems, one engine. We maintain it and improve it every week, so every site you make gets better too.</p>
          <span>Free app · Pay only for hosting</span>
        </div>
      </div>
    </section>
  );
}
