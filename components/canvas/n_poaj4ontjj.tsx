"use client";

import { useState } from "react";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";

// Hero · Centred sunrise: everything on one centre line. The tag, a large two-line
// headline, the line and the button, then the app window rising like a horizon with
// a warm sun coming up behind its top edge. The light is drawn in CSS and holds still.

const css = `
.cs{position:relative;overflow:clip;background:var(--bg)}
.cs::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(90px,12%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0),var(--bg))}
.cs>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.cs>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.cs>.nav .btn svg{width:14px;height:14px}
.cs-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.cs-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .cs-menu{display:grid}
  .cs>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);border-bottom:1px solid var(--line);font-size:17px}
  .cs>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .cs>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .cs>.nav:not(.open) ul{display:none}
}
.cs-in{position:relative;padding-top:176px;text-align:center;display:flex;flex-direction:column;align-items:center}
.cs-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:28px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;background:rgba(255,255,255,.08);font:500 13px/1 var(--sans);color:#fff}
.cs-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.cs h2{font:500 clamp(40px,6.6vw,88px)/1 var(--sans);letter-spacing:-.05em;color:var(--ink)}
.cs h2 em{font-style:normal;color:var(--muted)}
.cs-lede{max-width:44ch;margin-top:24px;font-size:18px;line-height:1.55;color:var(--ink-2)}
.cs-in .btn{margin-top:32px;height:46px;padding:0 20px}
.cs-in .btn-note{margin-top:12px}
/* the sun: a warm disc rising behind the window's top edge, with a thin horizon line */
.cs-stage{position:relative;width:100%;margin-top:120px}
.cs-sun{position:absolute;left:50%;bottom:calc(100% - 60px);width:min(1000px,150%);height:260px;transform:translateX(-50%);pointer-events:none;
  background:radial-gradient(46% 100% at 50% 100%,#fff1d6 0%,#ffcf8a 10%,#fd5a1e 32%,rgba(253,90,30,.28) 58%,rgba(253,90,30,0) 78%);filter:blur(6px)}
.cs-frame{z-index:1}
.cs-hz{position:absolute;left:-50vw;right:-50vw;top:0;height:1px;background:linear-gradient(90deg,transparent,rgba(255,207,138,.55) 35%,rgba(255,207,138,.55) 65%,transparent)}
.cs-frame{position:relative;padding:10px 10px 0;border:1px solid rgba(255,255,255,.14);border-bottom:0;border-radius:18px 18px 0 0;background:rgba(10,10,10,.55);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);text-align:left}
@media (max-width:900px){.cs-in{padding-top:128px}.cs-stage{margin-top:72px}.cs-sun{height:180px}}
@media (max-width:620px){.cs-frame{padding:6px 6px 0}.cs-lede{font-size:16px}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroCentredSunrise() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <section id="inbox" className="cs">
      <style>{css}</style>
      <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#inbox-hero" aria-label="OriginKit home" onClick={close}>
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <button className="cs-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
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

      <div className="wrap wide cs-in">
        <span className="cs-tag">The future of web design</span>
        <h2>If you can imagine it,<br /><em>you can build it.</em></h2>
        <p className="cs-lede">Describe your company in a sentence. Watch the page appear beside the chat, then publish it in one click.</p>
        <a className="btn" href="#join">{apple}Download for macOS</a>
        <p className="btn-note">Free · For Mac with Apple silicon</p>

        <div className="cs-stage">
          <div className="cs-sun" aria-hidden="true" />
          <div className="cs-hz" aria-hidden="true" />
          <div className="cs-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
            <AppWindow />
          </div>
        </div>
      </div>
    </section>
  );
}
