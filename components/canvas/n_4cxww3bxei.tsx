"use client";

import { useEffect, useRef, useState } from "react";
import LightBloom from "@/components/originkit/ui/light-bloom";
// Our System, option G: in the hero's own language. Warm light shafts fall from the top of the section,
// as in the hero; the map sits in the hero's frosted frame, inside a graphite app window with a dotted
// canvas. The eleven systems are the app's toolbar pills, each with a green "connected" dot; hairline
// links run to OriginKit, a white chip like the Download button, standing in a shaft of light. Small
// orange pulses travel each link into the chip. Pointing at a system lights its link orange.

const css = `
.wg{background:var(--bg);color:var(--ink);overflow:clip;isolation:isolate}
.wg-bg{position:absolute;left:0;right:0;top:0;height:78%;z-index:-1;pointer-events:none;opacity:.55;
  -webkit-mask-image:linear-gradient(180deg,#000 0%,#000 30%,transparent 92%);mask-image:linear-gradient(180deg,#000 0%,#000 30%,transparent 92%)}
.wg .s4-top{display:grid;grid-template-columns:1.6fr 1fr;gap:64px;align-items:end;margin-bottom:56px}
.wg .s4-top .ks-lede{justify-self:end;text-align:right;color:#fff}
.wg .ks-tag{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.18);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}

/* the hero's frosted frame round a graphite app window */
.wg-frame{padding:10px;border:1px solid rgba(255,255,255,.12);border-radius:18px;background:rgba(255,255,255,.04);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
.wg-win{background:#121212;border:1px solid #2a2a2d;border-radius:12px;overflow:hidden;box-shadow:0 40px 100px -40px rgba(253,90,30,.22),0 30px 60px -30px rgba(0,0,0,.8)}
.wg-bar{display:flex;align-items:center;gap:12px;height:44px;padding:0 10px 0 14px;border-bottom:1px solid #222;font-size:13px;color:#d6d3cd}
.wg-dots{display:flex;gap:7px}.wg-dots i{width:11px;height:11px;border-radius:50%;background:#3d3d40}
.wg-bar b{font-weight:500;color:#f2f1ee;margin-left:6px}
.wg-bar-r{margin-left:auto;display:flex;gap:6px}
.wg-chip{height:28px;padding:0 12px;border-radius:999px;background:#1e1e1f;border:1px solid #2e2e30;display:flex;align-items:center;gap:7px;font-size:12px;color:#d6d3cd;white-space:nowrap}
.wg-chip i{width:6px;height:6px;border-radius:50%;background:#58c26c;box-shadow:0 0 0 3px rgba(88,194,108,.15)}
.wg-chip.w{background:#fff;border-color:#fff;color:#111;font-weight:500}

/* the canvas: the app's dot grid, one shaft of warm light down the middle */
.wg-stage{position:relative;aspect-ratio:1200/620;background:
  radial-gradient(18% 70% at 50% 0%,rgba(253,90,30,.22),rgba(253,90,30,.06) 55%,transparent 80%),
  radial-gradient(circle,rgba(255,255,255,.075) 1px,transparent 1.3px) 0 0/22px 22px,
  #0e0e0f}
.wg-stage::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(75% 85% at 50% 50%,transparent 55%,rgba(14,14,15,.9) 100%)}
.wg-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
.wg-svg path{fill:none;stroke-linecap:round}
.wg-ln{stroke:rgba(255,255,255,.16);stroke-width:1;transition:stroke .3s,stroke-width .3s,opacity .3s}
.wg-ln.on{stroke:#fd5a1e;stroke-width:1.6}
.wg-dim .wg-ln:not(.on),.wg-dim .wg-pulse:not(.on){opacity:.25}
.wg-pulse{stroke:url(#wg-pg);stroke-width:2;stroke-dasharray:70 930;stroke-dashoffset:1000;animation:wgRun 3.6s cubic-bezier(.5,0,.6,1) infinite;filter:drop-shadow(0 0 4px rgba(253,110,40,.9))}
.wg-pulse.on{animation-duration:1.4s}
@keyframes wgRun{0%{stroke-dashoffset:1000;opacity:0}8%{opacity:1}92%{opacity:1}100%{stroke-dashoffset:70;opacity:0}}
.wg-end{fill:#fd5a1e}

/* the systems: the app's toolbar pills */
.wg-p{position:absolute;z-index:2;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:9px;height:2.45em;padding:0 1em 0 .85em;border-radius:999px;background:#1b1b1c;border:1px solid #2e2e30;
  font:450 clamp(12px,1.25vw,16px)/1 var(--sans);letter-spacing:-.01em;color:#e7e5e1;white-space:nowrap;cursor:pointer;
  box-shadow:0 10px 24px -12px rgba(0,0,0,.9);transition:border-color .25s,color .25s,background .25s,transform .35s cubic-bezier(.2,.7,.3,1)}
.wg-p i{width:6px;height:6px;border-radius:50%;background:#58c26c;flex:none;transition:background .25s,box-shadow .25s}
.wg-p:hover,.wg-p:focus-visible,.wg-p.on{border-color:rgba(253,90,30,.7);color:#fff;background:#221813;outline:none;transform:translate(-50%,-50%) scale(1.04)}
.wg-p.on i{background:#ffad2f;box-shadow:0 0 0 3px rgba(255,173,47,.2),0 0 8px #ffad2f}

/* OriginKit: the white Download-button chip, glowing in the light */
.wg-core{z-index:3;height:2.7em;padding:0 1.25em 0 1em;gap:10px;background:#fff;border-color:#fff;color:#111;font-size:clamp(14px,1.6vw,20px);font-weight:550;cursor:default;
  box-shadow:0 0 0 6px rgba(255,255,255,.06),0 0 40px 6px rgba(253,90,30,.45),0 0 120px 30px rgba(253,90,30,.18);animation:wgGlow 3.6s ease-in-out infinite}
.wg-core:hover{transform:translate(-50%,-50%);background:#fff;color:#111;border-color:#fff}
.wg-core svg{width:1.2em;height:1.2em}
@keyframes wgGlow{0%,100%{box-shadow:0 0 0 6px rgba(255,255,255,.06),0 0 40px 6px rgba(253,90,30,.4),0 0 120px 30px rgba(253,90,30,.15)}50%{box-shadow:0 0 0 9px rgba(255,255,255,.08),0 0 54px 10px rgba(253,90,30,.55),0 0 140px 40px rgba(253,90,30,.22)}}

.wg-foot{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:28px}
.wg-foot p{max-width:64ch;font-size:15px;line-height:1.55;color:var(--ink-2)}
.wg-foot span{font:400 12px/1.5 var(--mono);color:var(--muted);white-space:nowrap}

.wg:not(.vis) *{animation-play-state:paused!important}

@media (max-width:1024px){
  .wg .s4-top{grid-template-columns:1fr;gap:20px}
  .wg .s4-top .ks-lede{justify-self:start;text-align:left}
}
@media (max-width:760px){
  .wg-frame{padding:6px}
  .wg-bar-r .wg-chip:not(.w){display:none}
  .wg-stage{aspect-ratio:auto;padding:40px 12px 36px}
  .wg-svg{display:none}
  .wg-cloud{position:relative;z-index:2;display:flex;flex-wrap:wrap;justify-content:center;gap:10px 8px}
  .wg-p{position:relative;left:auto!important;top:auto!important;transform:none;font-size:14px}
  .wg-p:hover,.wg-p:focus-visible,.wg-p.on{transform:none}
  .wg-core{order:-1;margin:0 25% 18px;font-size:17px}
  .wg-core:hover{transform:none}
  .wg-foot{flex-direction:column;align-items:flex-start;gap:10px}
}
@media (prefers-reduced-motion:reduce){.wg-pulse{display:none}.wg-core{animation:none}}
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

// The canvas is 1200×620; where each pill sits (its centre), and the chip in the middle.
const W = 1200, H = 620;
const C: [number, number] = [600, 310];
const POS: [number, number][] = [
  [250, 120], // Design knowledge & skills
  [600, 84], // Design DNA engine
  [955, 132], // Component library
  [180, 268], // Creative tools
  [1030, 318], // Component builder
  [270, 412], // Animation engine
  [975, 432], // Design critique engine
  [250, 532], // Creative canvas
  [600, 540], // Multi-agent system
  [955, 532], // Optimization engine
  [860, 240], // Publishing infrastructure
];

// A gentle curve from each system into the chip: out horizontally, then in.
const LINKS = POS.map(([x, y]) => {
  const dx = C[0] - x;
  if (Math.abs(dx) < 40) return `M${x} ${y}L${C[0]} ${C[1]}`;
  return `M${x} ${y}C${x + dx * 0.55} ${y} ${C[0] - dx * 0.35} ${C[1]} ${C[0]} ${C[1]}`;
});

const MARK = "M187.309 30.6269C187.35 30.6205 187.392 30.6194 187.433 30.6237L187.465 30.6271C187.655 30.6473 187.809 30.7919 187.841 30.9809C187.865 31.1247 187.816 31.2674 187.711 31.3676C185.092 33.8441 178.626 42.395 177.32 44.2959C169.414 55.8033 163.136 68.0433 159.562 81.5202C158.405 85.887 157.767 90.7782 157.141 95.5519C156.596 99.7138 159.475 103.678 163.641 104.194C210.338 109.98 255.291 83.4909 278.033 43.3006C280.083 39.6791 281.573 35.8707 283.922 32.2891C284.063 32.0728 284.295 31.9328 284.552 31.9033C284.721 31.8839 284.894 31.9103 285.037 32.0026C287.313 33.4739 290.629 40.4931 291.965 43.053C294.738 48.6046 298.453 54.4026 300.89 60.0857C314.997 92.9855 321.809 127.081 311.72 162.166C301.318 198.338 280.104 231.153 250.711 254.847C243.523 260.642 236.959 265.933 228.945 270.557C224.528 273.877 218.436 276.852 213.459 279.37C193.07 289.688 169.745 296.869 146.774 297.36C135.906 297.593 124.642 297.455 113.95 295.554C111.781 295.078 109.627 294.453 107.468 293.954C90.958 290.136 73.235 281.884 60.3516 270.831C43.4966 256.406 31.3493 237.263 25.4766 215.869C13.9287 173.177 32.4597 127.322 59.9279 94.6836C85.3111 64.5513 119.834 43.5252 158.254 34.7974C163.63 33.5657 169.068 32.6192 174.544 31.9621C178.807 31.4827 183.086 31.2945 187.309 30.6269ZM99.8371 230.35C101.005 231.284 107.626 235.65 108.839 236.15C118.802 241.501 132.525 243.615 143.336 240.396C156.064 236.667 166.744 227.949 172.948 216.225C177.49 207.77 176.403 196.131 174.418 187.149L173.997 186.68L173.351 186.66L119.576 218.439C112.55 222.667 106.751 225.04 100.008 230.217L99.8371 230.35ZM80.0254 233.866C81.8287 232.751 83.5954 230.832 84.9804 229.231L47.8168 196.119C42.925 209.005 49.139 231.392 63.1078 236.552C67.2972 238.14 71.9472 237.987 76.023 236.127C77.4472 235.463 78.7465 234.49 80.0254 233.866Z";

const at = ([x, y]: [number, number]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

export default function OurSystemWebG() {
  const [live, setLive] = useState(false);
  const [seen, setSeen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setLive(e.isIntersecting);
      if (e.isIntersecting) setSeen(true);
    }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={`ks wg${live ? " vis" : ""}`}>
      <style>{css}</style>

      {/* the hero's light shafts, started only once the section is first on screen */}
      <div className="wg-bg" aria-hidden="true">
        {seen && (
          <LightBloom
            variant="shafts"
            direction="top"
            background="#000000"
            baseColor="#fd5a1e"
            accentColor="#ffcf8a"
            speed={live ? 90 : 0}
            shafts={{ drift: 100 }}
            style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }}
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

        <div className="wg-frame">
          <div className="wg-win">
            <div className="wg-bar" aria-hidden="true">
              <span className="wg-dots"><i /><i /><i /></span>
              <b>OriginKit engine</b>
              <span className="wg-bar-r">
                <span className="wg-chip"><i />11 systems connected</span>
                <span className="wg-chip w">Updated weekly</span>
              </span>
            </div>

            <div className={`wg-stage${hover !== null ? " wg-dim" : ""}`} onMouseLeave={() => setHover(null)}>
              <svg className="wg-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="wg-pg" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#ffcf8a" />
                    <stop offset="1" stopColor="#fd5a1e" />
                  </linearGradient>
                </defs>
                {LINKS.map((d, i) => <path key={`l${i}`} className={`wg-ln${hover === i ? " on" : ""}`} d={d} />)}
                {LINKS.map((d, i) => (
                  <path key={`p${i}`} className={`wg-pulse${hover === i ? " on" : ""}`} d={d} pathLength={1000}
                    style={{ animationDelay: `${-((i * 0.83) % 3.6)}s` }} />
                ))}
              </svg>

              <div className="wg-cloud">
                <div className="wg-p wg-core" style={at(C)} role="img" aria-label="OriginKit engine">
                  <svg viewBox="0 0 340 329" aria-hidden="true">
                    <defs>
                      <linearGradient id="wg-lg" x1="169" y1="30" x2="169" y2="297" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#ffb25c" />
                        <stop offset="1" stopColor="#ff4f1f" />
                      </linearGradient>
                    </defs>
                    <path d={MARK} fill="url(#wg-lg)" />
                  </svg>
                  OriginKit
                </div>
                {systems.map((name, i) => (
                  <button
                    key={name}
                    type="button"
                    className={`wg-p${hover === i ? " on" : ""}`}
                    style={at(POS[i])}
                    onMouseEnter={() => setHover(i)}
                    onFocus={() => setHover(i)}
                    onBlur={() => setHover(null)}
                  >
                    <i />
                    {name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="wg-foot">
          <p>Eleven systems, one engine. We maintain it and improve it every week, so every site you make gets better too.</p>
          <span>Free app · Pay only for hosting</span>
        </div>
      </div>
    </section>
  );
}
