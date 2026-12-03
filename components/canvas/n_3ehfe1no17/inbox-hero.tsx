"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
// The WebGL light loads after the first paint, off the headline's critical path.
const LightBloom = dynamic(() => import("@/components/originkit/ui/light-bloom"), { ssr: false });
import AppWindow from "@/components/canvas/n_3ehfe1no17/ui/inbox-hero/app-window";
import HeroTag from "@/components/canvas/n_3ehfe1no17/ui/inbox-hero/hero-tag";
// The invite popup (and its WebGL light) loads only once someone clicks Download.
const InviteDialog = dynamic(() => import("@/components/canvas/n_3ehfe1no17/ui/inbox-hero/invite-dialog"), { ssr: false });

// A third hero: a nav with links, the headline on the left and a line with the button
// on the right, then the first hero's OriginKit app window, building the same page,
// running off the bottom edge in a frosted frame. Warm light shafts fall from the top.
// Spacing lives in the stylesheet below: site.css resets every margin and padding
// outside Tailwind's layers, so spacing utilities don't apply here.

const css = `
.ih{position:relative;overflow:clip;background:var(--bg)}
.ih::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(90px,12%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.35) 50%,var(--bg) 100%)}
.ih>.nav{background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(24px) saturate(1.4);backdrop-filter:blur(24px) saturate(1.4)}
.ih>.nav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:#fff}
.ih>.nav ul a:not(.btn){color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.25)}
.ih>.nav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.ih>.nav .btn svg{width:14px;height:14px}
/* the nav's download waits until the hero's own button has scrolled up under the bar (desktop;
   in the phone menu it's always there). Its space stays, so the links never shift. */
@media (min-width:901px){
  /* one curve for everything. Coming in: the links glide left, the button follows a beat later,
     fading and sliding in from the right. Going out: the button leaves first, then the links close up. */
  .ih>.nav{--ease:cubic-bezier(.33,1,.68,1)}
  /* each item on its own layer, so moving it never redraws the bar's blur */
  .ih>.nav li{will-change:transform,opacity;backface-visibility:hidden;transition:transform .5s var(--ease)}
  /* the button grows in its own spot from its right edge, a beat after the links start to move */
  .ih>.nav li:last-child{transform-origin:100% 50%;transition:opacity .35s ease .1s,transform .55s cubic-bezier(.34,1.3,.64,1) .1s,visibility 0s}
  .ih>.nav:not(.dl) li:not(:last-child){transform:translate3d(var(--dlw,200px),0,0)}
  .ih>.nav:not(.dl) li:last-child{opacity:0;transform:scale(.6);visibility:hidden;pointer-events:none;
    transition:opacity .2s ease,transform .3s var(--ease),visibility 0s .3s}
}
@media (min-width:901px) and (prefers-reduced-motion:reduce){
  .ih>.nav li,.ih>.nav:not(.dl) li{transition:opacity .2s ease,visibility 0s}
  .ih>.nav:not(.dl) li:last-child{transform:none}
}
.ih-menu{display:none;position:relative;margin-left:auto;margin-right:-8px;height:44px;padding:0 8px;border:0;background:none;color:#fff;cursor:pointer;
  font:500 15px/1 var(--sans);letter-spacing:-.01em;text-shadow:0 1px 2px rgba(0,0,0,.3)}
.ih-menu span{position:relative;display:block;padding:4px 0}
.ih-menu span::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:currentColor;transform:scaleX(0);transform-origin:0 50%;transition:transform .3s cubic-bezier(.33,1,.68,1)}
@media (hover:hover){.ih-menu:hover span::after{transform:scaleX(1)}}
.ih-menu[aria-expanded="true"] span::after{transform:scaleX(1)}
.ih-menu:focus-visible{outline:2px solid #fff;outline-offset:2px;border-radius:4px}
@media (prefers-reduced-motion:reduce){.ih-menu span::after{transition:none}}
@media (max-width:900px){
  .ih-menu{display:inline-flex;align-items:center}
  .ih>.nav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);box-shadow:0 30px 60px -20px rgba(0,0,0,.8);border-bottom:1px solid var(--line);font-size:17px}
  .ih>.nav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .ih>.nav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .ih>.nav:not(.open) ul{display:none}
}
.ih-bg{position:absolute;inset:0;pointer-events:none;opacity:.75;
  -webkit-mask-image:linear-gradient(180deg,#000 0%,#000 40%,transparent 75%);mask-image:linear-gradient(180deg,#000 0%,#000 40%,transparent 75%)}
/* film grain over the light, like the footer's */
.ih--grain .ih-bg::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;opacity:.55;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:180px 180px}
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
/* Navbar · white logo, quiet bar: nothing at the top, only white marks over the light;
   once the page moves, the bar becomes dark smoked glass under a hairline */
.ih>.nav.nv-w{background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none;border-bottom:1px solid transparent;
  transition:background-color .4s cubic-bezier(.33,1,.68,1),border-color .4s cubic-bezier(.33,1,.68,1),-webkit-backdrop-filter .4s,backdrop-filter .4s}
.ih>.nav.nv-w.on,.ih>.nav.nv-w.open{background:rgba(10,9,8,.72);-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3);border-bottom-color:rgba(255,255,255,.08)}
.ih>.nav.nv-w .brand{gap:10px;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.25)}
.ih>.nav.nv-w .brand img{width:22px;height:auto;filter:brightness(0) invert(1);opacity:.96;transition:opacity .2s}
.ih>.nav.nv-w .brand:hover img{opacity:1}
.ih>.nav.nv-w ul a:not(.btn){opacity:.86;transition:opacity .2s}
.ih>.nav.nv-w ul a:not(.btn):hover{opacity:1}
@media (max-width:900px){.ih>.nav.nv-w ul a:not(.btn){opacity:1}}
@media (prefers-reduced-motion:reduce){.ih>.nav.nv-w{transition:none}}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

const HEAD = ["If you can imagine it,", "you can build it."];
const LEDE = "A new way to design, build and publish high-quality marketing websites with AI.";
const NOTE = "For Mac with Apple silicon";

export default function InboxHero() {
  const [open, setOpen] = useState(false);
  // the film grain shows on Home 2 only
  const grain = /^\/home-2/.test(usePathname() ?? "");
  // the invite popup: mounted on the first Download click, then opened and closed
  const [invite, setInvite] = useState(false);
  const [inviteLoaded, setInviteLoaded] = useState(false);
  const openInvite = (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    setInviteLoaded(true);
    setInvite(true);
  };
  // other sections' Download buttons (the closing call to action) open it too
  useEffect(() => {
    const show = () => { setInviteLoaded(true); setInvite(true); };
    window.addEventListener("originkit:invite", show);
    return () => window.removeEventListener("originkit:invite", show);
  }, []);
  const close = () => setOpen(false);

  // Shows the nav's download once the hero's button has gone up under the bar.
  const heroBtn = useRef<HTMLAnchorElement>(null);
  const [past, setPast] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = heroBtn.current;
    if (!el) return;
    // the links sit flush right while the button is hidden: shift them by its width and the gap
    const last = navRef.current?.querySelector<HTMLElement>("ul li:last-child");
    // (add the list's 28px gap)
    if (last) navRef.current!.style.setProperty("--dlw", `${last.offsetWidth + 28}px`);
    const io = new IntersectionObserver(
      ([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 80),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The bar stays clear over the light at the top and turns to dark glass once scrolled.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <section id="inbox" className={`ih${grain ? " ih--grain" : ""}`}>
      <style>{css}</style>
      <nav ref={navRef} className={`nav nv-w${open ? " open" : ""}${past ? " dl" : ""}${scrolled ? " on" : ""}`} aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#inbox-hero" aria-label="OriginKit home" onClick={close}>
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <button className="ih-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span>{open ? "Close" : "Menu"}</span>
          </button>
          <ul>
            <li><a href="#wall-c-magnetic-letters" onClick={close}>Showcase</a></li>
            <li><a href="#our-system-orange-smooth-curves" onClick={close}>Our system</a></li>
            <li><a href="#join-silk" onClick={close}>Get started</a></li>
            <li><a className="btn" href="#join-silk" aria-haspopup="dialog" onClick={openInvite}>{apple}Download for Mac</a></li>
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
          finish={{ grain: grain ? 100 : 12 }}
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
            <a className="btn" href="#join-silk" ref={heroBtn} aria-haspopup="dialog" onClick={openInvite}>{apple}Download for macOS</a>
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

        <div className="ih-frame" role="img" aria-label="The OriginKit app building a page beside the chat">
          <AppWindow />
        </div>
      </div>

      {inviteLoaded && <InviteDialog open={invite} onClose={() => setInvite(false)} />}
    </section>
  );
}
