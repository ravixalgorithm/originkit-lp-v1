"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
// The WebGL light loads after the first paint, off the headline's critical path.
const LightBloom = dynamic(() => import("@/components/originkit/ui/light-bloom"), { ssr: false });
import AppWindow from "@/components/canvas/n_lod40iwwog/ui/inbox-hero/app-window";
import HeroTag from "@/components/canvas/n_lod40iwwog/ui/inbox-hero/hero-tag";
// The invite popup (and its WebGL light) loads only once someone clicks Download.
const InviteDialog = dynamic(() => import("@/components/canvas/n_lod40iwwog/ui/inbox-hero/invite-dialog"), { ssr: false });

// A third hero: a floating dark capsule for the nav, the headline on the left and a line
// with the button on the right, then the OriginKit app window, building the same page,
// running off the bottom edge in a frosted frame. Warm light shafts fall from the top.
// Spacing lives in the stylesheet below: site.css resets every margin and padding
// outside Tailwind's layers, so spacing utilities don't apply here.

const css = `
.ih{position:relative;overflow:clip;background:var(--bg)}
.ih::after{content:"";position:absolute;left:0;right:0;bottom:0;height:min(90px,12%);z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.35) 50%,var(--bg) 100%)}

/* Navbar · floating pill: a dark glass capsule held 12px off the edges and the top, so the
   orange flame always sits on near-black. Logo and wordmark left, a quiet Menu on the right;
   the links open in a matching dark card under the capsule. */
.ih>.nav.nv-p{top:12px;left:12px;right:12px;border-radius:999px;
  background:rgba(11,10,9,.8);-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3);
  border:1px solid rgba(255,255,255,.1);
  box-shadow:0 18px 40px -18px rgba(0,0,0,.85),0 2px 8px -2px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.06)}
.ih>.nav.nv-p .wrap{max-width:none;height:52px;padding:0 6px 0 16px;gap:12px}
.ih>.nav.nv-p .brand{gap:9px;font-size:16px;letter-spacing:-.015em;color:#fff}
.ih>.nav.nv-p .brand img{width:22px;filter:drop-shadow(0 0 8px rgba(253,90,30,.35))}
.ih>.nav.nv-p .brand:focus-visible{outline:2px solid #fff;outline-offset:4px;border-radius:6px}
.ihp-r{margin-left:auto;display:flex;align-items:center;gap:6px}
.ih>.nav.nv-p .ihp-dl{height:38px;padding:0 14px;font-size:14px;border-radius:999px;transform-origin:100% 50%;
  transition:background .2s,opacity .3s ease,transform .45s cubic-bezier(.34,1.3,.64,1),visibility 0s}
.ih>.nav.nv-p .ihp-dl svg{width:14px;height:14px}
.ih>.nav.nv-p:not(.dl) .ihp-dl{opacity:0;transform:scale(.85);visibility:hidden;pointer-events:none;
  transition:opacity .2s ease,transform .25s ease,visibility 0s .25s}
.ihp-menu{display:inline-flex;align-items:center;gap:10px;height:40px;padding:0 15px 0 16px;border:0;border-radius:999px;
  background:rgba(255,255,255,.06);color:#fff;font:500 13px/1 var(--sans);letter-spacing:.01em;cursor:pointer;transition:background .2s}
@media (hover:hover){.ihp-menu:hover{background:rgba(255,255,255,.12)}}
.ihp-menu:focus-visible{outline:2px solid #fff;outline-offset:2px}
.ihp-ic{position:relative;width:16px;height:10px;flex:none}
.ihp-ic i{position:absolute;right:0;height:1.5px;border-radius:2px;background:currentColor;
  transition:transform .3s cubic-bezier(.33,1,.68,1),width .3s cubic-bezier(.33,1,.68,1),top .3s cubic-bezier(.33,1,.68,1)}
.ihp-ic i:first-child{top:1.5px;width:16px}
.ihp-ic i:last-child{top:7px;width:10px}
.ihp-menu[aria-expanded="true"] .ihp-ic i{top:4.25px;width:14px}
.ihp-menu[aria-expanded="true"] .ihp-ic i:first-child{transform:rotate(45deg)}
.ihp-menu[aria-expanded="true"] .ihp-ic i:last-child{transform:rotate(-45deg)}
.ihp-panel{position:absolute;top:calc(100% + 8px);right:0;width:min(320px,100%);padding:8px;border-radius:22px;
  background:rgba(11,10,9,.9);-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3);
  border:1px solid rgba(255,255,255,.1);box-shadow:0 30px 60px -20px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.06);
  transform-origin:100% 0;transition:opacity .25s ease,transform .35s cubic-bezier(.33,1,.68,1),visibility 0s}
.ih>.nav.nv-p:not(.open) .ihp-panel{opacity:0;transform:translateY(-6px) scale(.98);visibility:hidden;pointer-events:none;
  transition:opacity .2s ease,transform .2s ease,visibility 0s .2s}
.ih>.nav.nv-p .ihp-panel ul{display:flex;flex-direction:column;gap:2px;margin:0;list-style:none;font-size:15px;color:#fff}
.ih>.nav.nv-p .ihp-panel li a:not(.btn){display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-radius:14px;color:#fff;transition:background .2s}
.ih>.nav.nv-p .ihp-panel li a:not(.btn) span{color:var(--muted);transition:transform .2s,color .2s}
@media (hover:hover){
  .ih>.nav.nv-p .ihp-panel li a:not(.btn):hover{background:rgba(255,255,255,.06)}
  .ih>.nav.nv-p .ihp-panel li a:not(.btn):hover span{color:#fff;transform:translateX(2px)}
}
.ih>.nav.nv-p .ihp-panel li a:focus-visible{outline:2px solid #fff;outline-offset:-2px}
.ih>.nav.nv-p .ihp-panel li:last-child{margin-top:6px;padding-top:8px;border-top:1px solid rgba(255,255,255,.08)}
.ih>.nav.nv-p .ihp-panel .btn{display:flex;width:100%;justify-content:center;height:46px;border-radius:14px}
@media (max-width:640px){
  .ih>.nav.nv-p .ihp-dl{display:none}
  .ihp-panel{width:100%}
}
@media (prefers-reduced-motion:reduce){
  .ihp-ic i,.ihp-panel,.ih>.nav.nv-p .ihp-dl,.ih>.nav.nv-p:not(.open) .ihp-panel,.ih>.nav.nv-p:not(.dl) .ihp-dl{transition:none}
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

  // The menu card closes on Escape or a click anywhere outside the capsule.
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // Shows the capsule's download once the hero's button has gone up under it.
  const heroBtn = useRef<HTMLAnchorElement>(null);
  const [past, setPast] = useState(false);
  useEffect(() => {
    const el = heroBtn.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setPast(!e.isIntersecting && e.boundingClientRect.top < 80),
      { rootMargin: "-72px 0px 0px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="inbox" className={`ih${grain ? " ih--grain" : ""}`}>
      <style>{css}</style>
      <nav ref={navRef} className={`nav nv-p${open ? " open" : ""}${past ? " dl" : ""}`} aria-label="Main">
        <div className="wrap wide">
          <a className="brand" href="#inbox-hero" aria-label="OriginKit home" onClick={close}>
            <img src="/originkit-logo.svg" alt="" width="26" height="25" />
            OriginKit
          </a>
          <div className="ihp-r">
            <a className="btn ihp-dl" href="#join-silk" aria-haspopup="dialog" tabIndex={past ? undefined : -1} onClick={openInvite}>{apple}Download</a>
            <button
              className="ihp-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="ihp-panel"
              onClick={() => setOpen(!open)}
            >
              <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
              <span className="ihp-ic" aria-hidden="true"><i /><i /></span>
            </button>
          </div>
        </div>
        <div className="ihp-panel" id="ihp-panel">
          <ul>
            <li><a href="#wall-c-magnetic-letters" onClick={close}>Showcase<span aria-hidden="true">→</span></a></li>
            <li><a href="#our-system-orange-smooth-curves" onClick={close}>Our system<span aria-hidden="true">→</span></a></li>
            <li><a href="#join-silk" onClick={close}>Get started<span aria-hidden="true">→</span></a></li>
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
