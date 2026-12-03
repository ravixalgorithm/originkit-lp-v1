"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";

// The hero's tag, drawn in light: the orange dot comes in, two strokes of light run out of it
// around the pill, over the top and under the bottom, and meet on the far side; the words come
// out of a warm blur one after another; then the light settles into a soft frosted outline and
// the dot breathes. It plays once, on load.
const TAG = "A New Era of Website Creation";

const css = `
.htg{position:relative;display:inline-flex;align-items:center;gap:8px;margin-bottom:24px;padding:7px 14px 7px 10px;border-radius:999px;
  border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.08);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  font:500 13px/1 var(--sans);letter-spacing:-.005em;color:#fff;white-space:nowrap;cursor:default}
.htg svg{position:absolute;left:-1px;top:-1px;overflow:visible;pointer-events:none}
.htg .half{fill:none;stroke:url(#htgStroke);stroke-width:1.25;stroke-linecap:butt;stroke-dasharray:1 2;stroke-dashoffset:1;opacity:0}
.htg .halo{fill:none;stroke:#fd5a1e;stroke-width:4;filter:blur(3px);opacity:0;stroke-dasharray:1 2;stroke-dashoffset:1}
.htg .rest{fill:none;stroke:rgba(255,255,255,.2);stroke-width:1;opacity:0}
.htg-dot{position:relative;flex:none;width:6px;height:6px;border-radius:50%;background:#fd5a1e;box-shadow:0 0 0 3px rgba(253,90,30,.22),0 0 10px #fd5a1e;transform:scale(0);opacity:0}
.htg-dot::after{content:"";position:absolute;inset:-2px;border-radius:50%;background:radial-gradient(circle,rgba(253,90,30,.6),rgba(253,90,30,0) 70%);opacity:0}
.htg-l{display:inline-block;white-space:pre;opacity:0;filter:blur(6px);transform:translateY(4px);color:#ffcf8a}
@media (prefers-reduced-motion:no-preference){
  .htg .htg-dot{animation:htg-dot .5s cubic-bezier(.2,.7,.2,1) forwards,htg-breathe 3.6s 2.4s ease-in-out infinite}
  .htg .htg-dot::after{animation:htg-glow 3.6s 2.4s ease-in-out infinite}
  .htg .half{animation:htg-draw 1.1s .35s cubic-bezier(.6,0,.2,1) forwards,htg-show .15s .38s linear forwards,htg-out 1s 1.5s ease-in-out forwards}
  .htg .rest{animation:htg-in 1s 1.5s ease-in-out forwards}
  .htg .halo{animation:htg-draw 1.1s .35s cubic-bezier(.6,0,.2,1) forwards,htg-halo 1.9s .35s ease-out forwards}
  .htg .htg-l{animation:htg-word .7s calc(.9s + var(--i) * 38ms) cubic-bezier(.2,.7,.2,1) forwards}
  @keyframes htg-dot{to{transform:scale(1);opacity:1}}
  @keyframes htg-breathe{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.86);opacity:.8}}
  @keyframes htg-glow{0%,100%{opacity:0}50%{opacity:1}}
  @keyframes htg-draw{to{stroke-dashoffset:0}}
  @keyframes htg-halo{0%{opacity:0}30%{opacity:.9}100%{opacity:0}}
  @keyframes htg-word{60%{color:#ffcf8a}to{opacity:1;filter:blur(0);transform:none;color:#fff}}
  @keyframes htg-in{to{opacity:1}}
  @keyframes htg-show{to{opacity:1}}
  @keyframes htg-out{to{opacity:0}}
}
@media (prefers-reduced-motion:reduce){.htg .htg-dot,.htg .htg-l,.htg .rest{opacity:1;transform:none;filter:none;color:#fff}.htg .half{opacity:0}}
`;

export default function HeroTag() {
  const ref = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w, h } = box;
  const r = h / 2;
  const top = `M.5 ${r}A${r - 0.5} ${r - 0.5} 0 0 1 ${r} .5H${w - r}A${r - 0.5} ${r - 0.5} 0 0 1 ${w - 0.5} ${r}`;
  const bot = `M.5 ${r}A${r - 0.5} ${r - 0.5} 0 0 0 ${r} ${h - 0.5}H${w - r}A${r - 0.5} ${r - 0.5} 0 0 0 ${w - 0.5} ${r}`;
  const loop = `${top}A${r - 0.5} ${r - 0.5} 0 0 1 ${w - r} ${h - 0.5}H${r}A${r - 0.5} ${r - 0.5} 0 0 1 .5 ${r}`;

  return (
    <>
      <style>{css}</style>
      <span ref={ref} className="htg">
        {w > 0 && (
          <svg width={w} height={h} aria-hidden="true">
            <defs>
              <linearGradient id="htgStroke" x1="0" x2="1">
                <stop offset="0" stopColor="#fd5a1e" /><stop offset=".5" stopColor="#ffcf8a" /><stop offset="1" stopColor="#fff3e0" />
              </linearGradient>
            </defs>
            <path className="halo" d={top} pathLength={1} /><path className="halo" d={bot} pathLength={1} />
            <path className="half" d={top} pathLength={1} /><path className="half" d={bot} pathLength={1} />
            <path className="rest" d={loop} />
          </svg>
        )}
        <span className="htg-dot" aria-hidden="true" />
        <span className="sr-only">{TAG}</span>
        <span aria-hidden="true">
          {TAG.split("").map((c, i) => (
            <span key={i} className="htg-l" style={{ "--i": i } as CSSProperties}>{c}</span>
          ))}
        </span>
      </span>
    </>
  );
}
