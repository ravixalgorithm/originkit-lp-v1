"use client";

import { useEffect, useRef, useState } from "react";
import Tilt from "@/components/originkit/ui/tilt";

/* Hero D: Cardboard's prompt-first hero, turned to daylight. A serif line that
   keeps changing what the founder asks for, the composer it would be typed into,
   example chips under it, and photo cards of sites built that way drifting around
   the edges (each one gives under the pointer). A tick ruler closes the scene. */

const ASKS = [
  "Build a page for my coffee bar in Porto",
  "Make a site for my flower shop",
  "Launch a page for my bakery",
  "Make a landing page for my kayak tours",
];

const CHIPS = [
  { label: "Coffee bar", text: "A coffee bar in Porto that roasts its own beans every Monday." },
  { label: "Flower shop", text: "A flower shop that wraps bouquets to order, cut the same morning." },
  { label: "Bakery", text: "A bakery baking rye in a wood oven before seven." },
  { label: "Kayak tours", text: "Guided kayak tours under the Lofoten peaks." },
  { label: "Ceramics", text: "A two-person ceramics studio in Lisbon that sells handmade cups." },
  { label: "Portfolio", text: "A portfolio for an illustrator who draws book covers." },
];

/* Sample sites, made up; photos from Wikimedia Commons (credits in public/examples). */
const CARDS = [
  { img: "/examples/photo-m147143963-960.jpg", site: "ferro.originkit.site", w: 132, h: 180, x: "17%", y: 108, r: -14, d: 0 },
  { img: "/examples/photo-m138226685-1200.webp", site: "stemandfield.com", w: 208, h: 128, x: "2%", y: 300, r: -8, d: 0.12 },
  { img: "/examples/photo-m33603672-1200.webp", site: "fornonero.originkit.site", w: 136, h: 164, x: "12.5%", y: 500, r: 8, d: 0.24 },
  { img: "/examples/photo-m183016636-1200.webp", site: "stemandfield.com", w: 118, h: 186, x: "82%", y: 130, r: -8, d: 0.08 },
  { img: "/examples/photo-c391-960.jpg", site: "reinekayak.no", w: 216, h: 160, x: "79.5%", y: 420, r: 7, d: 0.18 },
];

const css = `
.hd{--h-bg:#fafaf8;--h-ink:#111112;--h-ink-2:#55555a;--h-muted:#8a8a90;--h-line:#e8e6e1;--h-surface:#ffffff;--h-chip:#f0efeb;
  position:relative;overflow:hidden;background:
  radial-gradient(50% 42% at 50% 46%,rgba(253,90,30,.07),transparent 70%),
  radial-gradient(70% 50% at 50% 100%,rgba(255,173,47,.10),transparent 70%),var(--h-bg);
  color:var(--h-ink);font-family:var(--sans)}
.hd-nav{position:sticky;top:0;z-index:20;background:rgba(250,250,248,0);border-bottom:1px solid transparent;transition:background .3s,border-color .3s,backdrop-filter .3s}
.hd-nav[data-scrolled="1"]{background:rgba(250,250,248,.8);border-bottom-color:var(--h-line);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.hd-nav .in{max-width:1200px;margin:0 auto;padding:0 40px;height:72px;display:flex;align-items:center;gap:40px}
.hd-brand{display:flex;align-items:center;gap:10px;font:400 22px/1 var(--serif);color:var(--h-ink);text-decoration:none;letter-spacing:-.01em;margin-right:auto}
.hd-links{display:flex;gap:32px;list-style:none;margin:0;padding:0}
.hd-links a{color:var(--h-muted);text-decoration:none;font-size:16px;padding:6px 0;border-radius:6px;transition:color .2s}
.hd-links a:focus-visible,.hd-dl:focus-visible,.hd-chip:focus-visible{outline:2px solid var(--h-ink);outline-offset:3px}
.hd-links a:hover{color:var(--h-ink)}
.hd-dl{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px;border-radius:8px;background:var(--h-ink);color:#fff;font:500 15px/1 var(--sans);text-decoration:none;transition:background .2s,transform .2s}
.hd-dl:hover{background:#2a2a2d}
.hd-dl:active{transform:scale(.98)}
.hd-dl svg{width:15px;height:15px;margin-top:-2px}
.hd-stage{position:relative;max-width:1280px;margin:0 auto;min-height:800px;padding:150px 20px 160px}
.hd-copy{position:relative;z-index:3;max-width:560px;margin:0 auto;text-align:center}
.hd h1{font:400 clamp(40px,4.3vw,56px)/1.02 var(--serif);letter-spacing:-.02em;max-width:460px;margin-inline:auto!important;margin:0;color:var(--h-ink);min-height:2.04em;display:grid;place-items:center}
.hd h1 span{grid-area:1/1;transition:opacity .6s ease,filter .6s ease,transform .6s ease}
.hd h1 span[data-on="0"]{opacity:0;filter:blur(8px);transform:translateY(8px)}
.hd-box{margin:30px auto 0;text-align:left;background:var(--h-surface);border:1px solid var(--h-line);border-radius:12px;padding:18px 16px 16px 18px;
  box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 12px 30px rgba(17,17,18,.07),0 2px 6px rgba(17,17,18,.04);transition:border-color .2s,box-shadow .2s}
.hd-box:focus-within{border-color:#cfccc5;box-shadow:0 12px 34px rgba(17,17,18,.1),0 0 0 4px rgba(253,90,30,.08)}
.hd-box textarea{width:100%;border:0;outline:0;resize:none;background:transparent;font:400 16px/1.5 var(--sans);color:var(--h-ink);height:52px}
.hd-box textarea::placeholder{color:var(--h-muted)}
.hd-row{display:flex;align-items:center;gap:8px;margin-top:10px}
.hd-ic{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:var(--h-chip);color:var(--h-ink-2);border:0}
.hd-ic svg{width:16px;height:16px}
.hd-model{display:inline-flex;align-items:center;gap:6px;font:500 14px/1 var(--sans);color:var(--h-ink-2)}
.hd-model svg{width:14px;height:14px}
.hd-send{margin-left:auto;width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:var(--h-ink);color:#fff;transition:opacity .2s,transform .2s}
.hd-send[data-empty="1"]{opacity:.25}
.hd-send:hover{transform:translateY(-1px)}
.hd-send svg{width:15px;height:15px}
.hd-chips{display:flex;gap:8px;margin:12px 0 0;padding:0 2px;overflow-x:auto;scrollbar-width:none;
  -webkit-mask-image:linear-gradient(90deg,#000 85%,transparent);mask-image:linear-gradient(90deg,#000 85%,transparent)}
.hd-chips::-webkit-scrollbar{display:none}
.hd-chip{flex:none;height:32px;padding:0 14px;border-radius:8px;border:1px solid transparent;background:var(--h-chip);font:500 15px/1 var(--sans);color:var(--h-ink);cursor:pointer;transition:color .2s,border-color .2s,background .2s,transform .2s}
.hd-chip:hover{background:#e6e4df}
.hd-chip:active{transform:scale(.97)}
.hd-chip[aria-pressed="true"]{background:var(--h-ink);border-color:var(--h-ink);color:#fff}
.hd-cta{display:flex;flex-direction:column;align-items:center;gap:10px;margin-top:30px}
.hd-cta .hd-dl{height:42px;padding:0 18px;font-size:16px}
.hd-note{font:400 12px/1.5 var(--mono);color:var(--h-muted)}
.hd-note b{font-weight:400;color:var(--h-ink-2)}
.hd-card{position:absolute;z-index:2;animation:hd-in 1.1s cubic-bezier(.2,.7,.2,1) both}
.hd-card .float{width:100%;height:100%;animation:hd-float 7s ease-in-out infinite alternate}
.hd-card .tag{position:absolute;left:10px;bottom:10px;z-index:2;pointer-events:none;font:500 11px/1 var(--sans);color:#111;background:rgba(255,255,255,.86);backdrop-filter:blur(6px);padding:6px 8px;border-radius:999px;white-space:nowrap}
.hd-thumbs{display:none}
.hd-ruler{position:absolute;left:0;right:0;bottom:28px;height:22px;z-index:1;pointer-events:none;
  background:repeating-linear-gradient(90deg,rgba(17,17,18,.22) 0 1px,transparent 1px 6px);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent);mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)}
.hd-ruler i{position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(253,90,30,.9),transparent);width:14%;opacity:.35;
  -webkit-mask-image:repeating-linear-gradient(90deg,#000 0 1px,transparent 1px 6px);mask-image:repeating-linear-gradient(90deg,#000 0 1px,transparent 1px 6px);animation:hd-sweep 6s linear infinite}
@keyframes hd-in{from{opacity:0;filter:blur(14px);transform:translateY(18px) scale(.9)}to{opacity:1;filter:blur(0);transform:none}}
@keyframes hd-float{from{transform:translateY(-6px)}to{transform:translateY(8px)}}
@keyframes hd-sweep{from{transform:translateX(-30%)}to{transform:translateX(560%)}}
@media (max-width:1100px){.hd-card{display:none}}
@media (max-width:820px){
  .hd-links{display:none}
  .hd-stage{padding-top:40px;min-height:0}
  .hd-thumbs{display:flex;justify-content:center;gap:10px;margin:0 auto 34px}
  .hd-thumbs img{width:76px;height:76px;object-fit:cover;border-radius:12px;box-shadow:0 10px 24px rgba(17,17,18,.14);animation:hd-in 1s cubic-bezier(.2,.7,.2,1) both}
  .hd-thumbs img:nth-child(odd){rotate:-6deg}
  .hd-thumbs img:nth-child(even){rotate:5deg;translate:0 8px}
}
@media (max-width:480px){.hd-nav .hd-dl span{display:none}.hd-thumbs img{width:64px;height:64px}}
@media (prefers-reduced-motion:reduce){.hd *{animation:none!important;transition:none!important}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.170-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.930-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z" />
  </svg>
);

export default function Design() {
  const [ask, setAsk] = useState(0);
  const [text, setText] = useState("");
  const [chip, setChip] = useState<number | null>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const [scrolled, setScrolled] = useState(false);

  // The header gains its backdrop and hairline once the page moves under it.
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // The headline changes what's being asked every few seconds, unless the visitor prefers stillness.
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAsk((i) => (i + 1) % ASKS.length), 3400);
    return () => clearInterval(t);
  }, []);

  const pick = (i: number) => {
    setChip(i);
    setText(CHIPS[i].text);
    area.current?.focus();
  };

  return (
    <header className="hd" id="top">
      <style>{css}</style>

      <nav className="hd-nav" aria-label="Main" data-scrolled={scrolled ? "1" : "0"}>
        <div className="in">
          <a className="hd-brand" href="#top">
            <img src="/originkit-logo.svg" alt="" width={24} height={23} />
            OriginKit
          </a>
          <ul className="hd-links">
            <li><a href="#how-section">How it works</a></li>
            <li><a href="#edit-section">Editing</a></li>
            <li><a href="#faq-section">FAQ</a></li>
          </ul>
          <a className="hd-dl" href="#download-section">
            {apple}
            <span>Download for macOS</span>
          </a>
        </div>
      </nav>

      <div className="hd-stage">
        {CARDS.map((c, i) => (
          <div
            key={i}
            className="hd-card"
            style={{ left: c.x, top: c.y, width: c.w, height: c.h, rotate: `${c.r}deg`, animationDelay: `${c.d}s` }}
          >
            <div className="float" style={{ animationDelay: `${-i * 1.7}s` }}>
              <Tilt image={c.img} alt="" cardWidth={c.w} cardHeight={c.h} scale={100} tilt={12} corner={14} shade={60} background="transparent" />
              <span className="tag">{c.site}</span>
            </div>
          </div>
        ))}

        <div className="hd-copy">
          <div className="hd-thumbs" aria-hidden="true">
            {CARDS.slice(0, 4).map((c, i) => (
              <img key={i} src={c.img} alt="" style={{ animationDelay: `${i * 0.08}s` }} />
            ))}
          </div>

          <h1 aria-live="polite">
            {ASKS.map((a, i) => (
              <span key={a} data-on={i === ask ? "1" : "0"} aria-hidden={i !== ask}>
                {a}
              </span>
            ))}
          </h1>

          <div className="hd-box">
            <label htmlFor="hd-ask" className="sr-only">Describe your company</label>
            <textarea
              id="hd-ask"
              ref={area}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setChip(null);
              }}
              placeholder="Describe your company in a sentence…"
            />
            <div className="hd-row">
              <span className="hd-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
              </span>
              <span className="hd-model">
                <svg viewBox="0 0 256 257" aria-hidden="true"><path fill="#D97757" d="M128 0l18 94 94-18-80 52 80 52-94-18-18 95-18-95-94 18 80-52L16 76l94 18z" /></svg>
                Claude · Auto
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
              </span>
              <a className="hd-send" href="#download-section" data-empty={text ? "0" : "1"} aria-label="Build it in the app">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
              </a>
            </div>
          </div>

          <div className="hd-chips" role="group" aria-label="Examples">
            {CHIPS.map((c, i) => (
              <button key={c.label} type="button" className="hd-chip" aria-pressed={chip === i} onClick={() => pick(i)}>
                {c.label}
              </button>
            ))}
          </div>

          <div className="hd-cta">
            <a className="hd-dl" href="#download-section">
              {apple}
              Download for macOS
            </a>
            <p className="hd-note">For Mac with Apple silicon · built with <b>Claude</b></p>
          </div>
        </div>

        <div className="hd-ruler" aria-hidden="true"><i /></div>
      </div>
    </header>
  );
}
