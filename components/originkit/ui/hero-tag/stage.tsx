"use client";

import type { ReactNode } from "react";
import LightBloom from "@/components/originkit/ui/light-bloom";

// A stage for trying the hero's tag: the first hero's warm light shafts on black, the tag at
// its real size, and the headline under it, so each tag option is judged where it will live.
const css = `
.hts{position:relative;min-height:800px;display:grid;place-items:center;overflow:clip;background:#000}
.hts-bg{position:absolute;inset:0;pointer-events:none;opacity:.75;
  -webkit-mask-image:linear-gradient(180deg,#000 0%,#000 45%,transparent 85%);mask-image:linear-gradient(180deg,#000 0%,#000 45%,transparent 85%)}
.hts-in{position:relative;display:flex;flex-direction:column;align-items:flex-start;width:min(1120px,calc(100% - 48px))}
.hts h2{margin:24px 0 0;font:500 clamp(36px,4.5vw,60px)/1.05 var(--sans);letter-spacing:-.04em;color:var(--ink,#fff)}
.hts-cap{position:absolute;left:0;right:0;bottom:28px;text-align:center;font:400 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.45)}
`;

// The tag's resting look, as in the hero: a frosted pill, a warm dot, white 13px text.
export const pillCss = `
.tg{position:relative;display:inline-flex;align-items:center;gap:8px;padding:7px 14px 7px 10px;border-radius:999px;
  background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  font:500 13px/1 var(--sans);letter-spacing:-.005em;color:#fff;white-space:nowrap}
.tg-dot{position:relative;flex:none;width:6px;height:6px;border-radius:50%;background:#ffcf8a;box-shadow:0 0 0 3px rgba(255,207,138,.22),0 0 10px #ffcf8a}
.tg-l{display:inline-block;white-space:pre}
`;

export const TAG = "The future of web design";

export default function TagStage({ children, caption }: { children: ReactNode; caption: string }) {
  return (
    <section className="hts">
      <style>{css}</style>
      <div className="hts-bg" aria-hidden="true">
        <LightBloom variant="shafts" direction="top" background="#000000" baseColor="#fd5a1e" accentColor="#ffcf8a"
          speed={110} shafts={{ drift: 100 }} style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0 }} />
      </div>
      <div className="hts-in">
        {children}
        <h2>If you can imagine it,<br />you can build it.</h2>
      </div>
      <p className="hts-cap">{caption}</p>
    </section>
  );
}

// Calls back with the motion gate's state (or plain visibility when there's no gate).
export function watchMotion(el: HTMLElement, cb: (active: boolean, low: boolean) => void) {
  const m = (window as any).originkitMotion;
  if (m?.watch) return m.watch(el, ({ active, quality }: { active: boolean; quality?: string }) => cb(active, quality === "low")) as () => void;
  const io = new IntersectionObserver(([e]) => cb(e.isIntersecting, false));
  io.observe(el);
  return () => io.disconnect();
}
