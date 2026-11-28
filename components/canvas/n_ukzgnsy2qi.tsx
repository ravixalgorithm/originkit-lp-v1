"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
// Our System, option B: a spider web. The OriginKit engine sits at its hub; eleven threads run out
// from it, crossed by rings of sagging silk, and each system sits where its thread meets the web,
// its name set outward. A soft sweep turns round the hub and lights each system as it passes.

const css = `
.wb{background:var(--bg)}
.wb .s4-top{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:72px}
.wb .s4-top .ks-lede{justify-self:end}
.wb .s4-top .ks-h{font-size:clamp(28px,3.4vw,44px)}

.wb-stage{position:relative;border:1px solid var(--line);padding:32px 32px 0;overflow:hidden}
.wb-map{position:relative;width:100%;max-width:1060px;margin:0 auto;aspect-ratio:1000/640}
.wb-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.wb-svg path{fill:none;vector-effect:non-scaling-stroke}
.wb-silk{stroke:rgba(255,255,255,.09)}
.wb-silk.o{stroke:rgba(255,255,255,.14)}
.wb-th{stroke:rgba(255,255,255,.12);transition:stroke .5s}
.wb-th.on{stroke:hsl(var(--h) 90% 78%);stroke-width:1.5;stroke-dasharray:6 6;animation:wbFlow .8s linear infinite}
@keyframes wbFlow{to{stroke-dashoffset:-12}}
.wb-sweep{transition:transform 1.8s linear}
.wb-sweep.rs{transition:none}

.wb-core{position:absolute;left:50%;top:50%;z-index:2;width:132px;height:132px;margin:-66px 0 0 -66px;padding:9px;border-radius:38px;background:linear-gradient(165deg,rgba(255,255,255,.34),rgba(255,255,255,.05) 38%,rgba(255,255,255,.02) 62%,rgba(255,255,255,.16));box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.12),0 40px 70px -24px #000}
.wb-well{position:relative;display:grid;place-items:center;width:100%;height:100%;border-radius:30px;overflow:hidden;background:radial-gradient(110% 80% at 50% 0%,#2b2129 0%,#121014 45%,#0a0a0b 100%);box-shadow:inset 0 3px 10px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,255,255,.06)}
.wb-well > *{grid-area:1/1}
.wb-well img{width:52px;height:52px}
.wb-well .w{filter:blur(14px);opacity:.75;mix-blend-mode:plus-lighter}
.wb-well .c{filter:drop-shadow(0 0 6px rgba(255,214,170,.7)) drop-shadow(0 0 20px rgba(249,168,212,.45))}

/* a system: a small lit knot on the web, its name and what it does set outward */
.wb-n{position:absolute;z-index:2;display:flex;align-items:center;gap:12px;padding:0;border:0;background:none;cursor:pointer;transform:translate(-22px,-50%)}
.wb-n{text-align:left}
.wb-n.l{flex-direction:row-reverse;transform:translate(calc(-100% + 22px),-50%);text-align:right}
.wb-n.l .wb-t{align-items:flex-end}
.wb-n .wb-t{width:max-content;max-width:160px}
.wb-k{position:relative;flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--bg);border:1px solid var(--line-2);transition:border-color .5s,box-shadow .5s,transform .5s cubic-bezier(.65,0,.35,1)}
.wb-i{width:18px;height:18px;fill:none;stroke:var(--muted);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:stroke .5s}
.wb-t{display:flex;flex-direction:column;gap:4px;max-width:190px;padding:2px 6px;background:var(--bg)}
.wb-t b{font:450 14px/1.3 var(--sans);color:var(--muted);transition:color .5s}
.wb-t b small{margin-left:6px;font:400 9.5px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;border:1px dashed var(--line-2);border-radius:999px;padding:2px 6px;vertical-align:2px}
.wb-t em{font:normal 400 12.5px/1.4 var(--sans);color:var(--muted);max-height:0;opacity:0;overflow:hidden;transition:max-height .5s,opacity .5s}
.wb-n:hover .wb-t b{color:var(--ink-2)}
.wb-n.on .wb-k{transform:scale(1.15);border-color:hsl(var(--h) 90% 78%);box-shadow:0 0 0 5px hsl(var(--h) 90% 70% / .12),0 0 22px hsl(var(--h) 90% 60% / .45)}
.wb-n.on .wb-i{stroke:#fff}
.wb-n.on .wb-t b{color:var(--ink)}
.wb-n.on .wb-t em{max-height:40px;opacity:1}

.wb-foot{display:flex;align-items:center;justify-content:space-between;gap:24px;margin:16px -32px 0;padding:22px 32px;border-top:1px solid var(--line)}
.wb-foot p{max-width:64ch;font-size:15px;line-height:1.55;color:var(--ink-2)}
.wb-foot span{font:400 12px/1.5 var(--mono);color:var(--muted);white-space:nowrap}
.wb:not(.vis) *{animation-play-state:paused}

@media (max-width:1024px){
  .wb .s4-top{grid-template-columns:1fr;gap:20px;margin-bottom:56px}
  .wb .s4-top .ks-lede{justify-self:start}
  .wb-t{max-width:130px}
  .wb-t b{font-size:12.5px}
  .wb-t em{display:none}
}
@media (max-width:760px){
  .wb-stage{padding:28px 18px 0}
  .wb-map{aspect-ratio:auto;display:flex;flex-direction:column;align-items:center;gap:36px}
  .wb-svg{display:none}
  .wb-core{position:relative;left:auto;top:auto;margin:8px 0 0}
  .wb-nodes{display:grid;grid-template-columns:1fr;gap:14px;width:100%}
  .wb-n,.wb-n.l{position:relative;left:auto!important;top:auto!important;flex-direction:row;transform:none;text-align:left}
  .wb-n .wb-t,.wb-n.l .wb-t{max-width:none;align-items:flex-start}
  .wb-t em{display:block}
  .wb-foot{flex-direction:column;align-items:flex-start;gap:10px;margin:32px -18px 0;padding:20px 18px}
}
@media (prefers-reduced-motion:reduce){.wb-th.on{animation:none;stroke-dasharray:none}.wb-sweep{display:none}}
`;

const I = (d: ReactNode) => <svg className="wb-i" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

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
  { name: "Multi-agent system", soon: true, made: "Several hands on one page.", ic: <><circle cx="12" cy="6" r="2.6" /><circle cx="5.5" cy="17.5" r="2.6" /><circle cx="18.5" cy="17.5" r="2.6" /><path d="M10.6 8.2 7 15.2M13.4 8.2l3.6 7M8.1 17.5h7.8" /></> },
  { name: "Optimization engine", soon: true, made: "Tunes the page as visitors use it.", ic: <><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 18 4-6" /></> },
  { name: "Publishing infrastructure", made: "A live address, in one click.", ic: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></> },
];
const N = systems.length;
const HUES = [330, 25, 205, 270, 160, 45, 300, 190, 225, 120, 285];

// The web, in a 1000×640 box, its hub at the centre and stretched wider than tall (SX).
const W = 1000, H = 640, CX = 500, CY = 320, SX = 1.22;
const ANG = systems.map((_, k) => -90 + (k * 360) / N);
const pt = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [CX + r * SX * Math.cos(a), CY + r * Math.sin(a)] as const;
};
const RINGS = [66, 112, 160, 210, 262];
// Each ring is silk between neighbouring threads, sagging a little toward the hub.
const SILK = RINGS.map((r) =>
  ANG.map((a, k) => {
    const b = ANG[(k + 1) % N] + (k === N - 1 ? 360 : 0);
    const [x1, y1] = pt(a, r), [x2, y2] = pt(b, r), [mx, my] = pt((a + b) / 2, r * 0.9);
    return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }).join("")
);
// The systems sit on the web, alternately on the outer two rings, so it reads as woven rather than a dial.
const NODES = ANG.map((a, k) => {
  const r = k % 2 === 0 ? 262 : 210;
  const [x, y] = pt(a, r);
  const [ex, ey] = pt(a, 280);
  return { x, y, left: x < CX - 4, th: `M${CX} ${CY}L${ex.toFixed(1)} ${ey.toFixed(1)}` };
});
// The sweep: a wedge trailing the leading edge by 26°, drawn round the hub at radius 300.
const SW = 280;
const wedge = (() => {
  const p = (d: number) => [SW * Math.cos((d * Math.PI) / 180), SW * Math.sin((d * Math.PI) / 180)].map((v) => v.toFixed(1)).join(" ");
  return `M0 0L${p(-26)}A${SW} ${SW} 0 0 1 ${p(0)}Z`;
})();

export default function OurSystemWebB() {
  const [live, setLive] = useState(false);
  const [still, setStill] = useState(false);
  const [tick, setTick] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const on = hover ?? tick % N;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setStill(true);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!live || still || hover !== null) return;
    const id = setInterval(() => setTick((t) => t + 1), 1800);
    return () => clearInterval(id);
  }, [live, still, hover]);

  // the sweep's leading edge rests on the system at work; it only ever turns forward
  const deg = ANG[0] + (tick + ((on - (tick % N) + N) % N)) * (360 / N);

  return (
    <section ref={ref} className={`ks wb${live ? " vis" : ""}`} style={{ "--h": HUES[on] } as CSSProperties}>
      <style>{css}</style>
      <div className="wrap wide">
        <div className="s4-top">
          <div>
            <span className="ks-tag">Our system</span>
            <h2 className="ks-h">We build the system.<br /><em>You build the remarkable.</em></h2>
          </div>
          <p className="ks-lede">No more wiring up agents, hunting for tools or rewriting instructions. We keep the whole system behind your AI running and improving, so you can spend your time creating.</p>
        </div>

        <div className="wb-stage">
          <div className="wb-map" onMouseLeave={() => setHover(null)}>
            <svg className="wb-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="wb-sg" gradientUnits="userSpaceOnUse" x1={SW * Math.cos((-26 * Math.PI) / 180)} y1={SW * Math.sin((-26 * Math.PI) / 180)} x2={SW} y2="0">
                  <stop offset="0" stopColor="hsl(var(--h) 90% 70%)" stopOpacity="0" />
                  <stop offset="1" stopColor="hsl(var(--h) 90% 70%)" stopOpacity=".16" />
                </linearGradient>
              </defs>
              {!still && (
                <g transform={`translate(${CX} ${CY}) scale(${SX} 1)`}>
                  <g className="wb-sweep" style={{ transform: `rotate(${deg}deg)` }}>
                    <path d={wedge} fill="url(#wb-sg)" style={{ stroke: "none" }} />
                  </g>
                </g>
              )}
              {SILK.map((d, i) => <path key={i} className={`wb-silk${i === RINGS.length - 1 ? " o" : ""}`} d={d} />)}
              {NODES.map((n, k) => <path key={k} className={`wb-th${k === on ? " on" : ""}`} d={n.th} />)}
            </svg>

            <div className="wb-core">
              <div className="wb-well">
                <img className="w" src="/originkit-logo.svg" alt="" />
                <img className="c" src="/originkit-logo.svg" alt="OriginKit engine" />
              </div>
            </div>

            <div className="wb-nodes" aria-live="polite">
              {systems.map((s, k) => (
                <button
                  key={s.name}
                  type="button"
                  className={`wb-n${NODES[k].left ? " l" : ""}${k === on ? " on" : ""}`}
                  style={{ left: `${(NODES[k].x / W) * 100}%`, top: `${(NODES[k].y / H) * 100}%` }}
                  onMouseEnter={() => setHover(k)}
                  onFocus={() => setHover(k)}
                  onBlur={() => setHover(null)}
                >
                  <span className="wb-k">{I(s.ic)}</span>
                  <span className="wb-t">
                    <b>{s.name}{s.soon && <small>Soon</small>}</b>
                    <em>{s.made}</em>
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="wb-foot">
            <p>Eleven systems, one engine. We maintain it and improve it every week, so every site you make gets better too.</p>
            <span>Free app · Pay only for hosting</span>
          </div>
        </div>
      </div>
    </section>
  );
}
