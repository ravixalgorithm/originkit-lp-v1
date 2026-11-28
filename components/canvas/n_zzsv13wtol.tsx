"use client";

import { useEffect, useRef, useState } from "react";
import LightBloom from "@/components/originkit/ui/light-bloom";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";

// Hero, perspective A: the rising desk. The app window lies back on a glowing floor of
// light lines, tipped away from the visitor, and stands up to face them as they scroll.
// Warm light shafts fall from the top; the floor's lines run off to a vanishing point.

const css = `
.ha{position:relative;overflow:clip;background:var(--bg)}
.ha>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.ha>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.ha>.nav .btn svg{width:14px;height:14px}
.ha-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.ha-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .ha-menu{display:grid}
  .ha>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);box-shadow:0 30px 60px -20px rgba(0,0,0,.8);border-bottom:1px solid var(--line);font-size:17px}
  .ha>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .ha>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .ha>.nav:not(.open) ul{display:none}
}
.ha-bg{position:absolute;inset:0;pointer-events:none;opacity:.8;
  -webkit-mask-image:linear-gradient(180deg,#000 0%,#000 35%,transparent 70%);mask-image:linear-gradient(180deg,#000 0%,#000 35%,transparent 70%)}
.ha-in{position:relative;padding-top:168px;text-align:center;display:flex;flex-direction:column;align-items:center}
.ha-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;
  background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font:500 13px/1 var(--sans);color:#fff}
.ha-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.ha h2{font:500 clamp(40px,5.4vw,72px)/1.02 var(--sans);letter-spacing:-.045em;color:var(--ink)}
.ha-lede{max-width:46ch;margin-top:22px;font-size:17px;line-height:1.6;color:#fff;text-wrap:balance}
.ha-in .btn{margin-top:30px}
.ha-in .btn-note{color:#fff}

/* the stage: a floor of light lines receding to the horizon, the window standing on it */
.ha-stage{position:relative;width:100%;margin-top:8px;perspective:1400px;perspective-origin:50% 0%}
.ha-floor{position:absolute;left:-30%;right:-30%;top:38%;height:900px;transform:rotateX(78deg);transform-origin:50% 0;pointer-events:none;
  background:
    linear-gradient(90deg,rgba(253,90,30,.0) 0,rgba(253,90,30,.0) calc(50% - 1px),rgba(255,150,80,.55) 50%,rgba(253,90,30,0) calc(50% + 1px)),
    repeating-linear-gradient(90deg,rgba(255,140,70,.22) 0 1px,transparent 1px 80px),
    repeating-linear-gradient(0deg,rgba(255,140,70,.18) 0 1px,transparent 1px 80px);
  -webkit-mask-image:radial-gradient(60% 55% at 50% 0%,#000,transparent 75%);mask-image:radial-gradient(60% 55% at 50% 0%,#000,transparent 75%);
  animation:haFloor 6s linear infinite}
@keyframes haFloor{to{background-position:0 0,0 0,0 80px}}
.ha-glow{position:absolute;left:10%;right:10%;top:30%;height:60%;border-radius:50%;background:radial-gradient(closest-side,rgba(253,90,30,.45),rgba(253,90,30,.08) 60%,transparent);filter:blur(30px);pointer-events:none}
.ha-tilt{position:relative;transform-origin:50% 100%;transform:rotateX(calc(var(--t,1) * 38deg)) translateY(calc(var(--t,1) * 40px)) scale(calc(1 - var(--t,1) * .06));transition:transform .12s linear;will-change:transform}
.ha-frame{padding:10px 10px 0;border:1px solid rgba(255,255,255,.14);border-bottom:0;border-radius:18px 18px 0 0;
  background:rgba(255,255,255,.05);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
  box-shadow:0 -1px 0 rgba(255,210,170,.25) inset,0 60px 120px -40px rgba(253,90,30,.55)}
.ha-shine{position:absolute;inset:0;border-radius:18px 18px 0 0;pointer-events:none;background:linear-gradient(180deg,rgba(255,220,190,calc(var(--t,1) * .14)),transparent 40%)}
.ha::after{content:"";position:absolute;left:0;right:0;bottom:0;height:120px;z-index:3;pointer-events:none;background:linear-gradient(180deg,transparent,var(--bg))}
@media (max-width:900px){.ha-in{padding-top:120px}.ha-stage{margin-top:48px}}
@media (max-width:620px){.ha-frame{padding:6px 6px 0}}
@media (prefers-reduced-motion:reduce){.ha-tilt{--t:0!important}.ha-floor{animation:none}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroPerspectiveA() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const tilt = useRef<HTMLDivElement>(null);

  // Stand the window up as the visitor scrolls: lying back at the top of the page, upright
  // once it has risen into the middle of the screen.
  useEffect(() => {
    const el = tilt.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const t = Math.min(1, Math.max(0, (r.top - vh * 0.2) / (vh * 0.55)));
      el.style.setProperty("--t", t.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="inbox" className="ha">
      <style>{css}</style>
      <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#inbox-hero" aria-label="OriginKit home" onClick={close}>
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <button className="ha-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
          <ul>
            <li><a href="#wall-c-magnetic-letters" onClick={close}>Showcase</a></li>
            <li><a href="#our-system-orange-smooth-curves" onClick={close}>Our system</a></li>
            <li><a href="https://discord.gg/kgGCR5b6gC" target="_blank" rel="noopener" onClick={close}>Join Discord</a></li>
            <li><a className="btn" href="#join" onClick={close}>{apple}Download for Mac</a></li>
          </ul>
        </div>
      </nav>

      <div className="ha-bg" aria-hidden="true">
        <LightBloom
          variant="shafts"
          direction="top"
          background="#000000"
          baseColor="#fd5a1e"
          accentColor="#ffcf8a"
          speed={110}
          shafts={{ drift: 100 }}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }}
        />
      </div>

      <div className="wrap wide ha-in">
        <span className="ha-tag">The future of web design</span>
        <h2>If you can imagine it,<br />you can build it.</h2>
        <p className="ha-lede">A new way to design, build and publish high-quality marketing websites with AI.</p>
        <a className="btn" href="#inbox-hero">{apple}Download for macOS</a>
        <p className="btn-note">For Mac with Apple silicon</p>

        <div className="ha-stage">
          <div className="ha-floor" aria-hidden="true" />
          <div className="ha-glow" aria-hidden="true" />
          <div ref={tilt} className="ha-tilt">
            <div className="ha-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
              <AppWindow />
            </div>
            <div className="ha-shine" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
