"use client";

import { useEffect, useRef, useState } from "react";
import CloudSky from "@/components/originkit/ui/cloud-sky";
import AppWindow from "@/components/originkit/ui/inbox-hero/app-window";

// Hero, perspective D: above the clouds. A dusk sky (near-black at the top, an ember horizon
// below) with warm-lit cumulus drifting past and leaning with the cursor. The app window rises
// out of a bank of cloud, tipped slightly back, with soft mist drifting across its foot so it
// reads as sitting in the sky rather than on the page.

const css = `
.hd{position:relative;overflow:clip;background:#06050a}
.hd>.nav{position:relative;z-index:6}
.hd>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.hd>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.hd>.nav .btn svg{width:14px;height:14px}
.hd-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.hd-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .hd-menu{display:grid}
  .hd>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);box-shadow:0 30px 60px -20px rgba(0,0,0,.8);border-bottom:1px solid var(--line);font-size:17px}
  .hd>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .hd>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .hd>.nav:not(.open) ul{display:none}
}
.hd-sky{position:absolute;inset:0;pointer-events:none}
.hd-sky::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,5,10,.55) 0%,rgba(6,5,10,.1) 35%,transparent 60%)}
.hd-in{position:relative;z-index:2;padding-top:160px;display:flex;flex-direction:column;align-items:center;text-align:center}
.hd-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.2);border-radius:999px;
  background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font:500 13px/1 var(--sans);color:#fff}
.hd-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.hd h2{font:500 clamp(40px,5.4vw,74px)/1.02 var(--sans);letter-spacing:-.045em;color:#fff;text-shadow:0 2px 30px rgba(0,0,0,.35)}
.hd-lede{max-width:46ch;margin-top:22px;font-size:17px;line-height:1.6;color:#fff;text-wrap:balance;text-shadow:0 1px 16px rgba(0,0,0,.4)}
.hd-in .btn{margin-top:30px}
.hd-in .btn-note{color:#fff}

/* the window, risen out of the clouds and tipped slightly back */
.hd-stage{position:relative;width:100%;margin-top:72px;perspective:1800px;perspective-origin:50% 0%}
.hd-float{position:relative;transform:rotateX(14deg);transform-origin:50% 100%;animation:hdFloat 10s ease-in-out infinite}
@keyframes hdFloat{50%{translate:0 -10px}}
.hd-frame{position:relative;padding:10px 10px 0;border:1px solid rgba(255,255,255,.22);border-bottom:0;border-radius:18px 18px 0 0;
  background:rgba(255,240,228,.07);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);
  box-shadow:inset 0 1px 0 rgba(255,225,200,.35),0 -30px 120px -30px rgba(255,170,110,.45)}
.hd-rim{position:absolute;left:8%;right:8%;top:-1px;height:1px;background:linear-gradient(90deg,transparent,#ffe2c4,transparent);pointer-events:none}

/* the cloud bank across the window's foot: soft puffs drifting slowly, in front of it */
.hd-bank{position:absolute;left:-12%;right:-12%;bottom:-60px;height:62%;z-index:3;pointer-events:none}
.hd-puff{position:absolute;border-radius:50%;background:radial-gradient(closest-side,rgba(255,226,204,.95),rgba(246,184,150,.7) 45%,rgba(200,110,80,.0) 100%);filter:blur(18px);animation:hdDrift var(--d,40s) ease-in-out infinite alternate}
.hd-puff.p1{left:-4%;bottom:-8%;width:38%;height:70%;--d:46s}
.hd-puff.p2{left:22%;bottom:-22%;width:34%;height:62%;--d:38s;opacity:.85}
.hd-puff.p3{left:46%;bottom:-14%;width:36%;height:72%;--d:52s}
.hd-puff.p4{right:-6%;bottom:-6%;width:40%;height:76%;--d:44s}
.hd-puff.p5{left:10%;bottom:12%;width:24%;height:34%;--d:36s;opacity:.55}
.hd-puff.p6{right:12%;bottom:16%;width:22%;height:30%;--d:42s;opacity:.5}
@keyframes hdDrift{to{translate:4% -6%}}
.hd-haze{position:absolute;left:0;right:0;bottom:0;height:46%;background:linear-gradient(180deg,transparent,rgba(240,170,130,.35) 45%,rgba(255,214,186,.75))}
.hd::after{content:"";position:absolute;left:0;right:0;bottom:0;height:90px;z-index:4;pointer-events:none;background:linear-gradient(180deg,transparent,var(--bg))}
@media (max-width:900px){.hd-in{padding-top:120px}.hd-stage{margin-top:56px}.hd-bank{bottom:-30px}}
@media (max-width:620px){.hd-frame{padding:6px 6px 0}}
@media (prefers-reduced-motion:reduce){.hd-float,.hd-puff{animation:none}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroPerspectiveD() {
  const [open, setOpen] = useState(false);
  const [live, setLive] = useState(false);
  const close = () => setOpen(false);
  const ref = useRef<HTMLElement>(null);

  // The sky draws only while the hero is on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="inbox" className="hd">
      <style>{css}</style>
      <div className="hd-sky" aria-hidden="true">
        {live && (
          <CloudSky
            background="#0a0812"
            baseColor="#c4521f"
            accentColor="#ffd9bd"
            density={58}
            speed={30}
            size={130}
            clouds={{ softness: 120, shadow: 120, cirrus: 35 }}
            sun={{ x: 50, y: 96, glow: "rgba(255, 176, 110, 0.9)" }}
            pointer={{ parallax: 80, wind: 60, damping: 24 }}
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
          <button className="hd-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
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

      <div className="wrap wide hd-in">
        <span className="hd-tag">The future of web design</span>
        <h2>If you can imagine it,<br />you can build it.</h2>
        <p className="hd-lede">A new way to design, build and publish high-quality marketing websites with AI.</p>
        <a className="btn" href="#inbox-hero">{apple}Download for macOS</a>
        <p className="btn-note">For Mac with Apple silicon</p>

        <div className="hd-stage">
          <div className="hd-float">
            <div className="hd-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
              <AppWindow />
              <span className="hd-rim" aria-hidden="true" />
            </div>
          </div>
          <div className="hd-bank" aria-hidden="true">
            <div className="hd-haze" />
            <span className="hd-puff p1" /><span className="hd-puff p2" /><span className="hd-puff p3" />
            <span className="hd-puff p4" /><span className="hd-puff p5" /><span className="hd-puff p6" />
          </div>
        </div>
      </div>
    </section>
  );
}
