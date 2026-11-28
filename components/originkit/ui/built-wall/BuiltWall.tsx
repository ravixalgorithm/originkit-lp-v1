"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// The wall from "Built with OriginKit · Wall", as it is there: four rows of the sites made in
// OriginKit, uncropped, drifting against each other under a dark pool. What sits in the middle
// is up to the design using it: children gets `seen` (true once the section has come into view)
// and `still` (reduced motion).

const WORKS = [
  "/uploads/image-171d587f.png", // Relay
  "/uploads/image-8e7c107e.png", // Only
  "/uploads/image-a3cbf769.png", // Vane
  "/uploads/image-37cc613e.png", // Sundial
  "/uploads/image-467ddf62.png", // Errand
  "/uploads/image-e36b5786.png", // Strider
  "/uploads/image-a919b394.png", // Oriel Motion
];

const ROWS = [
  { start: 0, dir: -1, secs: 95 },
  { start: 3, dir: 1, secs: 120 },
  { start: 5, dir: -1, secs: 105 },
  { start: 2, dir: 1, secs: 130 },
];

const css = `
.bw-wall{padding:0;background:#050505}
.bw-wall .ww-stage{position:relative;height:clamp(620px,62vw,860px);overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:14px;container-type:inline-size}
.ww-row{height:calc((clamp(620px,62vw,860px) - 42px - 48px) / 4);display:flex;width:max-content;
  animation:ww-left var(--secs) linear infinite;will-change:transform}
.ww-row[data-dir="1"]{animation-name:ww-right}
.ww-set{display:flex;gap:14px;padding-right:14px;height:100%}
.ww-tile{height:100%;width:auto;flex:none;border-radius:var(--r-card);overflow:hidden;background:#161616;
  box-shadow:0 0 0 1px rgba(255,255,255,.06),0 20px 40px -24px rgba(0,0,0,.9)}
.ww-tile img{height:100%;width:auto;max-width:none;display:block;filter:saturate(.92)}
.bw-wall.paused .ww-row,.bw-wall.paused .ww-mid *{animation-play-state:paused}
@keyframes ww-left{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes ww-right{from{transform:translateX(-50%)}to{transform:translateX(0)}}
.ww-shade{position:absolute;inset:0;z-index:2;pointer-events:none;background:
  radial-gradient(44% 38% at 50% 50%,rgba(5,5,5,.92),rgba(5,5,5,.7) 50%,transparent 100%),
  linear-gradient(90deg,#050505 0%,transparent 12%,transparent 88%,#050505 100%),
  linear-gradient(180deg,#050505 0%,transparent 14%,transparent 86%,#050505 100%),
  rgba(5,5,5,.5)}
.ww-glow{position:absolute;inset:0;z-index:2;pointer-events:none;
  background:radial-gradient(26% 22% at 50% 50%,rgba(255,170,90,.07),transparent 70%)}
.ww-mid{position:absolute;z-index:3;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 var(--gut)}
.ww-sub{margin-top:clamp(18px,1.8cqw,28px);font:400 clamp(16px,1.35cqw,19px)/1.4 var(--sans);letter-spacing:-.01em;color:rgba(241,238,233,.62);
  opacity:0;transform:translateY(6px);transition:opacity .9s ease,transform .9s ease}
.ww-sub.on{opacity:1;transform:none}
@media (max-width:900px){
  .bw-wall .ww-stage{height:640px;gap:10px}
  .ww-row{height:140px}
  .ww-set{gap:10px;padding-right:10px}
  .ww-shade{background:
    radial-gradient(70% 30% at 50% 50%,rgba(5,5,5,.9),rgba(5,5,5,.6) 55%,transparent 100%),
    linear-gradient(180deg,#050505 0%,transparent 12%,transparent 88%,#050505 100%),rgba(5,5,5,.42)}
}
@media (prefers-reduced-motion:reduce){.ww-row{animation:none}}
`;

function Row({ start, dir, secs }: (typeof ROWS)[number]) {
  const set = (copy: number) => (
    <div className="ww-set" aria-hidden={copy > 0 || undefined}>
      {WORKS.map((_, i) => (
        <div key={i} className="ww-tile">
          <img src={WORKS[(start + i) % WORKS.length]} alt="" loading="eager" decoding="async" />
        </div>
      ))}
    </div>
  );
  return (
    <div className="ww-row" data-dir={dir} style={{ ["--secs" as any]: `${secs}s` }}>
      {set(0)}
      {set(1)}
    </div>
  );
}

export default function BuiltWall({ children }: { children: (s: { seen: boolean; still: boolean }) => ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const [active, setActive] = useState(true);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting);
      if (e.isIntersecting) setSeen(true);
    }, { threshold: 0.15 });
    io.observe(el);
    const stop = (window as any).originkitMotion?.watch(el, ({ active }: { active: boolean }) => setActive(active));
    return () => { io.disconnect(); stop?.(); };
  }, []);

  return (
    <section ref={ref} id="showcase" className={`ks bw-wall${!inView || !active ? " paused" : ""}`}>
      <style>{css}</style>
      <div className="ww-stage">
        {ROWS.map((r, i) => <Row key={i} {...r} />)}
        <div className="ww-shade" />
        <div className="ww-glow" />
        <div className="ww-mid">{children({ seen, still })}</div>
      </div>
    </section>
  );
}
