"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import LightBloom from "@/components/originkit/ui/light-bloom";
import AppWindow, { VIEWS, viewIcons } from "@/components/canvas/n_o80yaslu0w/app-window";
import HeroTag from "@/components/originkit/ui/inbox-hero/hero-tag";

// A third hero: a nav with links, the headline on the left and a line with the button
// on the right, then the first hero's OriginKit app window, building the same page,
// running off the bottom edge in a frosted frame. Warm light shafts fall from the top.
// Spacing lives in the stylesheet below: site.css resets every margin and padding
// outside Tailwind's layers, so spacing utilities don't apply here.

const css = `
.ih{position:relative;overflow:clip;background:var(--bg)}
.ih::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(90px,12%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.35) 50%,var(--bg) 100%)}
.ih>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.ih>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.ih>.nav .btn svg{width:14px;height:14px}
.ih-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.ih-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .ih-menu{display:grid}
  .ih>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);box-shadow:0 30px 60px -20px rgba(0,0,0,.8);border-bottom:1px solid var(--line);font-size:17px}
  .ih>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .ih>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .ih>.nav:not(.open) ul{display:none}
}
.ih-bg{position:absolute;inset:0;pointer-events:none;opacity:.75;
  -webkit-mask-image:linear-gradient(180deg,#000 0%,#000 40%,transparent 75%);mask-image:linear-gradient(180deg,#000 0%,#000 40%,transparent 75%)}
.ih-in{position:relative;padding-top:168px}
.ih-top{display:grid;grid-template-columns:1.1fr 1fr;gap:64px;align-items:end}
.ih-tag{display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:7px 14px 7px 10px;border:1px solid rgba(255,255,255,.18);border-radius:999px;
  background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);font:500 13px/1 var(--sans);letter-spacing:-.005em;color:#fff}
.ih-tag::before{content:"";width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.ih h1{font:500 clamp(36px,4.5vw,60px)/1.05 var(--sans);letter-spacing:-.04em;color:var(--ink)}
.ih-side{text-align:right;display:flex;flex-direction:column;align-items:flex-end}
.ih-lede{max-width:48ch;font-size:17px;line-height:1.6;color:#fff;text-wrap:balance}
.ih-side .btn{margin-top:28px}
.ih-side .btn-note{color:#fff}
.ih-ring{position:absolute;inset:-1px -1px 0;z-index:2;pointer-events:none;overflow:hidden;border-radius:19px 19px 0 0;padding:1px 1px 0;
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
.ih-ring i{position:absolute;left:50%;top:min(50%,260px);width:140%;aspect-ratio:1;translate:-50% -50%;
  background:conic-gradient(from 0deg,transparent 0deg,transparent 230deg,rgba(253,90,30,.35) 285deg,#fd5a1e 320deg,#ffcf8a 348deg,transparent 360deg)}
.ih-ring.glow{inset:-4px -4px 0;padding:4px 4px 0;border-radius:22px 22px 0 0}
.ih-blur{position:absolute;inset:0;z-index:2;pointer-events:none;filter:blur(8px)}
@media (prefers-reduced-motion:no-preference){
  .ih-ring i{animation:ih-spin 8s linear infinite}
  @keyframes ih-spin{to{rotate:360deg}}
}
.ih-frame{position:relative;margin-top:72px;padding:10px 10px 0;border:1px solid rgba(255,255,255,.12);border-bottom:0;border-radius:18px 18px 0 0;
  background:rgba(255,255,255,.04);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
/* On load, once, in the Creative Engine tag's hand: the light rises out of the dark; the
   headline's letters rise one after another out of a warm blur, glowing amber, and cool to
   white; the lede follows word by word; the button rises; the note
   types itself in; then the app window lifts into place. Nothing replays on hover or click. Transform and opacity (and a brief blur) only. */
.ih-h .ln{display:block}
.ih-h .w,.ih-lede .w{display:inline-block;white-space:nowrap}
.ih-h .l,.ih-note .c{display:inline-block;white-space:pre}
.ih-frame::before{content:"";position:absolute;left:10%;right:10%;top:-120px;height:260px;z-index:-1;pointer-events:none;border-radius:50%;
  background:radial-gradient(closest-side,rgba(253,90,30,.5),rgba(255,207,138,.16) 55%,transparent);filter:blur(30px);opacity:0}
@media (prefers-reduced-motion:no-preference){
  .ih-bg{animation:ih-light 2.2s cubic-bezier(.2,.7,.2,1) both}
  .ih>.nav{animation:ih-up .9s .1s cubic-bezier(.2,.7,.2,1) both;--y:-12px}
  .ih-h .l{opacity:0;filter:blur(10px);transform:translateY(.38em) rotate(7deg);transform-origin:0 100%;color:#ffcf8a;
    animation:ih-letter 1s cubic-bezier(.2,.7,.2,1) calc(.3s + var(--i) * 20ms) forwards}
  .ih-lede .w{opacity:0;filter:blur(6px);transform:translateY(10px);
    animation:ih-blur .8s cubic-bezier(.2,.7,.2,1) calc(.8s + var(--i) * 45ms) forwards}
  .ih-side .btn{animation:ih-up .9s 1.2s cubic-bezier(.2,.7,.2,1) both;--y:16px}
  .ih-note .c{opacity:0;animation:ih-type .01s calc(1.55s + var(--i) * 28ms) forwards}
  .ih-frame{transform-origin:50% 0;animation:ih-tilt 1.5s 1s cubic-bezier(.16,1,.3,1) both}
  .ih-frame::before{animation:ih-pool 2.4s 1.1s ease-out both}
  @keyframes ih-light{from{opacity:0;transform:scale(1.12) translateY(-4%)}to{opacity:.75;transform:none}}
  @keyframes ih-up{from{opacity:0;transform:translateY(var(--y))}to{opacity:1;transform:none}}
  @keyframes ih-letter{55%{color:#ffad2f}to{opacity:1;filter:blur(0);transform:none;color:var(--ink)}}
  @keyframes ih-blur{to{opacity:1;filter:blur(0);transform:none}}
  @keyframes ih-type{to{opacity:1}}
  @keyframes ih-tilt{from{opacity:0;transform:perspective(1400px) translateY(110px) rotateX(26deg) scale(.95)}40%{opacity:1}to{opacity:1;transform:none}}
  @keyframes ih-pool{0%{opacity:0;transform:scale(.6)}35%{opacity:1;transform:scale(1.1)}100%{opacity:.35;transform:scale(1)}}
}
@media (max-width:900px){.ih-top{grid-template-columns:1fr;gap:28px}.ih-side{text-align:left;align-items:flex-start}
  .ih-in{padding-top:120px}.ih-frame{margin-top:56px}}
@media (max-width:620px){.ih-frame{padding:6px 6px 0}}

/* The views list beside the window: a hairline down its left, the picked view's accent bar
   over it, and a thin line under the picked view that fills while it plays on its own. */
.ih-stage{position:relative;display:grid;grid-template-columns:228px minmax(0,1fr);gap:36px;margin-top:72px;align-items:start}
.ih-stage .ih-frame{margin-top:0}
.ih-views{position:relative;display:flex;flex-direction:column;padding-top:20px}
.ih-vh{margin:0 0 12px;padding-left:18px;font:400 12px/1.5 var(--mono);color:var(--muted)}
.ih-v{position:relative;display:block;width:100%;margin:0;padding:13px 6px 17px 18px;border:0;border-radius:0;background:none;
  box-shadow:inset 1px 0 rgba(255,255,255,.12);text-align:left;font:inherit;color:inherit;cursor:pointer}
.ih-v::before{content:"";position:absolute;left:0;top:10px;bottom:10px;width:2px;background:var(--accent);
  transform:scaleY(0);transform-origin:50% 0;transition:transform .45s var(--ease)}
.ih-v[aria-pressed="true"]::before{transform:none}
.ih-v:focus-visible{outline:1px solid var(--accent-2);outline-offset:2px}
.ih-v-t{display:flex;align-items:center;gap:10px;font:500 15px/1.3 var(--sans);letter-spacing:-.01em;color:var(--ink-2);transition:color .25s}
.ih-v-t svg{width:16px;height:16px;color:var(--muted);transition:color .25s}
.ih-v-d{display:block;margin-top:4px;padding-left:26px;font-size:13.5px;line-height:1.45;color:var(--muted);transition:color .25s}
.ih-v:hover .ih-v-t,.ih-v[aria-pressed="true"] .ih-v-t{color:var(--ink)}
.ih-v[aria-pressed="true"] .ih-v-t svg{color:var(--accent-2)}
.ih-v[aria-pressed="true"] .ih-v-d{color:var(--ink-2)}
.ih-v-p{position:absolute;left:44px;right:6px;bottom:6px;height:1px;overflow:hidden;background:rgba(255,255,255,.1)}
.ih-v-p i{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--accent-2));transform:scaleX(0);transform-origin:0 50%;
  animation:ih-prog 5.2s linear forwards}
.ih-stage:hover .ih-v-p i{animation-play-state:paused}
@keyframes ih-prog{to{transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){.ih-v-p{display:none}}
@media (prefers-reduced-motion:no-preference){.ih-views{animation:ih-up .9s 1.4s cubic-bezier(.2,.7,.2,1) both;--y:16px}}
@media (max-width:900px){
  .ih-stage{grid-template-columns:minmax(0,1fr);gap:20px;margin-top:56px}
  .ih-views{flex-direction:row;overflow-x:auto;padding:0 var(--gut);margin:0 calc(var(--gut) * -1);scrollbar-width:none;scroll-snap-type:x mandatory}
  .ih-views::-webkit-scrollbar{display:none}
  .ih-vh{display:none}
  .ih-v{flex:none;width:216px;scroll-snap-align:start}
}
`;

const VIEW_COPY: Record<(typeof VIEWS)[number], [string, string]> = {
  layers: ["Layers", "Every page and section, in order."],
  canvas: ["Canvas", "The whole page, laid out side by side."],
  assets: ["Assets", "Your images, logos, fonts and colours."],
  data: ["Data", "The quotes, plans and lists a page uses."],
  analytics: ["Analytics", "Who visits, and what they click."],
};

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

const HEAD = ["If you can imagine it,", "you can build it."];
const LEDE = "A new way to design, build and publish high-quality marketing websites with AI.";
const NOTE = "For Mac with Apple silicon";

export default function InboxHero() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  // The picked view; it plays through on its own until the visitor picks one.
  const [cur, setCur] = useState(0);
  const [auto, setAuto] = useState(true);
  const listRef = useRef<HTMLDivElement>(null);
  const view = VIEWS[cur];
  const pick = (i: number) => { setAuto(false); setCur(i); };

  // On narrow screens the list scrolls sideways: keep the picked view in sight.
  useEffect(() => {
    const list = listRef.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const btn = list.children[cur + 1] as HTMLElement | undefined;
    if (btn) list.scrollTo({ left: btn.offsetLeft - 20, behavior: "smooth" });
  }, [cur]);

  return (
    <section id="inbox" className="ih">
      <style>{css}</style>
      <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#inbox-hero" aria-label="OriginKit home" onClick={close}>
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <button className="ih-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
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

      <div className="ih-bg" aria-hidden="true">
        <LightBloom
          variant="shafts"
          direction="top"
          background="#000000"
          baseColor="#fd5a1e"
          accentColor="#ffcf8a"
          speed={110}
          shafts={{ drift: 100 }}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }}
        />
      </div>

      <div className="wrap wide ih-in">
        <div className="ih-top">
          <div>
            <HeroTag />
            <h1 className="ih-h">
              <span className="sr-only">If you can imagine it, you can build it.</span>
              {(() => {
                let i = 0;
                return HEAD.map((line) => (
                  <span key={line} className="ln" aria-hidden="true">
                    {line.split(" ").map((word, w, all) => (
                      <span key={w} className="w">
                        {(word + (w < all.length - 1 ? " " : "")).split("").map((c, k) => (
                          <span key={k} className="l" style={{ "--i": i++ } as CSSProperties}>{c}</span>
                        ))}
                      </span>
                    ))}
                  </span>
                ));
              })()}
            </h1>
          </div>
          <div className="ih-side">
            <p className="ih-lede">
              <span className="sr-only">{LEDE}</span>
              <span aria-hidden="true">
                {LEDE.split(" ").map((w, i) => (
                  <Fragment key={i}>
                    {i > 0 && " "}
                    <span className="w" style={{ "--i": i } as CSSProperties}>{w}</span>
                  </Fragment>
                ))}
              </span>
            </p>
            <a className="btn" href="#inbox-hero">{apple}Download for macOS</a>
            <p className="btn-note ih-note">
              <span className="sr-only">{NOTE}</span>
              <span aria-hidden="true">
                {NOTE.split("").map((c, i) => (
                  <span key={i} className="c" style={{ "--i": i } as CSSProperties}>{c}</span>
                ))}
              </span>
            </p>
          </div>
        </div>

        <div className="ih-stage">
          <div className="ih-views" ref={listRef} role="group" aria-label="Views in the app">
            <p className="ih-vh">Inside the app</p>
            {VIEWS.map((v, i) => (
              <button
                key={v}
                type="button"
                className="ih-v"
                aria-pressed={i === cur}
                onClick={() => pick(i)}
              >
                <span className="ih-v-t">
                  <span aria-hidden="true" dangerouslySetInnerHTML={{ __html: viewIcons[v] }} />
                  {VIEW_COPY[v][0]}
                </span>
                <span className="ih-v-d">{VIEW_COPY[v][1]}</span>
                {auto && i === cur && (
                  <span className="ih-v-p" aria-hidden="true">
                    <i key={cur} onAnimationEnd={() => setCur((c) => (c + 1) % VIEWS.length)} />
                  </span>
                )}
              </button>
            ))}
          </div>
          <div
            className="ih-frame"
            role="img"
            aria-label={`The OriginKit app, showing its ${VIEW_COPY[view][0]} view beside the chat`}
          >
            <AppWindow view={view} />
          </div>
        </div>
      </div>
    </section>
  );
}
