"use client";

import { useEffect, useRef, useState } from "react";
import PulseGrid from "@/components/originkit/ui/pulse-grid";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";

// Hero, perspective C: the isometric stack. The app window lies flat in an isometric view,
// floating above two glowing layers (the design system and the published site) like a
// blueprint seen from above, slowly bobbing. Under it all, a grid of cells pulsing in
// amber and ember, faded out toward the edges.

const css = `
.hc{position:relative;overflow:clip;background:var(--bg)}
.hc>.nav{position:relative;z-index:5}
.hc>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.hc>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.hc>.nav .btn svg{width:14px;height:14px}
.hc-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.hc-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .hc-menu{display:grid}
  .hc>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);box-shadow:0 30px 60px -20px rgba(0,0,0,.8);border-bottom:1px solid var(--line);font-size:17px}
  .hc>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .hc>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .hc>.nav:not(.open) ul{display:none}
}
.hc-bg{position:absolute;inset:0;pointer-events:none;opacity:.55;
  -webkit-mask-image:radial-gradient(70% 60% at 50% 68%,#000 20%,transparent 75%);mask-image:radial-gradient(70% 60% at 50% 68%,#000 20%,transparent 75%)}
.hc-in{position:relative;z-index:2;padding-top:150px;display:flex;flex-direction:column;align-items:center;text-align:center}
.hc-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;
  background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font:500 13px/1 var(--sans);color:#fff}
.hc-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.hc h2{font:500 clamp(40px,5.2vw,70px)/1.02 var(--sans);letter-spacing:-.045em;color:var(--ink)}
.hc-lede{max-width:46ch;margin-top:22px;font-size:17px;line-height:1.6;color:#fff;text-wrap:balance}
.hc-in .btn{margin-top:30px}
.hc-in .btn-note{color:#fff}

/* the stack: the window and two layers below it, all turned to an isometric view */
.hc-stage{position:relative;width:100%;height:clamp(360px,52vw,660px);margin-top:20px;perspective:2400px}
.hc-iso{position:absolute;left:50%;top:50%;width:920px;transform-style:preserve-3d;
  transform:translate(-50%,-50%) rotateX(56deg) rotateZ(-38deg) scale(var(--s,1));animation:hcBob 9s ease-in-out infinite}
@keyframes hcBob{50%{translate:0 -14px}}
.hc-layer{position:absolute;inset:0;border-radius:20px;transform-style:preserve-3d}
.hc-l3{transform:translateZ(-150px);border:1px solid rgba(253,90,30,.35);background:repeating-linear-gradient(0deg,rgba(253,90,30,.12) 0 1px,transparent 1px 28px),repeating-linear-gradient(90deg,rgba(253,90,30,.12) 0 1px,transparent 1px 28px),rgba(30,10,4,.55);box-shadow:0 0 80px rgba(253,90,30,.35)}
.hc-l2{transform:translateZ(-75px);border:1px solid rgba(255,207,138,.35);background:linear-gradient(135deg,rgba(255,207,138,.16),rgba(253,90,30,.1));-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
.hc-l2::before,.hc-l3::before{position:absolute;left:22px;bottom:-34px;font:500 13px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#ffcf8a;white-space:nowrap}
.hc-l2::before{content:"02 · Design system"}
.hc-l3::before{content:"03 · Live on the web";color:#fd8a55}
/* light posts joining the layers at the corners */
.hc-post{position:absolute;width:1px;height:150px;background:linear-gradient(0deg,rgba(253,90,30,.0),rgba(255,180,120,.8));transform-origin:0 0;transform:rotateX(-90deg)}
.hc-post.a{left:0;top:0}.hc-post.b{right:0;top:0}.hc-post.c{left:0;bottom:0}.hc-post.d{right:0;bottom:0}
.hc-frame{position:relative;padding:10px;border:1px solid rgba(255,255,255,.2);border-radius:20px;background:rgba(255,255,255,.06);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
  box-shadow:0 0 0 1px rgba(255,207,138,.08),0 0 60px rgba(253,90,30,.25)}
.hc-frame .aw-fit{border-radius:12px}
.hc-frame::before{content:"01 · Your page";position:absolute;left:22px;bottom:-34px;font:500 13px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:#fff;white-space:nowrap}
/* a scan of light sweeping across the window now and then */
.hc-scan{position:absolute;inset:10px;border-radius:12px;pointer-events:none;overflow:hidden}
.hc-scan::after{content:"";position:absolute;top:0;bottom:0;width:30%;left:-40%;background:linear-gradient(90deg,transparent,rgba(255,220,190,.14),transparent);animation:hcScan 6s ease-in-out infinite}
@keyframes hcScan{0%,40%{left:-40%}80%,100%{left:120%}}
.hc::after{content:"";position:absolute;left:0;right:0;bottom:0;height:120px;z-index:3;pointer-events:none;background:linear-gradient(180deg,transparent,var(--bg))}
@media (max-width:900px){.hc-in{padding-top:120px}}
@media (prefers-reduced-motion:reduce){.hc-iso,.hc-scan::after{animation:none}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroPerspectiveC() {
  const [open, setOpen] = useState(false);
  const [live, setLive] = useState(false);
  const close = () => setOpen(false);
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const iso = useRef<HTMLDivElement>(null);

  // The grid pulses only while the hero shows; the stack scales to fit narrower screens.
  useEffect(() => {
    const el = ref.current, st = stage.current, is = iso.current;
    if (!el || !st || !is) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    const fit = () => is.style.setProperty("--s", Math.min(.8, st.clientWidth / 1500).toFixed(3));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(st);
    return () => { io.disconnect(); ro.disconnect(); };
  }, []);

  return (
    <section ref={ref} id="inbox" className="hc">
      <style>{css}</style>
      <div className="hc-bg" aria-hidden="true">
        {live && (
          <PulseGrid
            boardColor="#000000"
            lineColor="#1a1410"
            cellSize={34}
            thickness={2}
            palette={["#fd5a1e", "#ffcf8a"]}
            intensity={6}
            brightness={80}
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
          <button className="hc-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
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

      <div className="wrap wide hc-in">
        <span className="hc-tag">The future of web design</span>
        <h2>If you can imagine it,<br />you can build it.</h2>
        <p className="hc-lede">A new way to design, build and publish high-quality marketing websites with AI.</p>
        <a className="btn" href="#inbox-hero">{apple}Download for macOS</a>
        <p className="btn-note">For Mac with Apple silicon</p>

        <div ref={stage} className="hc-stage">
          <div ref={iso} className="hc-iso">
            <div className="hc-layer hc-l3" aria-hidden="true" />
            <div className="hc-layer hc-l2" aria-hidden="true" />
            <span className="hc-post a" aria-hidden="true" /><span className="hc-post b" aria-hidden="true" />
            <span className="hc-post c" aria-hidden="true" /><span className="hc-post d" aria-hidden="true" />
            <div className="hc-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
              <AppWindow shown={680} />
              <div className="hc-scan" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
