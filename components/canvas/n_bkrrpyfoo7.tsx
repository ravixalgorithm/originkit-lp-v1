"use client";

import { useEffect, useRef, useState } from "react";
import FocusReveal from "@/components/originkit/ui/focus-reveal";
import ShinyPill from "@/components/originkit/ui/shiny-pill";

// Built with OriginKit, as a wall: four rows of the sites made in OriginKit drift slowly,
// each row against the next, dimmed toward the middle so the headline sits in a pool of dark.
// The headline pulls into focus, then a warm sheen keeps passing over it.

const HEADLINE = "Built with OriginKit.";
const INHERIT = { fontFamily: "inherit", fontSize: "inherit", fontWeight: "inherit", lineHeight: "inherit", letterSpacing: "inherit" };
const HEAD_INK = "#f1eee9";

const WORKS = [
  "/uploads/image-171d587f.png", // Relay
  "/uploads/image-8e7c107e.png", // Only
  "/uploads/image-a3cbf769.png", // Vane
  "/uploads/image-37cc613e.png", // Sundial
  "/uploads/image-467ddf62.png", // Errand
  "/uploads/image-e36b5786.png", // Strider
  "/uploads/image-a919b394.png", // Oriel Motion
];

// Each row: where in the list it starts, its tiles' widths (as a multiple of the row height),
// its direction and how long one full loop takes. Mixed widths keep the wall from reading as a grid.
const ROWS = [
  { start: 0, widths: [1.0, 1.6, 0.8, 1.6, 1.2, 1.0, 1.6], dir: -1, secs: 95 },
  { start: 3, widths: [2.0, 0.8, 1.6, 1.0, 1.6, 2.0, 0.8], dir: 1, secs: 120 },
  { start: 5, widths: [1.6, 1.0, 2.0, 1.6, 0.8, 1.2, 1.6], dir: -1, secs: 105 },
  { start: 2, widths: [1.2, 2.0, 1.0, 1.6, 2.0, 0.8, 1.2], dir: 1, secs: 130 },
];

const css = `
.bw-wall{padding:0;background:#050505}
.bw-wall .ww-stage{position:relative;height:clamp(620px,62vw,860px);overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:14px;--rh:calc((100% - 42px) / 4)}
.ww-row{height:calc((clamp(620px,62vw,860px) - 42px - 48px) / 4);display:flex;width:max-content;
  animation:ww-left var(--secs) linear infinite;will-change:transform}
.ww-row[data-dir="1"]{animation-name:ww-right}
.ww-set{display:flex;gap:14px;padding-right:14px;height:100%}
.ww-tile{height:100%;flex:none;border-radius:var(--r-card);overflow:hidden;background:#161616;
  box-shadow:0 0 0 1px rgba(255,255,255,.06),0 20px 40px -24px rgba(0,0,0,.9)}
/* each tile takes its screenshot's own shape: the full design, never cropped */
.ww-tile{width:auto}
.ww-tile img{height:100%;width:auto;max-width:none;display:block;filter:saturate(.92)}
.bw-wall.paused .ww-row{animation-play-state:paused}
@keyframes ww-left{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes ww-right{from{transform:translateX(-50%)}to{transform:translateX(0)}}

/* the dark: an even dim over the wall, a deep pool behind the headline, and the edges falling away */
.ww-shade{position:absolute;inset:0;z-index:2;pointer-events:none;background:
  radial-gradient(44% 38% at 50% 50%,rgba(5,5,5,.92),rgba(5,5,5,.7) 50%,transparent 100%),
  linear-gradient(90deg,#050505 0%,transparent 12%,transparent 88%,#050505 100%),
  linear-gradient(180deg,#050505 0%,transparent 14%,transparent 86%,#050505 100%),
  rgba(5,5,5,.5)}
.ww-glow{position:absolute;inset:0;z-index:2;pointer-events:none;
  background:radial-gradient(26% 22% at 50% 50%,rgba(255,170,90,.07),transparent 70%)}

.ww-mid{position:absolute;z-index:3;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 var(--gut)}
.ww-mid .ks-h{font-size:clamp(44px,7cqw,108px);line-height:1;letter-spacing:-.045em;margin:0}
.bw-wall .ww-stage{container-type:inline-size}
.ww-mid .pre{opacity:0}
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
  .ww-mid .ks-h{font-size:clamp(30px,8.4vw,44px)}
}
@media (prefers-reduced-motion:reduce){.ww-row{animation:none}}
`;

function Row({ start, widths, dir, secs }: (typeof ROWS)[number]) {
  const tiles = widths.map((w, i) => ({ w, src: WORKS[(start + i) % WORKS.length] }));
  const set = (copy: number) => (
    <div className="ww-set" aria-hidden={copy > 0 || undefined}>
      {tiles.map((t, i) => (
        <div key={i} className="ww-tile">
          <img src={t.src} alt="" loading="eager" decoding="async" />
        </div>
      ))}
    </div>
  );
  // two identical sets, so sliding by half loops without a seam
  return (
    <div className="ww-row" data-dir={dir} style={{ ["--secs" as any]: `${secs}s` }}>
      {set(0)}
      {set(1)}
    </div>
  );
}

export default function BuiltWall() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(true);
  const [still, setStill] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    const stop = (window as any).originkitMotion?.watch(el, ({ active }: { active: boolean }) => setActive(active));
    return () => { io.disconnect(); stop?.(); };
  }, []);

  const [seen, setSeen] = useState(false);
  useEffect(() => { if (inView) setSeen(true); }, [inView]);

  return (
    <section ref={ref} id="showcase" className={`ks bw-wall${!inView || !active ? " paused" : ""}`}>
      <style>{css}</style>
      <div className="ww-stage">
        {ROWS.map((r, i) => <Row key={i} {...r} />)}
        <div className="ww-shade" />
        <div className="ww-glow" />
        <div className="ww-mid">
          {!seen ? (
            <h2 className="ks-h pre">{HEADLINE}</h2>
          ) : revealed || still ? (
            <h2 className="ks-h" aria-label={HEADLINE}>
              <ShinyPill text={HEADLINE} font={INHERIT} textColor={HEAD_INK} shineColor="#ffcf96" speed={5} />
            </h2>
          ) : (
            <FocusReveal
              as="h2"
              className="ks-h"
              text={HEADLINE}
              font={{}}
              color={HEAD_INK}
              blur={14}
              staggerFrom="start"
              transition={{ type: "tween", duration: 0.9, delay: 0.2, ease: "easeOut", staggerChildren: 0.045 }}
              onComplete={() => setRevealed(true)}
            />
          )}
          <p className={`ww-sub${revealed || still ? " on" : ""}`}>Real pages, each made in one live session.</p>
        </div>
      </div>
    </section>
  );
}
