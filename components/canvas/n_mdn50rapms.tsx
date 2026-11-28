"use client";

import { useEffect, useState, type ReactNode } from "react";

// Hero · Click to change: the hero is its own demo. A cursor clicks the headline, a blue
// selection box with a "Headline" tag wraps it, a small ask box types a request, and the
// headline rewrites itself. Three versions in a loop, on the canvas's dotted ground.

const css = `
.cc{position:relative;overflow:clip;background:var(--bg)}
.cc>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.cc>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.cc>.nav .btn svg{width:14px;height:14px}
.cc-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.cc-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .cc-menu{display:grid}
  .cc>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);border-bottom:1px solid var(--line);font-size:17px}
  .cc>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .cc>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .cc>.nav:not(.open) ul{display:none}
}
/* the canvas ground: a dotted grid, warm at the top, fading out at the edges */
.cc-bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(60% 45% at 50% 0%,rgba(253,90,30,.22),rgba(253,90,30,0) 70%),radial-gradient(circle at 1px 1px,rgba(255,255,255,.12) 1px,transparent 1.4px) 0 0/22px 22px;
  -webkit-mask-image:radial-gradient(80% 75% at 50% 40%,#000 40%,transparent 100%);mask-image:radial-gradient(80% 75% at 50% 40%,#000 40%,transparent 100%)}
.cc-in{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:184px;padding-bottom:136px}
.cc-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:40px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;background:rgba(255,255,255,.08);font:500 13px/1 var(--sans);color:#fff}
.cc-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
/* the headline, and the selection drawn round it */
.cc-hl{position:relative;display:inline-block;padding:10px 18px;max-width:100%}
.cc-hl h2{display:grid;font:500 clamp(40px,6.4vw,84px)/1.02 var(--sans);letter-spacing:-.05em;color:var(--ink)}
.cc-hl h2>span{grid-area:1/1;transition:opacity .5s var(--ease),filter .5s var(--ease),transform .6s var(--ease)}
.cc-hl h2>span.off{opacity:0;filter:blur(8px);transform:translateY(10px);pointer-events:none}
.cc-sel{position:absolute;inset:0;border:1.5px solid #5aa2ff;border-radius:4px;opacity:0;transition:opacity .25s;pointer-events:none}
.cc-sel::before{content:"Headline";position:absolute;left:-1.5px;top:-24px;padding:5px 7px;border-radius:4px 4px 4px 0;background:#5aa2ff;font:500 11px/1 var(--sans);color:#fff}
.cc-sel i{position:absolute;width:8px;height:8px;background:#fff;border:1.5px solid #5aa2ff}
.cc-sel i:nth-child(1){left:-5px;top:-5px}.cc-sel i:nth-child(2){right:-5px;top:-5px}.cc-sel i:nth-child(3){left:-5px;bottom:-5px}.cc-sel i:nth-child(4){right:-5px;bottom:-5px}
.cc.cc--sel .cc-sel{opacity:1}
/* the ask box, the app's own, under the headline's right corner */
.cc-ask{position:absolute;z-index:4;right:-12px;top:calc(100% + 14px);width:320px;padding:12px 12px 10px 14px;border:1px solid #333336;border-radius:16px;background:rgba(26,26,27,.92);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
  box-shadow:0 24px 50px -16px rgba(0,0,0,.9);text-align:left;opacity:0;transform:translateY(6px) scale(.98);transform-origin:top right;transition:opacity .3s var(--ease),transform .3s var(--ease);pointer-events:none}
.cc.cc--ask .cc-ask{opacity:1;transform:none}
.cc-ask p{min-height:22px;font-size:15px;line-height:1.45;color:var(--ink)}
.cc-ask p .caret{display:inline-block;width:1.5px;height:15px;margin-left:1px;vertical-align:-2px;background:#ffcf8a;animation:blink 1s steps(1) infinite}
.cc-ask .r{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:12px;color:var(--muted)}
.cc-ask .r i{width:7px;height:7px;border-radius:50%;background:#fd5a1e;box-shadow:0 0 8px #fd5a1e}
.cc-ask .go{margin-left:auto;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#111;transition:transform .15s}
.cc-ask .go svg{width:13px;height:13px}
.cc.cc--press .cc-ask .go{transform:scale(.86)}
/* the pointer: comes in from below right, rests on the headline */
.cc-ptr{position:absolute;z-index:5;right:22%;bottom:-8px;width:20px;transform:translate(160px,140px);opacity:0;transition:transform 1s cubic-bezier(.45,.05,.25,1),opacity .4s;pointer-events:none;filter:drop-shadow(0 2px 4px rgba(0,0,0,.6))}
.cc.cc--ptr .cc-ptr{transform:none;opacity:1}
.cc.cc--click .cc-ptr svg{transform:scale(.86)}
.cc-ptr svg{display:block;transition:transform .12s;transform-origin:3px 3px}
.cc-lede{max-width:46ch;margin-top:44px;font-size:18px;line-height:1.55;color:var(--ink-2)}
.cc-in .btn{margin-top:32px;height:46px;padding:0 20px}
.cc-steps{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:56px;list-style:none}
.cc-steps li{display:flex;align-items:center;gap:8px;padding:8px 14px;border:1px solid var(--line-2);border-radius:999px;font-size:13.5px;color:var(--muted)}
.cc-steps li span{font:400 11px/1 var(--mono);color:var(--muted)}
.cc-steps li.on{color:var(--ink);border-color:rgba(90,162,255,.6);background:rgba(90,162,255,.1)}
@media (max-width:900px){.cc-in{padding-top:136px;padding-bottom:96px}.cc-ask{right:auto;left:50%;transform:translate(-50%,6px);width:min(320px,86vw)}.cc.cc--ask .cc-ask{transform:translate(-50%,0)}}
@media (max-width:620px){.cc-hl{padding:8px 10px}.cc-lede{font-size:16px;margin-top:40px}.cc-ptr{display:none}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

// Each headline, and what's asked to get to the next one.
const LINES: { h: ReactNode; ask: string }[] = [
  { h: <>If you can imagine it,<br />you can build it.</>, ask: "Make it shorter, and calmer." },
  { h: <>Imagine it.<br />Build it today.</>, ask: "Say what it actually does." },
  { h: <>Your company,<br />as a website, today.</>, ask: "Go back to the first one." },
];

export default function HeroClickToChange() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const [k, setK] = useState(0);
  // 0 rest · 1 pointer in · 2 clicked, selected · 3 asking (typing) · 4 sent
  const [phase, setPhase] = useState(0);
  const [n, setN] = useState(0);
  const ask = LINES[k].ask;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout>;
    if (phase === 0) t = setTimeout(() => setPhase(1), 2200);
    else if (phase === 1) t = setTimeout(() => setPhase(2), 1100);
    else if (phase === 2) t = setTimeout(() => { setN(0); setPhase(3); }, 500);
    else if (phase === 3) t = n < ask.length ? setTimeout(() => setN(n + 1), 42) : setTimeout(() => setPhase(4), 700);
    else t = setTimeout(() => { setK((k + 1) % LINES.length); setPhase(0); setN(0); }, 300);
    return () => clearTimeout(t);
  }, [phase, n, ask, k]);

  const cls = ["cc", phase >= 1 && phase <= 3 ? "cc--ptr" : "", phase >= 2 && phase <= 4 ? "cc--sel" : "", phase === 2 ? "cc--click" : "", phase >= 3 && phase <= 4 ? "cc--ask" : "", phase === 4 ? "cc--press" : ""].filter(Boolean).join(" ");

  return (
    <section id="inbox" className={cls}>
      <style>{css}</style>
      <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#inbox-hero" aria-label="OriginKit home" onClick={close}>
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <button className="cc-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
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

      <div className="cc-bg" aria-hidden="true" />

      <div className="wrap wide cc-in">
        <span className="cc-tag">Click anything to change it</span>
        <div className="cc-hl">
          <h2 aria-live="polite">
            {LINES.map((l, j) => <span key={j} className={j === k ? undefined : "off"} aria-hidden={j !== k}>{l.h}</span>)}
          </h2>
          <div className="cc-sel" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="cc-ask" aria-hidden="true">
            <p>{ask.slice(0, n)}<span className="caret" /></p>
            <div className="r"><i />Claude<span className="go"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg></span></div>
          </div>
          <span className="cc-ptr" aria-hidden="true">
            <svg viewBox="0 0 20 24"><path d="M2 2l15 9.5-6.6 1.4L7 20z" fill="#fff" stroke="#111" strokeWidth="1.4" strokeLinejoin="round" /></svg>
          </span>
        </div>
        <p className="cc-lede">Describe your company in a sentence and watch the page appear. Then click any part of it and say what you want instead.</p>
        <a className="btn" href="#join">{apple}Download for macOS</a>
        <p className="btn-note">Free · For Mac with Apple silicon</p>
        <ol className="cc-steps" aria-label="How it works">
          <li><span>01</span>Describe</li>
          <li><span>02</span>Watch</li>
          <li className="on"><span>03</span>Click to change</li>
          <li><span>04</span>Publish</li>
        </ol>
      </div>
    </section>
  );
}
