"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
// Our System, option A: the OriginKit engine in the middle, the eleven systems on an orbit round it,
// each joined to it by a curved thread and to its neighbours by a faint ring, like a web.
// One system at a time lights and sends a spark down its thread into the engine. Hovering holds one.

const css = `
.wa{background:var(--bg)}
.wa .s4-top{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:72px}
.wa .s4-top .ks-lede{justify-self:end}
.wa .s4-top .ks-h{font-size:clamp(28px,3.4vw,44px)}

.wa-stage{position:relative;border:1px solid var(--line);padding:40px 32px 0;overflow:hidden}
.wa-now{position:absolute;left:32px;top:28px;z-index:3;display:flex;flex-direction:column;gap:8px;max-width:240px}
.wa-now span{font:400 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.wa-now span b{font-weight:400;color:var(--ink-2)}
.wa-now p{font-size:14px;line-height:1.45;color:var(--ink-2);animation:waIn .5s var(--ease)}
.wa-key{position:absolute;right:32px;top:28px;z-index:3;font:400 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}

.wa-map{position:relative;width:100%;max-width:1040px;margin:0 auto;aspect-ratio:1000/660}
.wa-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.wa-svg path{fill:none;vector-effect:non-scaling-stroke}
.wa-ring{stroke:rgba(255,255,255,.08);stroke-dasharray:2 6}
.wa-x{stroke:rgba(255,255,255,.045)}
.wa-sp{stroke:rgba(255,255,255,.13);stroke-width:1;transition:stroke .5s,stroke-width .5s}
.wa-sp.on{stroke:hsl(var(--h) 90% 78%);stroke-width:1.5}
.wa-orbit{fill:none;stroke:rgba(255,255,255,.06)}
.wa-spark{fill:#fff}

/* the engine */
.wa-core{position:absolute;left:50%;top:50%;z-index:2;width:150px;height:150px;margin:-75px 0 0 -75px;padding:10px;border-radius:42px;background:linear-gradient(165deg,rgba(255,255,255,.34),rgba(255,255,255,.05) 38%,rgba(255,255,255,.02) 62%,rgba(255,255,255,.16));box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -1px 0 rgba(255,255,255,.12),0 40px 70px -24px #000}
.wa-core::before{content:"";position:absolute;z-index:-1;left:50%;top:50%;width:360px;height:360px;margin:-180px;border-radius:50%;background:radial-gradient(closest-side,hsl(var(--h) 85% 60% / .22),hsl(var(--h) 85% 60% / .05) 55%,transparent);transition:background .7s;pointer-events:none}
.wa-well{position:relative;display:grid;place-items:center;width:100%;height:100%;border-radius:33px;overflow:hidden;background:radial-gradient(110% 80% at 50% 0%,#2b2129 0%,#121014 45%,#0a0a0b 100%);box-shadow:inset 0 3px 10px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,255,255,.06)}
.wa-well > *{grid-area:1/1}
.wa-well img{width:58px;height:58px}
.wa-well .w{filter:blur(14px);opacity:.75;mix-blend-mode:plus-lighter}
.wa-well .c{filter:drop-shadow(0 0 6px rgba(255,214,170,.7)) drop-shadow(0 0 20px rgba(249,168,212,.45))}
.wa-hit::after{content:"";position:absolute;inset:0;border-radius:inherit;border:1px solid hsl(var(--h) 90% 78% / .8);pointer-events:none;animation:waPulse 1.1s cubic-bezier(.2,.7,.3,1) .75s both}
@keyframes waPulse{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(1.5)}}
.wa-cap{position:absolute;left:50%;top:calc(50% + 92px);z-index:2;transform:translateX(-50%);font:400 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-2);white-space:nowrap;background:var(--bg);padding:4px 8px}

/* the systems */
.wa-nodes{position:absolute;inset:0}
.wa-n{position:absolute;z-index:2;display:flex;flex-direction:column;align-items:center;gap:10px;width:180px;margin-left:-90px;margin-top:-26px;padding:0;border:0;background:none;cursor:pointer;text-align:center}
.wa-g{position:relative;width:52px;height:52px;padding:4px;border-radius:16px;background:linear-gradient(165deg,rgba(255,255,255,.26),rgba(255,255,255,.04) 40%,rgba(255,255,255,.02) 62%,rgba(255,255,255,.12));box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -1px 0 rgba(255,255,255,.08),0 16px 30px -14px #000;transition:transform .5s cubic-bezier(.65,0,.35,1)}
.wa-gw{display:grid;place-items:center;width:100%;height:100%;border-radius:12px;background:radial-gradient(110% 80% at 50% 0%,#1c1a1f 0%,#0e0e10 60%,#0a0a0b 100%);box-shadow:inset 0 2px 6px rgba(0,0,0,.85),inset 0 0 0 1px rgba(255,255,255,.05);transition:background .5s}
.wa-i{width:20px;height:20px;fill:none;stroke:var(--muted);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:stroke .5s}
.wa-n:hover .wa-i{stroke:var(--ink-2)}
.wa-nm{display:block;font:450 13.5px/1.3 var(--sans);color:var(--muted);transition:color .5s;padding:3px 8px;background:var(--bg)}
.wa-nm small{display:block;margin-top:4px;font:400 9.5px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;opacity:.75}
.wa-n.on .wa-g{transform:scale(1.15)}
.wa-n.on .wa-g::before{content:"";position:absolute;left:24%;right:24%;bottom:-1px;height:2px;border-radius:50%;background:hsl(var(--h) 90% 82%)}
.wa-n.on .wa-gw{background:radial-gradient(90% 65% at 50% 115%,hsl(var(--h) 85% 58% / .5),transparent 72%),radial-gradient(110% 80% at 50% 0%,#1d1b20 0%,#0e0e10 60%,#0a0a0b 100%)}
.wa-n.on .wa-i{stroke:#fff}
.wa-n.on .wa-nm{color:var(--ink)}

.wa-foot{display:flex;align-items:center;justify-content:space-between;gap:24px;margin:24px -32px 0;padding:22px 32px;border-top:1px solid var(--line)}
.wa-foot p{max-width:64ch;font-size:15px;line-height:1.55;color:var(--ink-2)}
.wa-foot span{font:400 12px/1.5 var(--mono);color:var(--muted);white-space:nowrap}

@keyframes waIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.wa:not(.vis) *{animation-play-state:paused}

@media (max-width:1024px){
  .wa .s4-top{grid-template-columns:1fr;gap:20px;margin-bottom:56px}
  .wa .s4-top .ks-lede{justify-self:start}
  .wa-now,.wa-key{position:static;max-width:none;margin-bottom:16px}
  .wa-n{width:120px;margin-left:-60px}
  .wa-nm{font-size:12px}
}
@media (max-width:760px){
  .wa-stage{padding:28px 18px 0}
  .wa-map{aspect-ratio:auto;display:flex;flex-direction:column;align-items:center;gap:40px}
  .wa-svg{display:none}
  .wa-core{position:relative;left:auto;top:auto;margin:20px 0 0}
  .wa-cap{position:static;transform:none;margin-top:-20px}
  .wa-nodes{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:24px 12px;width:100%}
  .wa-n{position:relative;left:auto!important;top:auto!important;width:auto;margin:0}
  .wa-foot{flex-direction:column;align-items:flex-start;gap:10px;margin:32px -18px 0;padding:20px 18px}
}
@media (prefers-reduced-motion:reduce){.wa-hit::after,.wa-now p{animation:none}}
`;

const I = (d: ReactNode) => <svg className="wa-i" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>;

type Sys = { name: string; ic: ReactNode; soon?: boolean; made: string };
const systems: Sys[] = [
  { name: "Design knowledge & skills", made: "Sets the type, the spacing and the words.", ic: <><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h11" /></> },
  { name: "Design DNA engine", made: "Takes a brand's look from a reference.", ic: <><path d="M7 3c0 6 10 6 10 9s-10 3-10 9" /><path d="M17 3c0 6-10 6-10 9s10 3 10 9" /><path d="M8.5 7h7M8.5 17h7" /></> },
  { name: "Component library", made: "Hundreds of parts, restyled to the brand.", ic: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></> },
  { name: "Creative tools", made: "Logos, artwork and pictures, made on the spot.", ic: <><path d="M4 20 14 10" /><path d="m15 3 1.4 3.1L19.5 7.5l-3.1 1.4L15 12l-1.4-3.1-3.1-1.4 3.1-1.4z" /></> },
  { name: "Component builder", made: "Builds the piece nobody has made yet.", ic: <><path d="m8 6-5 6 5 6" /><path d="m16 6 5 6-5 6" /><path d="m13.5 4-3 16" /></> },
  { name: "Animation engine", made: "Motion that feels considered, not busy.", ic: <path d="M2 12c2.5-6 5-6 7.5 0s5 6 7.5 0 3.5-4 5-4" /> },
  { name: "Design critique engine", made: "Looks at the page and fixes what's off.", ic: <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> },
  { name: "Creative canvas", made: "Lays out versions side by side to compare.", ic: <><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="16" rx="1.5" /><rect x="3" y="13" width="8" height="7" rx="1.5" /></> },
  { name: "Multi-agent system", soon: true, made: "Several hands on one page. Coming soon.", ic: <><circle cx="12" cy="6" r="2.6" /><circle cx="5.5" cy="17.5" r="2.6" /><circle cx="18.5" cy="17.5" r="2.6" /><path d="M10.6 8.2 7 15.2M13.4 8.2l3.6 7M8.1 17.5h7.8" /></> },
  { name: "Optimization engine", soon: true, made: "Tunes the page as visitors use it. Coming soon.", ic: <><path d="M4 18a8 8 0 1 1 16 0" /><path d="m12 18 4-6" /></> },
  { name: "Publishing infrastructure", made: "A live address, in one click.", ic: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></> },
];
const N = systems.length;
const HUES = [330, 25, 205, 270, 160, 45, 300, 190, 225, 120, 285];

// The map, in a 1000×660 box: the engine at the centre, the systems on an ellipse round it.
const W = 1000, H = 660, CX = 500, CY = 330, RX = 410, RY = 248;
const NODES = systems.map((_, k) => {
  const a = ((-90 + (k * 360) / N) * Math.PI) / 180;
  const x = CX + RX * Math.cos(a), y = CY + RY * Math.sin(a);
  // each thread bows a little to one side, so the web feels drawn rather than ruled
  const mx = (CX + x) / 2, my = (CY + y) / 2, dx = x - CX, dy = y - CY;
  const cx = mx - dy * 0.14, cy = my + dx * 0.14;
  return { x, y, in: `M${x.toFixed(1)} ${y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${CX} ${CY}` };
});
const RING = NODES.map((n, k) => {
  const m = NODES[(k + 1) % N];
  return `M${n.x.toFixed(1)} ${n.y.toFixed(1)}L${m.x.toFixed(1)} ${m.y.toFixed(1)}`;
});
const CROSS = NODES.map((n, k) => {
  const m = NODES[(k + 3) % N];
  return `M${n.x.toFixed(1)} ${n.y.toFixed(1)}L${m.x.toFixed(1)} ${m.y.toFixed(1)}`;
});

export default function OurSystemWebA() {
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

  return (
    <section ref={ref} className={`ks wa${live ? " vis" : ""}`} style={{ "--h": HUES[on] } as CSSProperties}>
      <style>{css}</style>
      <div className="wrap wide">
        <div className="s4-top">
          <div>
            <span className="ks-tag">Our system</span>
            <h2 className="ks-h">We build the system.<br /><em>You build the remarkable.</em></h2>
          </div>
          <p className="ks-lede">No more wiring up agents, hunting for tools or rewriting instructions. We keep the whole system behind your AI running and improving, so you can spend your time creating.</p>
        </div>

        <div className="wa-stage">
          <div className="wa-now" aria-live="polite">
            <span><b>{String(on + 1).padStart(2, "0")}</b> / {N} at work</span>
            <p key={on}>{systems[on].made}</p>
          </div>
          <span className="wa-key">Eleven systems, one engine</span>

          <div className="wa-map" onMouseLeave={() => setHover(null)}>
            <svg className="wa-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
              <ellipse className="wa-orbit" cx={CX} cy={CY} rx={RX} ry={RY} />
              <ellipse className="wa-orbit" cx={CX} cy={CY} rx={RX * 0.55} ry={RY * 0.55} />
              {CROSS.map((d) => <path key={d} className="wa-x" d={d} />)}
              {RING.map((d) => <path key={d} className="wa-ring" d={d} />)}
              {NODES.map((n, k) => <path key={k} className={`wa-sp${k === on ? " on" : ""}`} d={n.in} />)}
              {!still && (
                <circle key={`s${on}`} className="wa-spark" r="3.5" opacity="0">
                  <animateMotion dur="0.9s" begin="0s" fill="freeze" path={NODES[on].in} calcMode="spline" keyTimes="0;1" keySplines=".5 0 .5 1" />
                  <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="0.9s" fill="freeze" />
                </circle>
              )}
            </svg>

            <div key={`c${still ? 0 : on}`} className={`wa-core${still ? "" : " wa-hit"}`}>
              <div className="wa-well">
                <img className="w" src="/originkit-logo.svg" alt="" />
                <img className="c" src="/originkit-logo.svg" alt="OriginKit engine" />
              </div>
            </div>
            <span className="wa-cap">OriginKit engine</span>

            <div className="wa-nodes">
              {systems.map((s, k) => (
                <button
                  key={s.name}
                  type="button"
                  className={`wa-n${k === on ? " on" : ""}`}
                  style={{ left: `${(NODES[k].x / W) * 100}%`, top: `${(NODES[k].y / H) * 100}%` }}
                  onMouseEnter={() => setHover(k)}
                  onFocus={() => setHover(k)}
                  onBlur={() => setHover(null)}
                >
                  <span className="wa-g"><span className="wa-gw">{I(s.ic)}</span></span>
                  <span className="wa-nm">{s.name}{s.soon && <small>Soon</small>}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="wa-foot">
            <p>Eleven systems, one engine. We maintain it and improve it every week, so every site you make gets better too.</p>
            <span>Free app · Pay only for hosting</span>
          </div>
        </div>
      </div>
    </section>
  );
}
