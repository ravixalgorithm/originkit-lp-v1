"use client";

import { useEffect, useState } from "react";
import DappleGradient from "@/components/originkit/ui/dapple-gradient";

// Hero · Going live: the hero is itself a page being published. It sits inside one large
// browser window; the address bar types a founder's domain, Publish is pressed, a thin
// line runs across the top and the status turns to Live. Warm dappled light on the page.

const css = `
.gv{position:relative;overflow:clip;background:var(--bg)}
.gv>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.gv>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.gv>.nav .btn svg{width:14px;height:14px}
.gv-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.gv-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .gv-menu{display:grid}
  .gv>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);border-bottom:1px solid var(--line);font-size:17px}
  .gv>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .gv>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .gv>.nav:not(.open) ul{display:none}
}
.gv-in{position:relative;padding-top:112px;padding-bottom:72px}
/* the browser */
.gv-win{position:relative;border:1px solid #2e2e30;border-radius:18px;overflow:hidden;background:#0e0e0f;box-shadow:0 60px 120px -50px rgba(253,90,30,.35),0 40px 80px -30px #000}
.gv-bar{position:relative;display:flex;align-items:center;gap:14px;height:52px;padding:0 12px 0 18px;border-bottom:1px solid #222224;background:#151516}
.gv-dots{display:flex;gap:7px}.gv-dots i{width:11px;height:11px;border-radius:50%;background:#3d3d40}
.gv-url{flex:1;max-width:520px;margin:0 auto;display:flex;align-items:center;gap:8px;height:32px;padding:0 14px;border-radius:9px;background:#1f1f21;font:400 13px/1 var(--mono);color:var(--muted);white-space:nowrap;overflow:hidden}
.gv-url svg{width:12px;height:12px;flex:none;color:var(--muted);transition:color .3s}
.gv.gv--live.gv-url{color:var(--ink)}
.gv.gv--live.gv-url svg{color:#58c26c}
.gv-url .caret{display:inline-block;width:1.5px;height:14px;margin-left:-6px;background:#ffcf8a;animation:blink 1s steps(1) infinite}
.gv-st{display:flex;align-items:center;gap:7px;min-width:96px;font:400 11.5px/1 var(--mono);color:var(--muted)}
.gv-st i{width:7px;height:7px;border-radius:50%;background:#5a5a5e;transition:background .3s}
.gv.gv--pub.gv-st i{background:#ffad2f;animation:gvPulse .8s ease-in-out infinite}
.gv.gv--live.gv-st{color:#9fd3aa}.gv.gv--live.gv-st i{background:#58c26c;animation:ping 2.8s infinite}
.gv-pub{display:flex;align-items:center;height:30px;padding:0 14px;border:0;border-radius:999px;background:#fff;font:500 12.5px/1 var(--sans);color:#111;transition:transform .15s,background .3s}
.gv.gv--press.gv-pub{transform:scale(.92)}
.gv.gv--live.gv-pub{background:#d6eedb}
.gv-prog{position:absolute;left:0;bottom:-1px;height:2px;width:0;background:linear-gradient(90deg,#fd5a1e,#ffcf8a);opacity:0}
.gv.gv--pub.gv-prog{width:100%;opacity:1;transition:width 1.6s cubic-bezier(.3,.6,.2,1)}
.gv.gv--live.gv-prog{width:100%;opacity:0;transition:opacity .6s .2s}
@keyframes gvPulse{50%{opacity:.35}}
/* the page inside: the hero, on dappled warm light */
.gv-pg{position:relative;isolation:isolate;display:flex;flex-direction:column;align-items:center;text-align:center;min-height:560px;padding:104px 32px 96px}
.gv-light{position:absolute;inset:0;z-index:-1;opacity:.9}
.gv-light::after{content:"";position:absolute;inset:0;background:radial-gradient(55% 60% at 50% 48%,rgba(0,0,0,.72),rgba(0,0,0,.2) 75%)}
.gv-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:28px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.2);border-radius:999px;background:rgba(0,0,0,.3);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font:500 13px/1 var(--sans);color:#fff}
.gv-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.gv h2{font:500 clamp(38px,6vw,80px)/1.02 var(--sans);letter-spacing:-.05em;color:#fff;text-shadow:0 2px 30px rgba(0,0,0,.4)}
.gv h2 em{font-style:normal;color:rgba(255,255,255,.62)}
.gv-lede{max-width:44ch;margin-top:24px;font-size:18px;line-height:1.55;color:rgba(255,255,255,.86)}
.gv-pg .btn{margin-top:32px;height:46px;padding:0 20px}
.gv-pg .btn-note{color:rgba(255,255,255,.7)}
@media (max-width:900px){.gv-in{padding-top:88px}.gv-pg{min-height:0;padding:72px 22px 64px}}
@media (max-width:620px){.gv-dots,.gv-pub{display:none}.gv-st{min-width:0}.gv-st span{display:none}.gv-bar{padding:0 10px;gap:8px}.gv-url{font-size:11.5px;padding:0 10px}.gv-lede{font-size:16px}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

// Sample addresses a founder might publish to.
const DOMAINS = ["yourcompany.com", "tidewell.originkit.site", "pottery-by-ana.com"];

export default function HeroGoingLive() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const [d, setD] = useState(0);
  const [n, setN] = useState(DOMAINS[0].length);
  // 0 typing · 1 draft, waiting · 2 pressed · 3 publishing · 4 live
  const [phase, setPhase] = useState(4);
  const url = DOMAINS[d];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout>;
    if (phase === 0) t = n < url.length ? setTimeout(() => setN(n + 1), 55) : setTimeout(() => setPhase(1), 200);
    else if (phase === 1) t = setTimeout(() => setPhase(2), 900);
    else if (phase === 2) t = setTimeout(() => setPhase(3), 200);
    else if (phase === 3) t = setTimeout(() => setPhase(4), 1700);
    else t = setTimeout(() => { setD((d + 1) % DOMAINS.length); setN(0); setPhase(0); }, 3600);
    return () => clearTimeout(t);
  }, [phase, n, url, d]);

  const status = phase === 4 ? "Live" : phase === 3 ? "Publishing" : "Draft";
  const cls = ["gv", phase === 2 ? "gv--press" : "", phase === 3 ? "gv--pub" : "", phase === 4 ? "gv--live" : ""].filter(Boolean).join(" ");

  return (
    <section id="inbox" className={cls}>
      <style>{css}</style>
      <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#inbox-hero" aria-label="OriginKit home" onClick={close}>
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <button className="gv-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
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

      <div className="wrap wide gv-in">
        <div className="gv-win">
          <div className="gv-bar" aria-hidden="true">
            <span className="gv-dots"><i /><i /><i /></span>
            <span className="gv-url">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
              {url.slice(0, n)}{phase === 0 && <span className="caret" />}
            </span>
            <span className="gv-st"><i /><span>{status}</span></span>
            <span className="gv-pub">{phase === 4 ? "Published" : "Publish"}</span>
            <span className="gv-prog" />
          </div>

          <div className="gv-pg">
            <div className="gv-light" aria-hidden="true">
              <DappleGradient background="#0b0807" light="#ffcf8a" halo="#fd5a1e" speed={2} style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }} />
            </div>
            <span className="gv-tag">From a sentence to a live URL</span>
            <h2>If you can imagine it,<br /><em>it can be live tonight.</em></h2>
            <p className="gv-lede">Describe your company. Watch Claude build the page beside the chat, click anything to change it, and publish in one click.</p>
            <a className="btn" href="#join">{apple}Download for macOS</a>
            <p className="btn-note">Free · For Mac with Apple silicon</p>
          </div>
        </div>
      </div>
    </section>
  );
}
