"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
// Our System, option E: converge. Every six seconds a lit piece leaves each of the eleven systems at the
// same moment, speeds up along its trace, and all eleven reach the chip together: the pins flash, the chip
// gives one soft pulse and a ring ripples out. Then it's quiet till the next wave. With each wave the
// chip's colour moves one gentle step along the spectrum of the systems' colours (a slow blend, never a
// jump). No system is picked out on its own; hovering one lights it, its trace and the chip.

const WAVE = 6; // seconds
const css = `
@property --h{syntax:"<number>";inherits:true;initial-value:25}
.we{background:var(--bg)}
.we .s4-top{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:72px}
.we .s4-top .ks-lede{justify-self:end}
.we .s4-top .ks-h{font-size:clamp(28px,3.4vw,44px)}

.we-stage{position:relative;border:1px solid var(--line);padding:96px 32px 0;overflow:hidden}
.we-now{position:absolute;left:32px;top:28px;z-index:3;display:flex;flex-direction:column;gap:8px;max-width:240px}
.we-now span{display:flex;align-items:center;gap:8px;font:400 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.we-now span i{width:6px;height:6px;border-radius:50%;background:var(--dot,#ffb36b)}
.we-now p{font-size:14px;line-height:1.45;color:var(--ink-2);animation:weIn .5s var(--ease)}
.we-key{position:absolute;right:32px;top:28px;z-index:3;font:400 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}

.we-map{position:relative;width:100%;max-width:1040px;margin:0 auto;aspect-ratio:1000/660}
.we-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.we-svg path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.we-tr{stroke:rgba(255,255,255,.1);stroke-width:1.2;transition:stroke .5s}
.we-dd{stroke:rgba(255,255,255,.07);stroke-width:1.2}
.we-end{fill:rgba(255,255,255,.12)}
/* the wave: each piece leaves its system, gathers speed, and lands on the chip at 42% of the wave */
.we-cm{stroke:hsl(var(--c) 95% 76%);stroke-width:2.6;stroke-dasharray:16 400;stroke-dashoffset:-100;opacity:0;animation:weGo ${WAVE}s linear infinite}
.we-tl{stroke:hsl(var(--c) 95% 66%);stroke-width:1.4;stroke-dasharray:34 400;stroke-dashoffset:-100;opacity:0;animation:weGoT ${WAVE}s linear infinite}
@keyframes weGo{
  0%{stroke-dashoffset:-100;opacity:0;animation-timing-function:cubic-bezier(.5,0,.85,.5)}
  4%{opacity:1}
  42%{stroke-dashoffset:16;opacity:1}
  42.5%,100%{stroke-dashoffset:16;opacity:0}
}
@keyframes weGoT{
  0%{stroke-dashoffset:-100;opacity:0;animation-timing-function:cubic-bezier(.5,0,.85,.5)}
  6%{opacity:.35}
  42%{stroke-dashoffset:34;opacity:.35}
  43%,100%{stroke-dashoffset:34;opacity:0}
}
.we-pin{fill:rgba(255,255,255,.16)}
.we-pin.lnk{animation:wePin ${WAVE}s linear infinite}
@keyframes wePin{0%,40%{fill:rgba(255,255,255,.16)}43%{fill:hsl(var(--c) 95% 80%)}62%,100%{fill:rgba(255,255,255,.16)}}

/* hovering one system: only its piece keeps travelling */
.we-map.hov .we-cm,.we-map.hov .we-tl{visibility:hidden}
.we-map.hov .we-cm.on,.we-map.hov .we-tl.on{visibility:visible}
.we-map.hov .we-tr.on{stroke:hsl(var(--c) 85% 70% / .55)}

/* the chip: its colour (--h) moves one step per wave; it pulses as the wave lands */
.we-core{position:absolute;left:50%;top:50%;z-index:2;width:18%;aspect-ratio:1;transform:translate(-50%,-50%);animation:weHue ${WAVE * 11}s linear infinite}
.we-core.hov{animation:none;--h:var(--hc);transition:--h .6s ease}
.we-core::before{content:"";position:absolute;z-index:-1;left:50%;top:50%;width:250%;height:250%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,transparent 30%,hsl(var(--h) 90% 58% / .22) 42%,hsl(var(--h) 90% 55% / .05) 65%,transparent);pointer-events:none}
.we-rip{position:absolute;inset:0;border-radius:24%;border:1px solid hsl(var(--h) 90% 72%);opacity:0;pointer-events:none;animation:weRip ${WAVE}s linear infinite}
.we-rip.b{animation-delay:.22s}
@keyframes weRip{0%,41.5%{opacity:0;transform:scale(1)}43%{opacity:.7;transform:scale(1.02)}72%,100%{opacity:0;transform:scale(1.9)}}
.we-rim{position:absolute;inset:0;border-radius:24%;padding:6%;background:linear-gradient(160deg,hsl(var(--h) 45% 88% / .75),rgba(255,255,255,.12) 30%,rgba(255,255,255,.04) 60%,hsl(var(--h) 60% 70% / .45));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 0 34px hsl(var(--h) 90% 60% / .35),0 40px 70px -24px #000;animation:wePulse ${WAVE}s linear infinite}
@keyframes wePulse{0%,41%{transform:scale(1);filter:brightness(1)}45%{transform:scale(1.045);filter:brightness(1.35)}70%,100%{transform:scale(1);filter:brightness(1)}}
.we-well{position:relative;display:grid;place-items:center;width:100%;height:100%;border-radius:20%;overflow:hidden;background:radial-gradient(110% 80% at 50% 0%,#2a2428 0%,#121014 45%,#0a0a0b 100%),#0a0a0b;box-shadow:inset 0 3px 12px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,255,255,.06)}
.we-well > svg{grid-area:1/1;width:44%;height:44%;overflow:visible}
.we-lg-a{stop-color:hsl(calc(var(--h) + 22) 100% 74%)}
.we-lg-b{stop-color:hsl(var(--h) 95% 58%)}
.we-well .c{filter:drop-shadow(0 2px 6px rgba(0,0,0,.6)) drop-shadow(0 0 10px hsl(var(--h) 90% 60% / .35))}
.we-map.hov .we-rip,.we-map.hov .we-rim{animation-play-state:paused}

/* the systems: a pill each, where its trace ends; lit only when hovered */
.we-n{position:absolute;z-index:2;display:flex;align-items:center;gap:10px;width:max-content;white-space:nowrap;min-height:46px;padding:6px 16px 6px 6px;transform:translate(-50%,-50%);border:1px solid var(--line);border-radius:14px;background:#0b0b0c;cursor:pointer;text-align:left;transition:border-color .4s,box-shadow .4s}
.we-n.a-r{transform:translate(-100%,-50%)}
.we-n.a-l{transform:translate(0,-50%)}
.we-g{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:radial-gradient(110% 80% at 50% 0%,#1c1a1f 0%,#0e0e10 60%,#0a0a0b 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.07);transition:background .4s}
.we-i{width:16px;height:16px;fill:none;stroke:hsl(var(--c) 50% 70%);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:stroke .4s}
.we-nm{font:450 13px/1.25 var(--sans);color:var(--ink-2);transition:color .4s}
.we-n.on{border-color:hsl(var(--c) 85% 70% / .7);box-shadow:0 0 0 4px hsl(var(--c) 90% 65% / .08),0 0 24px hsl(var(--c) 90% 60% / .25)}
.we-n.on .we-g{background:radial-gradient(90% 70% at 50% 115%,hsl(var(--c) 85% 58% / .55),transparent 72%),#0e0e10}
.we-n.on .we-i{stroke:#fff}
.we-n.on .we-nm{color:var(--ink)}

.we-foot{display:flex;align-items:center;justify-content:space-between;gap:24px;margin:24px -32px 0;padding:22px 32px;border-top:1px solid var(--line)}
.we-foot p{max-width:64ch;font-size:15px;line-height:1.55;color:var(--ink-2)}
.we-foot span{font:400 12px/1.5 var(--mono);color:var(--muted);white-space:nowrap}

@keyframes weIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.we:not(.vis) *{animation-play-state:paused!important}

@media (max-width:1024px){
  .we .s4-top{grid-template-columns:1fr;gap:20px;margin-bottom:56px}
  .we .s4-top .ks-lede{justify-self:start}
  .we-now,.we-key{position:static;max-width:none;margin-bottom:16px}
  .we-n{gap:8px;padding-right:10px;min-height:38px}
  .we-g{width:26px;height:26px}
  .we-nm{font-size:11.5px}
}
@media (max-width:760px){
  .we-stage{padding:28px 18px 0}
  .we-map{aspect-ratio:auto;display:flex;flex-direction:column;align-items:center;gap:36px}
  .we-svg{display:none}
  .we-core{position:relative;left:auto;top:auto;width:150px;transform:none;margin-top:16px}
  .we-nodes{display:grid;grid-template-columns:1fr;gap:10px;width:100%}
  .we-n,.we-n.a-r,.we-n.a-l{position:relative;left:auto!important;top:auto!important;width:auto;transform:none}
  .we-foot{flex-direction:column;align-items:flex-start;gap:10px;margin:32px -18px 0;padding:20px 18px}
}
@media (prefers-reduced-motion:reduce){.we-cm,.we-tl,.we-rip{display:none}.we-core,.we-rim,.we-pin.lnk,.we-now p{animation:none}}
`;

const I = (d: ReactNode) => <svg className="we-i" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

type Sys = { name: string; ic: ReactNode; made: string };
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

// The chip's colour, one step per wave along the systems' hues in spectrum order (so each step is small),
// blending over 1.8s just as the wave lands, then holding. The last step wraps round (330 → 385 = 25).
const STEPS = [...HUES].sort((a, b) => a - b);
const HUE_KF = (() => {
  const total = WAVE * N, land = WAVE * 0.42, blend = 1.8;
  const pct = (t: number) => `${((t / total) * 100).toFixed(3)}%`;
  let k = `@keyframes weHue{0%{--h:${STEPS[0]}}`;
  for (let i = 0; i < N; i++) {
    const from = STEPS[i], to = i === N - 1 ? STEPS[0] + 360 : STEPS[i + 1];
    const t = i * WAVE + land;
    k += `${pct(t)}{--h:${from}}${pct(t + blend)}{--h:${to}}`;
  }
  return k + `100%{--h:${STEPS[0] + 360}}}`;
})();

// The board, 1000×660. The chip is 180 square at the centre, five pins a side at -60…60 from the middle.
const W = 1000, H = 660, CX = 500, CY = 330, HALF = 90, PIN = 14;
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
  const end: P = s.a === "r" ? [s.x - 14, s.y] : s.a === "l" ? [s.x + 14, s.y] : [s.x, s.y];
  return route([start, ...s.via, end]);
});
const USED = new Set(SLOTS.map((s) => `${s.side}${s.o}`));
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
function Logo() {
  return (
    <svg className="c" viewBox="0 0 340 329" role="img" aria-label="OriginKit engine">
      <defs>
        <linearGradient id="we-lg" x1="169" y1="30" x2="169" y2="297" gradientUnits="userSpaceOnUse">
          <stop offset="0" className="we-lg-a" />
          <stop offset=".94" className="we-lg-b" />
        </linearGradient>
      </defs>
      <path d={MARK} fill="url(#we-lg)" />
      <path d="M35.95 199.945C35.17 158.051 60.654 67.27 168.826 39.301C152.398 55.507 79.896 121.899 35.95 199.945Z" fill="#fff" fillOpacity=".22" style={{ filter: "blur(8px)" }} />
    </svg>
  );
}

export default function OurSystemWebE() {
  const [live, setLive] = useState(false);
  const [still, setStill] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStill(true);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`ks we${live ? " vis" : ""}`}>
      <style>{css + HUE_KF}</style>
      <div className="wrap wide">
        <div className="s4-top">
          <div>
            <span className="ks-tag">Our system</span>
            <h2 className="ks-h">We build the system.<br /><em>You build the remarkable.</em></h2>
          </div>
          <p className="ks-lede">No more wiring up agents, hunting for tools or rewriting instructions. We keep the whole system behind your AI running and improving, so you can spend your time creating.</p>
        </div>

        <div className="we-stage">
          <div className="we-now" aria-live="polite">
            {hover === null ? (
              <>
                <span><i />All {N} at once</span>
                <p key="all">Every system feeds the engine together, in one movement. Point at one to follow it.</p>
              </>
            ) : (
              <>
                <span><i style={{ "--dot": `hsl(${HUES[hover]} 90% 70%)` } as CSSProperties} />{String(hover + 1).padStart(2, "0")} / {N}</span>
                <p key={hover}>{systems[hover].made}</p>
              </>
            )}
          </div>
          <span className="we-key">Eleven systems, one engine</span>

          <div className={`we-map${hover !== null ? " hov" : ""}`} onMouseLeave={() => setHover(null)}>
            <svg className="we-svg" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
              {STUBS.map((s) => <path key={s.d} className="we-dd" d={s.d} />)}
              {STUBS.map((s) => <circle key={`e${s.d}`} className="we-end" cx={s.end[0]} cy={s.end[1]} r="2.5" />)}
              {LINKS.map((d, k) => (
                <path key={d} className={`we-tr${k === hover ? " on" : ""}`} d={d} style={{ "--c": HUES[k] } as CSSProperties} />
              ))}
              {!still && LINKS.map((d, k) => (
                <path key={`t${d}`} className={`we-tl${k === hover ? " on" : ""}`} d={d} pathLength={100} style={{ "--c": HUES[k] } as CSSProperties} />
              ))}
              {!still && LINKS.map((d, k) => (
                <path key={`p${d}`} className={`we-cm${k === hover ? " on" : ""}`} d={d} pathLength={100} style={{ "--c": HUES[k] } as CSSProperties} />
              ))}
              {PINS.map((p) => {
                const k = PIN_OF.indexOf(p.key);
                return (
                  <rect
                    key={p.key}
                    className={`we-pin${k >= 0 && !still ? " lnk" : ""}`}
                    x={p.x} y={p.y} width={p.w} height={p.h} rx="2"
                    style={k >= 0 ? ({ "--c": HUES[k] } as CSSProperties) : undefined}
                  />
                );
              })}
            </svg>

            <div
              className={`we-core${hover !== null ? " hov" : ""}`}
              style={hover !== null ? ({ "--hc": HUES[hover] } as CSSProperties) : undefined}
            >
              {!still && <><span className="we-rip" /><span className="we-rip b" /></>}
              <div className="we-rim">
                <div className="we-well"><Logo /></div>
              </div>
            </div>

            <div className="we-nodes">
              {systems.map((s, k) => (
                <button
                  key={s.name}
                  type="button"
                  className={`we-n a-${SLOTS[k].a}${k === hover ? " on" : ""}`}
                  style={{ left: `${(SLOTS[k].x / W) * 100}%`, top: `${(SLOTS[k].y / H) * 100}%`, "--c": HUES[k] } as CSSProperties}
                  onMouseEnter={() => setHover(k)}
                  onFocus={() => setHover(k)}
                  onBlur={() => setHover(null)}
                >
                  <span className="we-g">{I(s.ic)}</span>
                  <span className="we-nm">{s.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="we-foot">
            <p>Eleven systems, one engine. We maintain it and improve it every week, so every site you make gets better too.</p>
            <span>Free app · Pay only for hosting</span>
          </div>
        </div>
      </div>
    </section>
  );
}
