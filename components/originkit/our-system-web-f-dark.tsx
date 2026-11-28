"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
// Our System, option F (dark): a soft map on the page's black. A near-black panel washed in faint colour; the eleven
// systems float on it as pills with blurred two-colour halos, and the OriginKit mark sits in the middle.
// Dashed curves run from every system to the mark, each knotted with a small square, and a few long
// sweeping curves cross the panel and run off its edges. The dashes drift slowly toward the mark;
// pointing at a system darkens its line and speeds it up.

const css = `
.wf{background:var(--bg);color:var(--ink);overflow:hidden}
.wf .s4-top{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:40px}
.wf .s4-top .ks-lede{justify-self:end}
.wf .ks-h{font-size:clamp(28px,3.4vw,44px)}

.wf-stage{position:relative;width:100%;aspect-ratio:1200/720}
.wf-panel{position:absolute;left:0;right:0;top:11%;bottom:11%;border:1px solid rgba(255,255,255,.06);background:
  radial-gradient(28% 40% at 14% 82%,rgba(255,120,70,.16),transparent 70%),
  radial-gradient(26% 38% at 46% 92%,rgba(255,173,47,.14),transparent 70%),
  radial-gradient(24% 36% at 70% 80%,rgba(255,110,150,.12),transparent 70%),
  radial-gradient(30% 40% at 30% 70%,rgba(220,120,170,.10),transparent 70%),
  radial-gradient(22% 30% at 88% 40%,rgba(110,160,255,.10),transparent 70%),
  radial-gradient(30% 34% at 50% 50%,rgba(253,90,30,.10),transparent 70%),
  #0d0c0b}
/* the drawing runs a little past the stage on each side and fades out at its edges, never over the text */
.wf-svg{position:absolute;top:0;left:-10%;width:120%;height:100%;pointer-events:none;
  -webkit-mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent),linear-gradient(180deg,transparent,#000 9%,#000 91%,transparent);-webkit-mask-composite:source-in;
  mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent) ,linear-gradient(180deg,transparent,#000 9%,#000 91%,transparent);mask-composite:intersect}
.wf-svg path{fill:none;stroke-linecap:round}
.wf-arc{stroke:#e9e2d8;stroke-width:1.1;stroke-dasharray:6 7;opacity:.18}
.wf-ln{stroke:#f1e6da;stroke-width:1.15;stroke-dasharray:6 7;opacity:.5;animation:wfFlow 2.2s linear infinite;transition:opacity .3s,stroke-width .3s}
@keyframes wfFlow{to{stroke-dashoffset:-13}}
.wf-ln.on{opacity:1;stroke-width:1.8;animation-duration:.7s;stroke:#ffcf9e}
.wf-dim .wf-ln:not(.on){opacity:.16}
.wf-knot{fill:#e9e2d8;opacity:.75;transition:transform .3s,fill .3s,opacity .3s;transform-box:fill-box;transform-origin:center}
.wf-knot.on{transform:scale(1.5);fill:var(--accent);opacity:1}

/* the pills: light text on a dark glass pill, its colour glowing in from the edge */
.wf-p{position:absolute;z-index:2;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:10px;padding:.62em 1.15em;border:0;background:none;font:450 clamp(13px,1.45vw,19px)/1 var(--sans);letter-spacing:-.01em;color:#f4f1ec;white-space:nowrap;cursor:pointer;transition:transform .35s cubic-bezier(.2,.7,.3,1)}
.wf-p:hover,.wf-p:focus-visible{transform:translate(-50%,-50%) scale(1.05);outline:none}
.wf-p::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:999px;background:color-mix(in srgb,var(--in) 10%,#141312);border:1px solid color-mix(in srgb,var(--out) 32%,transparent)}
.wf-halo{position:absolute;inset:-2px;z-index:-2;border-radius:999px;background:color-mix(in srgb,var(--in) 30%,transparent);box-shadow:0 0 0 .3em color-mix(in srgb,var(--out) 40%,transparent),0 0 1.4em .2em color-mix(in srgb,var(--out) 22%,transparent);filter:blur(.42em);animation:wfBreathe 6s ease-in-out infinite;will-change:opacity}
@keyframes wfBreathe{0%,100%{opacity:.6}50%{opacity:.95}}
.wf-p.on .wf-halo{animation:none;opacity:1;box-shadow:0 0 0 .4em color-mix(in srgb,var(--out) 65%,transparent),0 0 2em .4em color-mix(in srgb,var(--out) 35%,transparent)}

/* the engine at the centre */
.wf-core{font-size:clamp(15px,1.75vw,23px);font-weight:550;padding:.7em 1.3em .7em 1em;color:#fff}
.wf-core::after{background:#1a1310;border-color:rgba(255,150,90,.45)}
.wf-core .wf-halo{background:rgba(253,90,30,.35);box-shadow:0 0 0 .45em rgba(255,140,90,.45),0 0 2.6em .8em rgba(253,90,30,.35)}
.wf-core svg{width:1.25em;height:1.25em}

.wf-foot{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:8px;padding-top:22px;border-top:1px solid var(--line)}
.wf-foot p{max-width:64ch;font-size:15px;line-height:1.55;color:var(--ink-2)}
.wf-foot span{font:400 12px/1.5 var(--mono);color:var(--muted);white-space:nowrap}

.wf:not(.vis) *{animation-play-state:paused!important}

@media (max-width:1024px){
  .wf .s4-top{grid-template-columns:1fr;gap:20px}
  .wf .s4-top .ks-lede{justify-self:start}
}
@media (max-width:760px){
  .wf-stage{aspect-ratio:auto;padding:36px 0}
  .wf-panel{left:-20px;right:-20px;top:0;bottom:0}
  .wf-svg{display:none}
  .wf-cloud{position:relative;display:flex;flex-wrap:wrap;justify-content:center;gap:18px 14px;padding:8px 6px}
  .wf-p{position:relative;left:auto!important;top:auto!important;transform:none;font-size:15px}
  .wf-p:hover,.wf-p:focus-visible{transform:scale(1.04)}
  .wf-core{order:-1;flex-basis:auto;margin:0 30% 6px;font-size:18px}
  .wf-foot{flex-direction:column;align-items:flex-start;gap:10px}
}
@media (prefers-reduced-motion:reduce){.wf-ln,.wf-halo{animation:none}}
`;

const systems = [
  "Design knowledge & skills",
  "Design DNA engine",
  "Component library",
  "Creative tools",
  "Component builder",
  "Animation engine",
  "Design critique engine",
  "Creative canvas",
  "Multi-agent system",
  "Optimization engine",
  "Publishing infrastructure",
];

// Colours inside / round the edge of each halo, in turn: yellow on pink, pink on blue, green on yellow,
// blue on pink, yellow on blue.
const PAIRS: [string, string][] = [
  ["#ffe98f", "#ffb1c6"],
  ["#ffb3c6", "#98ccff"],
  ["#a8cf74", "#ffe27a"],
  ["#9cceff", "#ffb1c6"],
  ["#ffe98f", "#98ccff"],
];

// The board is 1200×720; the panel covers 60…1140 by 80…640. Where each pill sits (its centre).
const W = 1200, H = 720;
const C: [number, number] = [600, 360];
const POS: [number, number][] = [
  [270, 182], // Design knowledge & skills
  [650, 142], // Design DNA engine
  [968, 196], // Component library
  [205, 318], // Creative tools
  [1002, 324], // Component builder
  [292, 452], // Animation engine
  [918, 458], // Design critique engine
  [238, 580], // Creative canvas
  [612, 566], // Multi-agent system
  [978, 584], // Optimization engine
  [792, 262], // Publishing infrastructure
];

// A curve from each system to the centre, bowed to one side (alternating), with its knot halfway.
const LINKS = POS.map(([x, y], i) => {
  const dx = C[0] - x, dy = C[1] - y, len = Math.hypot(dx, dy);
  const nx = -dy / len, ny = dx / len, b = (i % 2 ? 1 : -1) * len * 0.28;
  const c1: [number, number] = [x + dx * 0.25 + nx * b, y + dy * 0.25 + ny * b];
  const c2: [number, number] = [x + dx * 0.72 + nx * b * 0.55, y + dy * 0.72 + ny * b * 0.55];
  const mid: [number, number] = [(x + 3 * c1[0] + 3 * c2[0] + C[0]) / 8, (y + 3 * c1[1] + 3 * c2[1] + C[1]) / 8];
  return { d: `M${x} ${y}C${c1[0]} ${c1[1]} ${c2[0]} ${c2[1]} ${C[0]} ${C[1]}`, mid };
});

// Long sweeping curves that cross the panel and run off its edges, as in a hand-drawn map.
const ARCS = [
  "M-120 600C150 360 420 90 760 110S1150 250 1320 150",
  "M90 720C10 580 30 330 250 260S640 300 760 420 1080 520 1320 690",
  "M-120 420C220 520 470 610 780 570S1180 380 1320 240",
  "M760 720C800 640 900 560 1010 520S1240 560 1270 720",
  "M330 0C380 120 520 200 700 225S1010 245 1110 40",
];

const MARK = "M187.309 30.6269C187.35 30.6205 187.392 30.6194 187.433 30.6237L187.465 30.6271C187.655 30.6473 187.809 30.7919 187.841 30.9809C187.865 31.1247 187.816 31.2674 187.711 31.3676C185.092 33.8441 178.626 42.395 177.32 44.2959C169.414 55.8033 163.136 68.0433 159.562 81.5202C158.405 85.887 157.767 90.7782 157.141 95.5519C156.596 99.7138 159.475 103.678 163.641 104.194C210.338 109.98 255.291 83.4909 278.033 43.3006C280.083 39.6791 281.573 35.8707 283.922 32.2891C284.063 32.0728 284.295 31.9328 284.552 31.9033C284.721 31.8839 284.894 31.9103 285.037 32.0026C287.313 33.4739 290.629 40.4931 291.965 43.053C294.738 48.6046 298.453 54.4026 300.89 60.0857C314.997 92.9855 321.809 127.081 311.72 162.166C301.318 198.338 280.104 231.153 250.711 254.847C243.523 260.642 236.959 265.933 228.945 270.557C224.528 273.877 218.436 276.852 213.459 279.37C193.07 289.688 169.745 296.869 146.774 297.36C135.906 297.593 124.642 297.455 113.95 295.554C111.781 295.078 109.627 294.453 107.468 293.954C90.958 290.136 73.235 281.884 60.3516 270.831C43.4966 256.406 31.3493 237.263 25.4766 215.869C13.9287 173.177 32.4597 127.322 59.9279 94.6836C85.3111 64.5513 119.834 43.5252 158.254 34.7974C163.63 33.5657 169.068 32.6192 174.544 31.9621C178.807 31.4827 183.086 31.2945 187.309 30.6269ZM99.8371 230.35C101.005 231.284 107.626 235.65 108.839 236.15C118.802 241.501 132.525 243.615 143.336 240.396C156.064 236.667 166.744 227.949 172.948 216.225C177.49 207.77 176.403 196.131 174.418 187.149L173.997 186.68L173.351 186.66L119.576 218.439C112.55 222.667 106.751 225.04 100.008 230.217L99.8371 230.35ZM80.0254 233.866C81.8287 232.751 83.5954 230.832 84.9804 229.231L47.8168 196.119C42.925 209.005 49.139 231.392 63.1078 236.552C67.2972 238.14 71.9472 237.987 76.023 236.127C77.4472 235.463 78.7465 234.49 80.0254 233.866Z";

const at = ([x, y]: [number, number]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

export default function OurSystemWebF() {
  const [live, setLive] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`ks wf${live ? " vis" : ""}`}>
      <style>{css}</style>
      <div className="wrap wide">
        <div className="s4-top">
          <div>
            <span className="ks-tag">Our system</span>
            <h2 className="ks-h">We build the system.<br /><em>You build the remarkable.</em></h2>
          </div>
          <p className="ks-lede">No more wiring up agents, hunting for tools or rewriting instructions. We keep the whole system behind your AI running and improving, so you can spend your time creating.</p>
        </div>

        <div className={`wf-stage${hover !== null ? " wf-dim" : ""}`} onMouseLeave={() => setHover(null)}>
          <div className="wf-panel" aria-hidden="true" />
          <svg className="wf-svg" viewBox={`${-W * 0.1} 0 ${W * 1.2} ${H}`} aria-hidden="true">
            {ARCS.map((d) => <path key={d} className="wf-arc" d={d} />)}
            {LINKS.map((l, i) => <path key={l.d} className={`wf-ln${hover === i ? " on" : ""}`} d={l.d} />)}
            {LINKS.map((l, i) => (
              <rect key={`k${i}`} className={`wf-knot${hover === i ? " on" : ""}`} x={l.mid[0] - 6} y={l.mid[1] - 6} width="12" height="12" />
            ))}
          </svg>

          <div className="wf-cloud">
            <div className="wf-p wf-core" style={{ ...at(C), "--in": "#ffd9a0", "--out": "#ffa3b8" } as CSSProperties} role="img" aria-label="OriginKit engine">
              <span className="wf-halo" style={{ animationDelay: "-1s" }} />
              <svg viewBox="0 0 340 329" aria-hidden="true">
                <defs>
                  <linearGradient id="wf-lg" x1="169" y1="30" x2="169" y2="297" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="#ffb25c" />
                    <stop offset="1" stopColor="#ff4f1f" />
                  </linearGradient>
                </defs>
                <path d={MARK} fill="url(#wf-lg)" />
              </svg>
              OriginKit
            </div>
            {systems.map((name, i) => {
              const [inC, outC] = PAIRS[i % PAIRS.length];
              return (
                <button
                  key={name}
                  type="button"
                  className={`wf-p${hover === i ? " on" : ""}`}
                  style={{ ...at(POS[i]), "--in": inC, "--out": outC } as CSSProperties}
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                >
                  <span className="wf-halo" style={{ animationDelay: `${-i * 0.7}s` }} />
                  {name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="wf-foot">
          <p>Eleven systems, one engine. We maintain it and improve it every week, so every site you make gets better too.</p>
          <span>Free app · Pay only for hosting</span>
        </div>
      </div>
    </section>
  );
}
