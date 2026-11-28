"use client";

import { useState } from "react";

// The main hero's nav, for the hero versions: the same wordmark, links and download
// button, sitting at the top of its own hero (absolute) instead of pinned to the window,
// so it doesn't stack on the main hero's fixed nav.

const css = `
.nav.hnav{position:absolute}
.hnav ul{margin-left:auto;align-items:center;gap:28px;font-size:14.5px;color:var(--ink-2)}
.hnav .btn{margin:0;height:34px;padding:0 14px;font-size:14px}
.hnav .btn svg{width:14px;height:14px}
.hnav-menu{display:none;margin-left:auto;width:38px;height:38px;border:1px solid var(--line-2);border-radius:var(--r-btn);background:rgba(255,255,255,.04);color:var(--ink);cursor:pointer;place-items:center}
.hnav-menu svg{width:18px;height:18px}
@media (max-width:900px){
  .hnav-menu{display:grid}
  .hnav ul{display:flex;position:absolute;left:0;right:0;top:64px;flex-direction:column;align-items:stretch;gap:0;margin:0;padding:8px var(--gut) 20px;background:var(--bg);box-shadow:0 30px 60px -20px rgba(0,0,0,.8);border-bottom:1px solid var(--line);font-size:17px}
  .hnav ul li a{display:block;padding:14px 0;border-bottom:1px solid var(--line)}
  .hnav ul li:last-child a{display:flex;border:0;margin-top:16px;padding:0;justify-content:center;height:46px}
  .hnav:not(.open) ul{display:none}
}
`;

const apple = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.72-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.86-.76-1.47.02-2.83.86-3.59 2.17-1.53 2.66-.39 6.6 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.29-.88-2.3-3.52zM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.55 1.31-.56.65-1.05 1.69-.92 2.68.97.08 1.96-.49 2.57-1.23z"/></svg>
);

export default function HeroNav({ home }: { home: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <nav className={`nav hnav${open ? " open" : ""}`} aria-label="Main" onKeyDown={(e) => { if (e.key === "Escape") close(); }}>
      <style>{css}</style>
      <div className="wrap wide">
        <a className="brand" href={home} aria-label="OriginKit home" onClick={close}>
          <img src="/originkit-logo.svg" alt="" width="26" height="25" />
          OriginKit
        </a>
        <button className="hnav-menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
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
  );
}
