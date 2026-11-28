"use client";

import { useEffect, useRef, useState } from "react";
import Imagegallery from "@/components/originkit/ui/imagegallery";
import FocusReveal from "@/components/originkit/ui/focus-reveal";
import ShinyPill from "@/components/originkit/ui/shiny-pill";

// The headline alone (minimal): it pulls into focus letter by letter, then a slow warm sheen
// keeps passing over it. Both share one type, so the hand-off from one to the other is invisible.
const HEADLINE = "Built with OriginKit.";
const INHERIT = { fontFamily: "inherit", fontSize: "inherit", fontWeight: "inherit", lineHeight: "inherit", letterSpacing: "inherit" };
const HEAD_INK = "#ebe8e3";

// Built with OriginKit: the headline and a prompt that types itself sit in the middle of a
// dotted field, and the sites made in OriginKit stream through it with the Image Gallery,
// one after another, each shown and then hidden. zoom sets how:
// "in"  — a work appears small, grows as it drifts outward, and fades away larger.
// "out" — a work arrives large from the edge, shrinks toward the middle, and fades away small.

const css = `
.bw{padding:112px 0;overflow:hidden}
.bw-stage{position:relative;width:100%;max-width:1440px;margin:0 auto;aspect-ratio:16/10;container-type:inline-size}
/* the gallery fills the field; its tiles take the site's card look */
.bw-gal{position:absolute;inset:0;z-index:1;
  -webkit-mask-image:radial-gradient(72% 72% at 50% 50%,#000 58%,transparent 100%);mask-image:radial-gradient(72% 72% at 50% 50%,#000 58%,transparent 100%)}
/* every work as a browser window: landscape 16:10 from the gallery's width, whatever shape it drew */
.bw-gal [data-tile]{height:auto!important;aspect-ratio:16/10;border-radius:var(--r-card)!important;
  box-shadow:0 40px 80px -32px rgba(0,0,0,.75),0 12px 24px -12px rgba(0,0,0,.5),0 0 0 1px rgba(255,255,255,.07)!important}
.bw-gal [data-tile] img{object-fit:cover!important;object-position:top}
/* a warm light behind the headline keeps it clear of the passing work */
.bw-stage::after{content:"";position:absolute;z-index:2;inset:0;pointer-events:none;background:radial-gradient(26% 30% at 50% 50%,rgba(0,0,0,.85),rgba(0,0,0,.4) 60%,transparent 100%),radial-gradient(30% 30% at 50% 50%,rgba(255,173,47,.06),transparent 70%)}

.bw-mid{position:absolute;z-index:20;left:50%;top:50%;width:42cqw;transform:translate(-50%,-50%);text-align:center;display:flex;flex-direction:column;align-items:center}
.bw-mid .ks-tag{margin-bottom:1.6cqw}
.bw-mid .ks-h{font-size:clamp(30px,3.8cqw,58px)}
.bw-mid.solo{width:64cqw}
.bw-mid.solo .ks-h{font-size:clamp(40px,5.4cqw,80px);line-height:1.05;letter-spacing:-.035em;margin:0}
.bw-mid.solo .pre{opacity:0}
.bw-ask{margin-top:2.2cqw;width:min(100%,30cqw);display:flex;align-items:center;gap:1cqw;padding:.7cqw .7cqw .7cqw 1.3cqw;background:#f7f7f5;border-radius:var(--r-btn);
  box-shadow:0 1.6cqw 3.4cqw -1.2cqw rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.1);text-align:left}
.bw-ask p{flex:1;min-width:0;font:400 clamp(14px,1.3cqw,19px)/1.3 var(--sans);letter-spacing:-.01em;color:#141414;white-space:nowrap;overflow:hidden}
.bw-ask .caret{display:inline-block;width:1px;height:1.1em;background:#141414;vertical-align:-.18em;margin-left:1px;animation:blink 1s steps(1) infinite}
.bw-ask b{flex:none;width:clamp(28px,2.4cqw,36px);height:clamp(28px,2.4cqw,36px);border-radius:calc(var(--r-btn) - 2px);background:var(--accent);color:#fff;display:grid;place-items:center}
.bw-ask b svg{width:45%;height:45%}

@media (max-width:900px){
  .bw{padding:80px 0}
  .bw-stage{aspect-ratio:auto;height:172vw;max-height:760px}
  .bw-stage::after{background:radial-gradient(60% 22% at 50% 50%,rgba(0,0,0,.85),rgba(0,0,0,.4) 60%,transparent 100%)}
  .bw-mid,.bw-mid.solo{width:calc(100% - var(--gut) * 2)}
  .bw-mid.solo .ks-h{font-size:clamp(28px,8.4vw,44px)}
  .bw-mid .ks-tag{margin-bottom:18px}
  .bw-ask{margin-top:22px;width:100%;padding:8px 8px 8px 14px;gap:10px}
}
`;

// The sites built in OriginKit, as their screenshots.
const WORKS = [
  "/uploads/image-171d587f.png", // Relay
  "/uploads/image-8e7c107e.png", // Only
  "/uploads/image-a3cbf769.png", // Vane
  "/uploads/image-37cc613e.png", // Sundial
  "/uploads/image-467ddf62.png", // Errand
  "/uploads/image-e36b5786.png", // Strider
  "/uploads/image-a919b394.png", // Oriel Motion
].map((src) => ({ src }));

// The two motions, in the gallery's own terms. How the gallery reads them:
// appear.duration = the arrival, appear.delay = how long a work rests, disappear.duration = the exit,
// fadeOut = the share of the exit it takes to vanish. The gallery keeps (arrival + rest + exit) / crowd
// works alive at once, so a long, calm life and a small crowd give each work its own space.
// circOut lands softly (fast, then a long settle); a short fade lets a work dissolve early in its
// zoom instead of hanging over the others at three times its size.
const MOTION = {
  in: {
    appear: { style: "inToOut", ease: { type: "tween", duration: 1.6, delay: 3.4, ease: "circOut" } },
    disappear: { style: "inToOut", ease: { type: "tween", duration: 1.5, ease: "easeIn" }, fadeOut: 42 },
  },
  out: {
    appear: { style: "outToIn", ease: { type: "tween", duration: 1.8, delay: 3.2, ease: "circOut" } },
    disappear: { style: "outToIn", ease: { type: "tween", duration: 1.3, ease: "easeIn" }, fadeOut: 55 },
  },
} as const;

// Where works rest: a ring this far out (% of the stage's half-diagonal) keeps them clear of the headline.
// "in" works drift outward after they appear, so they start nearer; "out" works land exactly on the ring.
const RING = { in: 38, out: 56 } as const;

// What the prompt types, one after another.
const PROMPTS = [
  "A site for a robot that walks building sites",
  "A calm page for my motion studio",
  "An AI that waits on hold for you",
  "A support desk that answers itself",
];

export default function BuiltScatter({ zoom = "in", minimal = false }: { zoom?: "in" | "out"; minimal?: boolean }) {
  const [revealed, setRevealed] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState(true);
  const [low, setLow] = useState(false);
  const [still, setStill] = useState(false);
  const [typed, setTyped] = useState("");

  // The gallery and the typing run only while the section is on screen and motion is allowed.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    const stop = (window as any).originkitMotion?.watch(el, ({ active, quality }: { active: boolean; quality: string }) => {
      setActive(active);
      setLow(quality === "low");
    });
    return () => { io.disconnect(); stop?.(); };
  }, []);

  useEffect(() => {
    if (!inView || minimal) return;
    if (still) { setTyped(PROMPTS[0]); return; }
    let p = 0, c = 0, back = false, wait = 0;
    const id = setInterval(() => {
      const full = PROMPTS[p];
      if (wait > 0) { wait--; return; }
      if (!back) {
        c++;
        if (c >= full.length) { back = true; wait = 34; }
      } else {
        c -= 2;
        if (c <= 0) { c = 0; back = false; p = (p + 1) % PROMPTS.length; wait = 6; }
      }
      setTyped(full.slice(0, c));
    }, 55);
    return () => clearInterval(id);
  }, [inView, still, minimal]);

  const run = inView && active && !still;
  const m = MOTION[zoom];

  return (
    <section ref={ref} id="showcase" className="ks bw">
      <style>{css}</style>
      <div ref={stage} className="bw-stage">
        <div className="bw-gal" aria-hidden="true">
          {run && (
            <Imagegallery
              images={WORKS}
              background="transparent"
              type="straight"
              appear={m.appear}
              disappear={m.disappear}
              blankArea={RING[zoom]}
              imageScale={zoom === "in" ? 4 : 5}
              crowdDensity={low ? 3 : 4}
              crowdDelay={0}
            />
          )}
        </div>
        {minimal ? (
          <div className="bw-mid solo">
            {!inView ? (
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
          </div>
        ) : (
        <div className="bw-mid">
          <span className="ks-tag">Showcase</span>
          <h2 className="ks-h">Built with OriginKit.</h2>
          <div className="bw-ask" aria-hidden="true">
            <p>{typed}<span className="caret" /></p>
            <b><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" /></svg></b>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
