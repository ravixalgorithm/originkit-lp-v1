"use client";

import type { ReactNode } from "react";

// Opens the hero's invite popup (the hero listens for this event); without script it links up to the hero.
export default function DownloadButton({ children }: { children: ReactNode }) {
  return (
    <a
      className="btn"
      href="#inbox-hero"
      aria-haspopup="dialog"
      onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new Event("originkit:invite"));
      }}
    >
      {children}
    </a>
  );
}
