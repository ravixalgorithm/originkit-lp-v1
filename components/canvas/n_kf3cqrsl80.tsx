"use client";

import { useState } from "react";
import LightBloom from "@/components/originkit/ui/light-bloom";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";

// Hero · Window off the edge: a narrow column of copy on the left, and the OriginKit app
// window on the right, turned slightly in perspective and running off the screen's
// right edge, so it reads as a real desk you're looking across. Warm light from the left.

const css = `
.oe{position:relative;overflow:clip;background:var(--bg)}
.oe>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.oe>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.oe>.nav .btn svg{width:14px;height:14px}
.oe-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.oe-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .oe-menu{display:grid}
  .oe>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);border-bottom:1px solid var(--line);font-size:17px}
  .oe>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .oe>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .oe>.nav:not(.open) ul{display:none}
}
.oe-bg{position:absolute;inset:0;pointer-events:none;opacity:.42;
  -webkit-mask-image:linear-gradient(90deg,#000 0%,rgba(0,0,0,.6) 30%,transparent 70%);mask-image:linear-gradient(90deg,#000 0%,rgba(0,0,0,.6) 30%,transparent 70%)}
.oe-in{position:relative;display:grid;grid-template-columns:400px 1fr;gap:56px;align-items:center;min-height:min(860px,100vh);padding-top:120px;padding-bottom:96px}
.oe-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;background:rgba(255,255,255,.08);font:500 13px/1 var(--sans);color:#fff}
.oe-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.oe h2{font:500 clamp(38px,4.6vw,60px)/1.02 var(--sans);letter-spacing:-.045em;color:var(--ink)}
.oe h2 em{font-style:normal;color:var(--muted)}
.oe-lede{margin-top:22px;font-size:17px;line-height:1.6;color:var(--ink-2)}
.oe-list{list-style:none;margin-top:28px;border-top:1px solid var(--line)}
.oe-list li{display:flex;gap:14px;padding:12px 0;border-bottom:1px solid var(--line);font-size:15px;color:var(--ink)}
.oe-list li span{width:24px;font:400 11px/1.9 var(--mono);color:var(--muted)}
.oe-cta{margin-top:32px}
.oe-cta .btn{height:46px;padding:0 20px}
/* the window: wider than the room left for it, so it runs off the right edge */
.oe-stage{position:relative;perspective:1800px;min-width:0}
.oe-tilt{width:960px;transform:rotateY(-14deg) rotateX(4deg);transform-origin:0 50%;padding:10px;border:1px solid rgba(255,255,255,.14);border-radius:20px;
  background:rgba(255,255,255,.04);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:-40px 60px 120px -40px rgba(253,90,30,.25),0 40px 80px -30px #000}
.oe-tilt .aw-fit{border-radius:var(--r-card)}
@media (max-width:1100px){.oe-in{grid-template-columns:340px 1fr;gap:40px}.oe-tilt{width:820px}}
@media (max-width:900px){
  .oe-in{grid-template-columns:1fr;min-height:0;padding-top:128px;padding-bottom:0;gap:56px}
  .oe-bg{-webkit-mask-image:linear-gradient(180deg,#000 0%,transparent 70%);mask-image:linear-gradient(180deg,#000 0%,transparent 70%)}
  .oe-tilt{width:130%;transform:rotateY(-10deg) rotateX(3deg);padding:6px}
}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroOffTheEdge() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <section id="inbox" className="oe">
      <style>{css}</style>
      <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#inbox-hero" aria-label="OriginKit home" onClick={close}>
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <button className="oe-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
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

      <div className="oe-bg" aria-hidden="true">
        <LightBloom
          variant="shafts"
          direction="left"
          background="#000000"
          baseColor="#fd5a1e"
          accentColor="#ffcf8a"
          speed={90}
          shafts={{ drift: 80 }}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }}
        />
      </div>

      <div className="wrap wide oe-in">
        <div>
          <span className="oe-tag">The future of web design</span>
          <h2>If you can imagine it, <em>you can build it.</em></h2>
          <p className="oe-lede">One live session, from a sentence to a page on the web.</p>
          <ol className="oe-list">
            <li><span>01</span>Describe your company in a sentence</li>
            <li><span>02</span>Watch Claude build it beside the chat</li>
            <li><span>03</span>Click anything to change it, then publish</li>
          </ol>
          <div className="oe-cta">
            <a className="btn" href="#join">{apple}Download for macOS</a>
            <p className="btn-note">Free · For Mac with Apple silicon</p>
          </div>
        </div>

        <div className="oe-stage">
          <div className="oe-tilt" role="img" aria-label="The OriginKit app building a page beside the chat">
            <AppWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
