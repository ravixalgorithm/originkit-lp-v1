"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Download", href: "#download-close" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`lh-nav${open ? " open" : ""}`}>
      <div className="lh-wrap lh-bar">
        <a className="lh-brand" href="#leaf-hero" onClick={close}>
          <img src="/icon.svg" alt="" width="22" height="22" />
          OriginKit
        </a>
        <button
          className="lh-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="lh-links"
          onClick={() => setOpen(!open)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 9h16M4 15h16" />}
          </svg>
        </button>
        <nav aria-label="Main">
          <ul id="lh-links">
            {links.map((l) => (
              <li key={l.href}><a href={l.href} onClick={close}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
