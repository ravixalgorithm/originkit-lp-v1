"use client";

import { useState } from "react";

// Hero · Fan of real sites: proof first. A centred headline, the line and the button, then
// seven real pages made with OriginKit fanned out in an arc like a hand of cards, each with
// its name and how long it took. A card lifts out of the fan when you point at it.

const css = `
.fn{position:relative;overflow:clip;background:var(--bg)}
.fn>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.fn>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.fn>.nav .btn svg{width:14px;height:14px}
.fn-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.fn-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .fn-menu{display:grid}
  .fn>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);border-bottom:1px solid var(--line);font-size:17px}
  .fn>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .fn>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .fn>.nav:not(.open) ul{display:none}
}
.fn-glow{position:absolute;left:50%;bottom:-260px;width:1400px;height:700px;transform:translateX(-50%);pointer-events:none;
  background:radial-gradient(50% 50% at 50% 50%,rgba(253,90,30,.38),rgba(253,90,30,.1) 45%,transparent 70%)}
.fn-in{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:168px}
.fn-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:28px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;background:rgba(255,255,255,.08);font:500 13px/1 var(--sans);color:#fff}
.fn-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.fn h2{font:500 clamp(40px,6vw,80px)/1.02 var(--sans);letter-spacing:-.05em;color:var(--ink)}
.fn h2 em{font-style:normal;color:var(--muted)}
.fn-lede{max-width:46ch;margin-top:24px;font-size:18px;line-height:1.55;color:var(--ink-2)}
.fn-in .btn{margin-top:32px;height:46px;padding:0 20px}
/* the fan: cards hung from one point below the stage, turned out along an arc */
.fn-fan{position:relative;width:100%;height:330px;margin-top:88px}
.fn-card{--o:0;position:absolute;left:50%;top:0;width:380px;margin-left:-190px;
  transform:translateX(calc(var(--o) * 210px)) translateY(calc(var(--o) * var(--o) * 16px)) rotate(calc(var(--o) * 7deg));
  transform-origin:50% 120%;z-index:calc(10 - var(--a));transition:transform .5s var(--ease);
  animation:fnIn 1s var(--ease) both;animation-delay:calc(var(--a) * 90ms)}
.fn-card:hover{transform:translateX(calc(var(--o) * 210px)) translateY(calc(var(--o) * var(--o) * 16px - 40px)) rotate(calc(var(--o) * 7deg));z-index:20}
.fn-card a{display:block;padding:6px;border:1px solid rgba(255,255,255,.14);border-radius:14px;background:#1a1a1b;box-shadow:0 30px 60px -24px rgba(0,0,0,.95)}
.fn-card img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:9px;background:#111}
.fn-cap{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 6px 4px;text-align:left}
.fn-cap b{font-size:14px;font-weight:500;color:var(--ink)}
.fn-cap span{font:400 11px/1 var(--mono);color:var(--muted)}
.fn-cap span i{display:inline-block;width:6px;height:6px;margin-right:6px;border-radius:50%;background:#58c26c;vertical-align:1px}
@keyframes fnIn{from{opacity:0;transform:translateY(120px) rotate(0)}}
@media (max-width:1100px){.fn-card{width:320px;margin-left:-160px;transform:translateX(calc(var(--o) * 170px)) translateY(calc(var(--o) * var(--o) * 14px)) rotate(calc(var(--o) * 7deg))}}
@media (max-width:700px){
  .fn-in{padding-top:128px}.fn-lede{font-size:16px}.fn-fan{height:300px;margin-top:64px}
  .fn-card{width:220px;margin-left:-110px;transform:translateX(calc(var(--o) * 92px)) translateY(calc(var(--o) * var(--o) * 10px)) rotate(calc(var(--o) * 8deg))}
  .fn-card:hover{transform:translateX(calc(var(--o) * 92px)) translateY(calc(var(--o) * var(--o) * 10px)) rotate(calc(var(--o) * 8deg))}
  .fn-cap span{display:none}
}
@media (prefers-reduced-motion:reduce){.fn-card{animation:none}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

// The same real pages the showcase shows, in fan order (the strongest in the middle).
const SITES = [
  { name: "Sundial", time: "1h 20m", thumb: "/uploads/image-37cc613e.png", url: "https://originkit-x-posts.vercel.app/p/15-sundial-footer" },
  { name: "Strider", time: "2h 20m", thumb: "/uploads/image-e36b5786.png", url: "https://originkit-x-posts.vercel.app/p/11-strider-hero" },
  { name: "Only", time: "2h 50m", thumb: "/uploads/image-8e7c107e.png", url: "https://only.orble.co/" },
  { name: "Relay", time: "3h 40m", thumb: "/uploads/image-171d587f.png", url: "https://originkit-made.orble.co/" },
  { name: "Errand", time: "1h 45m", thumb: "/uploads/image-467ddf62.png", url: "https://originkit-x-posts.vercel.app/p/09-errand-hero" },
  { name: "Oriel Motion", time: "1h 30m", thumb: "/uploads/image-a919b394.png", url: "https://originkit-x-posts.vercel.app/p/13-oriel-hero" },
  { name: "Vane", time: "1h 10m", thumb: "/uploads/image-a3cbf769.png", url: "https://this-footer-section.orble.co/" },
];

export default function HeroFanOfSites() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <section id="inbox" className="fn">
      <style>{css}</style>
      <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#inbox-hero" aria-label="OriginKit home" onClick={close}>
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <button className="fn-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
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

      <div className="fn-glow" aria-hidden="true" />

      <div className="wrap wide fn-in">
        <span className="fn-tag">Made with OriginKit</span>
        <h2>Real sites,<br /><em>each made in an afternoon.</em></h2>
        <p className="fn-lede">Describe your company in a sentence. Claude designs and builds the page while you watch, and it goes live in one click.</p>
        <a className="btn" href="#join">{apple}Download for macOS</a>
        <p className="btn-note">Free · For Mac with Apple silicon</p>
      </div>

      <div className="fn-fan" aria-label="Sites made with OriginKit">
        {SITES.map((s, i) => {
          const o = i - 3;
          return (
            <div key={s.name} className="fn-card" style={{ ["--o" as string]: o, ["--a" as string]: Math.abs(o) }}>
              <a href={s.url} target="_blank" rel="noopener">
                <img src={s.thumb} alt={`${s.name}, a page made with OriginKit`} loading="lazy" />
                <span className="fn-cap"><b>{s.name}</b><span><i />Live · {s.time}</span></span>
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
