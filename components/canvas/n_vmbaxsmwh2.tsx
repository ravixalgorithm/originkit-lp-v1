"use client";

import { useEffect, useRef, useState } from "react";
import RibbonGlow from "@/components/originkit/ui/ribbon-glow";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";

// Hero, perspective B: the side angle. The words hold the left; the app window turns away
// to the right and runs off the edge of the screen, like a product shot from three quarters,
// and leans a little toward the cursor. Two small panes float out in front of it (the
// prompt sent, the page published) to give the scene depth. Slow amber ribbons behind.

const css = `
.hb{position:relative;overflow:clip;background:var(--bg)}
.hb>.nav{position:relative;z-index:5}
.hb>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.hb>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.hb>.nav .btn svg{width:14px;height:14px}
.hb-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.hb-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .hb-menu{display:grid}
  .hb>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);box-shadow:0 30px 60px -20px rgba(0,0,0,.8);border-bottom:1px solid var(--line);font-size:17px}
  .hb>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .hb>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .hb>.nav:not(.open) ul{display:none}
}
.hb-bg{position:absolute;inset:0;pointer-events:none;opacity:.9}
.hb-bg::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.4) 40%,transparent 70%),linear-gradient(180deg,transparent 70%,var(--bg))}
.hb-in{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);gap:24px;align-items:center;min-height:min(860px,100vh);padding-top:120px;padding-bottom:80px}
.hb-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;
  background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font:500 13px/1 var(--sans);color:#fff}
.hb-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.hb h2{font:500 clamp(38px,4.6vw,64px)/1.03 var(--sans);letter-spacing:-.045em;color:var(--ink)}
.hb-lede{max-width:36ch;margin-top:22px;font-size:17px;line-height:1.6;color:#fff}
.hb-copy .btn{margin-top:30px}
.hb-copy .btn-note{color:#fff}

/* the scene: a three-quarter view, the window wider than its column so it runs off the right edge */
.hb-scene{position:relative;perspective:1600px;perspective-origin:0% 50%;margin-right:calc(-1 * var(--gut) - 220px)}
.hb-rig{position:relative;transform-style:preserve-3d;transform:rotateY(calc(-28deg + var(--mx,0) * 6deg)) rotateX(calc(7deg - var(--my,0) * 5deg)) rotateZ(1.5deg);transform-origin:0% 50%;transition:transform .6s cubic-bezier(.22,.61,.36,1)}
.hb-frame{position:relative;width:1040px;padding:10px;border:1px solid rgba(255,255,255,.16);border-radius:18px;
  background:rgba(255,255,255,.05);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
  box-shadow:-1px 0 0 rgba(255,210,170,.35) inset,-40px 60px 120px -30px rgba(0,0,0,.9),0 0 90px -10px rgba(253,90,30,.35)}
.hb-frame .aw-fit{border-radius:12px}
.hb-edge{position:absolute;left:0;top:6%;bottom:6%;width:2px;border-radius:2px;background:linear-gradient(180deg,transparent,#ffcf8a,#fd5a1e,transparent);filter:blur(.5px);box-shadow:0 0 18px #fd5a1e;transform:translateZ(1px)}
.hb-reflect{position:absolute;left:0;right:0;top:100%;height:46%;margin-top:14px;border-radius:18px;pointer-events:none;
  background:linear-gradient(180deg,rgba(253,90,30,.18),transparent 70%);filter:blur(10px);opacity:.7;transform:scaleY(-1)}
/* the floating panes, out in front of the window */
.hb-pane{position:absolute;display:flex;align-items:center;gap:10px;padding:12px 14px;border:1px solid rgba(255,255,255,.18);border-radius:14px;white-space:nowrap;
  background:rgba(18,16,15,.72);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 30px 60px -20px #000;font-size:13.5px;color:#f2f1ee;animation:hbBob 7s ease-in-out infinite}
.hb-pane small{display:block;font:400 10.5px/1.3 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:#a8a6a1}
.hb-pane i{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:9px;background:linear-gradient(160deg,#ffcf8a,#fd5a1e);color:#1a0c05;font-style:normal}
.hb-pane i svg{width:15px;height:15px}
.hb-p1{left:-60px;top:16%;transform:translateZ(140px)}
.hb-p2{left:260px;bottom:12%;transform:translateZ(90px);animation-delay:-3.5s}
@keyframes hbBob{50%{translate:0 -10px}}
@media (max-width:900px){
  .hb-in{grid-template-columns:1fr;gap:56px;min-height:0;padding-top:120px}
  .hb-scene{margin-right:calc(-1 * var(--gut) - 360px)}
  .hb-frame{width:760px}
  .hb-p1{left:-10px}.hb-p2{left:160px}
}
@media (prefers-reduced-motion:reduce){.hb-pane{animation:none}.hb-rig{transition:none}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroPerspectiveB() {
  const [open, setOpen] = useState(false);
  const [live, setLive] = useState(false);
  const close = () => setOpen(false);
  const ref = useRef<HTMLElement>(null);
  const rig = useRef<HTMLDivElement>(null);

  // The window leans a little toward the cursor; the ribbons run only while the hero shows.
  useEffect(() => {
    const el = ref.current, r = rig.current;
    if (!el || !r) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = (e: PointerEvent) => {
      if (still) return;
      const b = el.getBoundingClientRect();
      r.style.setProperty("--mx", (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3));
      r.style.setProperty("--my", (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3));
    };
    const leave = () => { r.style.setProperty("--mx", "0"); r.style.setProperty("--my", "0"); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { io.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);

  return (
    <section ref={ref} id="inbox" className="hb">
      <style>{css}</style>
      <div className="hb-bg" aria-hidden="true">
        {live && (
          <RibbonGlow
            background="#000000"
            color1="#FF9A4D"
            color2="#B8401A"
            speed={26}
            size={140}
            angle={-35}
            hover={0}
            style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }}
          />
        )}
      </div>

      <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#inbox-hero" aria-label="OriginKit home" onClick={close}>
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <button className="hb-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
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

      <div className="wrap wide hb-in">
        <div className="hb-copy">
          <span className="hb-tag">The future of web design</span>
          <h2>If you can imagine it,<br />you can build it.</h2>
          <p className="hb-lede">A new way to design, build and publish high-quality marketing websites with AI.</p>
          <a className="btn" href="#inbox-hero">{apple}Download for macOS</a>
          <p className="btn-note">For Mac with Apple silicon</p>
        </div>

        <div className="hb-scene">
          <div ref={rig} className="hb-rig">
            <div className="hb-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
              <AppWindow shown={680} />
            </div>
            <span className="hb-edge" aria-hidden="true" />
            <div className="hb-reflect" aria-hidden="true" />
            <div className="hb-pane hb-p1" aria-hidden="true">
              <i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></i>
              <span><small>Prompt sent</small>A support tool for small teams</span>
            </div>
            <div className="hb-pane hb-p2" aria-hidden="true">
              <i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg></i>
              <span><small>Published</small>tidewell.originkit.app</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
