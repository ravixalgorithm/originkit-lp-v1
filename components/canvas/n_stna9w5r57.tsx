"use client";

import { useEffect, useState } from "react";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";
import HalftoneBloom from "@/components/originkit/ui/halftone-bloom";

// Hero · Prompt first: the product's one move, shown before anything else. The headline
// sits left; on the right a chat box types out a founder's sentence, one after another,
// over a warm halftone glow. The app window follows below, as in the hero on the page.

const css = `
.pf{position:relative;overflow:clip;background:var(--bg)}
.pf::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(90px,12%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0),var(--bg))}
.pf>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.pf>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.pf>.nav .btn svg{width:14px;height:14px}
.pf-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.pf-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .pf-menu{display:grid}
  .pf>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);border-bottom:1px solid var(--line);font-size:17px}
  .pf>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .pf>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .pf>.nav:not(.open) ul{display:none}
}
.pf-bg{position:absolute;top:0;right:0;width:62%;height:820px;pointer-events:none;opacity:.85;
  -webkit-mask-image:radial-gradient(70% 60% at 70% 40%,#000 20%,transparent 75%);mask-image:radial-gradient(70% 60% at 70% 40%,#000 20%,transparent 75%)}
.pf-in{position:relative;padding-top:168px}
.pf-top{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.pf-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;background:rgba(255,255,255,.08);font:500 13px/1 var(--sans);color:#fff}
.pf-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.pf h2{font:500 clamp(36px,4.8vw,64px)/1.02 var(--sans);letter-spacing:-.045em;color:var(--ink)}
.pf h2 em{font-style:normal;color:var(--muted)}
.pf-lede{max-width:42ch;margin-top:22px;font-size:17px;line-height:1.6;color:var(--ink-2)}
.pf-cta{display:flex;align-items:center;gap:16px;margin-top:30px;flex-wrap:wrap}
.pf-cta .btn{height:46px;padding:0 20px}
.pf-cta .btn-note{margin:0}
/* the chat box, the app's own composer at full size */
.pf-box{position:relative;border:1px solid #333336;border-radius:20px;background:rgba(26,26,27,.82);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);
  box-shadow:0 40px 80px -30px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.06);padding:20px 20px 64px;min-height:168px}
.pf-k{display:block;margin-bottom:12px;font:400 11px/1 var(--mono);letter-spacing:.1em;text-transform:uppercase;color:var(--muted)}
.pf-say{font-size:21px;line-height:1.4;letter-spacing:-.01em;color:var(--ink);min-height:2.8em}
.pf-say .caret{display:inline-block;width:2px;height:1.05em;margin-left:2px;vertical-align:-.15em;background:#ffcf8a;animation:blink 1s steps(1) infinite}
.pf-row{position:absolute;left:20px;right:14px;bottom:14px;display:flex;align-items:center;gap:14px;color:#a8a6a1;font-size:13px}
.pf-row .m{display:flex;align-items:center;gap:6px}
.pf-row .m i{width:8px;height:8px;border-radius:50%;background:#fd5a1e;box-shadow:0 0 8px #fd5a1e}
.pf-go{margin-left:auto;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#111;transition:transform .15s}
.pf-go.press{transform:scale(.88)}
.pf-go svg{width:16px;height:16px}
.pf-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.pf-chips span{padding:7px 12px;border:1px solid var(--line-2);border-radius:999px;font-size:13px;color:var(--muted);transition:color .3s,border-color .3s,background .3s}
.pf-chips span.on{color:var(--ink);border-color:rgba(255,207,138,.5);background:rgba(253,90,30,.08)}
.pf-frame{margin-top:88px;padding:10px 10px 0;border:1px solid rgba(255,255,255,.12);border-bottom:0;border-radius:18px 18px 0 0;background:rgba(255,255,255,.04);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
@media (max-width:900px){.pf-top{grid-template-columns:1fr;gap:40px}.pf-in{padding-top:120px}.pf-frame{margin-top:64px}.pf-bg{width:100%}}
@media (max-width:620px){.pf-frame{padding:6px 6px 0}.pf-say{font-size:18px}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

// The sentences a founder might type, and a short name for each one's chip.
const SAYS: [string, string][] = [
  ["Waitlist", "A waitlist page for my budgeting app, calm and trustworthy."],
  ["Studio", "A site for my pottery studio with classes and a booking form."],
  ["Café", "A one-page site for a neighbourhood café: menu, hours, map."],
  ["Portfolio", "A portfolio for my product design work, quiet and editorial."],
];

export default function HeroPromptFirst() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const [press, setPress] = useState(false);
  const text = SAYS[i][1];

  // Type the sentence, hold it, press send, then move to the next one.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(text.length); return; }
    let t: ReturnType<typeof setTimeout>;
    if (n < text.length) t = setTimeout(() => setN(n + 1), 34);
    else t = setTimeout(() => {
      setPress(true);
      t = setTimeout(() => { setPress(false); setN(0); setI((i + 1) % SAYS.length); }, 260);
    }, 1900);
    return () => clearTimeout(t);
  }, [n, i, text]);

  return (
    <section id="inbox" className="pf">
      <style>{css}</style>
      <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#inbox-hero" aria-label="OriginKit home" onClick={close}>
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <button className="pf-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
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

      <div className="pf-bg" aria-hidden="true">
        <HalftoneBloom background="#000000" color1="#fd5a1e" color2="#ffcf8a" speed={30} dotSize={5} hover={0} style={{ position: "absolute", inset: 0 }} />
      </div>

      <div className="wrap wide pf-in">
        <div className="pf-top">
          <div>
            <span className="pf-tag">The future of web design</span>
            <h2>Say it in a sentence.<br /><em>See it on the web.</em></h2>
            <p className="pf-lede">Tell OriginKit what you make. Claude designs and builds the page while you watch, and it goes live in one click.</p>
            <div className="pf-cta">
              <a className="btn" href="#join">{apple}Download for macOS</a>
              <p className="btn-note">Free · Apple silicon</p>
            </div>
          </div>

          <div aria-label="A founder describing their site in one sentence">
            <div className="pf-box">
              <span className="pf-k">Describe your company</span>
              <p className="pf-say">{text.slice(0, n)}<span className="caret" /></p>
              <div className="pf-row" aria-hidden="true">
                <span className="m"><i />Claude</span>
                <span className={`pf-go${press ? " press" : ""}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
                </span>
              </div>
            </div>
            <div className="pf-chips" aria-hidden="true">
              {SAYS.map(([k], j) => <span key={k} className={j === i ? "on" : undefined}>{k}</span>)}
            </div>
          </div>
        </div>

        <div className="pf-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
          <AppWindow />
        </div>
      </div>
    </section>
  );
}
