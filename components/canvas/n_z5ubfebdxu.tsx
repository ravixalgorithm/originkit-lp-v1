"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import TagStage, { pillCss, TAG } from "@/components/originkit/ui/hero-tag/stage";

// Hero tag A · drawn in light: the dot ignites, two strokes of light run out of it around the pill,
// one over the top and one under the bottom, and meet on the far side; the words then come out of
// a warm blur, one after another. Then the light fades into a soft frosted outline, the final look. Pointing at
// the tag plays the opening again. The dot then breathes softly, a slow dim and glow, nothing leaving it.
const css = `
${pillCss}
.ta{border:1px solid rgba(255,255,255,.08);cursor:default}
.ta svg{position:absolute;left:-1px;top:-1px;overflow:visible;pointer-events:none}
.ta .half{fill:none;stroke:url(#taStroke);stroke-width:1.25;stroke-linecap:round;stroke-dasharray:1 1;stroke-dashoffset:1}
.ta .halo{fill:none;stroke:#fd5a1e;stroke-width:4;filter:blur(3px);opacity:.0;stroke-dasharray:1 1;stroke-dashoffset:1}
.ta .rest{fill:none;stroke:rgba(255,255,255,.2);stroke-width:1;opacity:0}
.ta .tg-dot{transform:scale(0);opacity:0;background:#fd5a1e;box-shadow:0 0 0 3px rgba(253,90,30,.22),0 0 10px #fd5a1e}
.ta .tg-dot::after{content:"";position:absolute;inset:-2px;border-radius:50%;background:radial-gradient(circle,rgba(253,90,30,.6),rgba(253,90,30,0) 70%);opacity:0}
.ta .tg-l{opacity:0;filter:blur(6px);transform:translateY(4px);color:#ffcf8a}
@media (prefers-reduced-motion:no-preference){
  .ta.play .tg-dot{animation:ta-dot .5s cubic-bezier(.2,.7,.2,1) forwards,ta-breathe 3.6s 2.4s ease-in-out infinite}
  .ta.play .tg-dot::after{animation:ta-glow 3.6s 2.4s ease-in-out infinite}
  .ta.play .half{animation:ta-draw 1.1s .35s cubic-bezier(.6,0,.2,1) forwards,ta-out 1s 1.5s ease-in-out forwards}
  .ta.play .rest{animation:ta-in 1s 1.5s ease-in-out forwards}
  .ta.play .halo{animation:ta-draw 1.1s .35s cubic-bezier(.6,0,.2,1) forwards,ta-halo 1.9s .35s ease-out forwards}
  .ta.play .tg-l{animation:ta-word .7s calc(.9s + var(--i) * 38ms) cubic-bezier(.2,.7,.2,1) forwards}
  @keyframes ta-dot{to{transform:scale(1);opacity:1}}
  @keyframes ta-breathe{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.86);opacity:.8}}
  @keyframes ta-glow{0%,100%{opacity:0}50%{opacity:1}}
  @keyframes ta-draw{to{stroke-dashoffset:0}}
  @keyframes ta-halo{0%{opacity:0}30%{opacity:.9}100%{opacity:0}}
  @keyframes ta-word{60%{color:#ffcf8a}to{opacity:1;filter:blur(0);transform:none;color:#fff}}
  @keyframes ta-in{to{opacity:1}}
  @keyframes ta-out{to{opacity:0}}
}
@media (prefers-reduced-motion:reduce){.ta .tg-dot,.ta .tg-l,.ta .rest{opacity:1;transform:none;filter:none;color:#fff}.ta .half{opacity:0}}
`;

export default function Design() {
  const ref = useRef<HTMLSpanElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [run, setRun] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: el.offsetWidth, h: el.offsetHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { w, h } = box;
  const r = h / 2;
  // from the dot's side (left middle) over the top, and under the bottom, to the far side
  const top = `M.5 ${r}A${r - .5} ${r - .5} 0 0 1 ${r} .5H${w - r}A${r - .5} ${r - .5} 0 0 1 ${w - .5} ${r}`;
  const bot = `M.5 ${r}A${r - .5} ${r - .5} 0 0 0 ${r} ${h - .5}H${w - r}A${r - .5} ${r - .5} 0 0 0 ${w - .5} ${r}`;
  const loop = `${top}A${r - .5} ${r - .5} 0 0 1 ${w - r} ${h - .5}H${r}A${r - .5} ${r - .5} 0 0 1 .5 ${r}`;

  return (
    <TagStage caption="A · drawn in light: point at the tag to replay">
      <style>{css}</style>
      <span key={run} ref={ref} className="tg ta play" onMouseEnter={() => setRun((n) => n + 1)}>
        {w > 0 && (
          <svg width={w} height={h} aria-hidden="true">
            <defs>
              <linearGradient id="taStroke" x1="0" x2="1">
                <stop offset="0" stopColor="#fd5a1e" /><stop offset=".5" stopColor="#ffcf8a" /><stop offset="1" stopColor="#fff3e0" />
              </linearGradient>
            </defs>
            <path className="halo" d={top} pathLength={1} /><path className="halo" d={bot} pathLength={1} />
            <path className="half" d={top} pathLength={1} /><path className="half" d={bot} pathLength={1} />
            <path className="rest" d={loop} />
          </svg>
        )}
        <span className="tg-dot" />
        <span aria-label={TAG}>
          {TAG.split("").map((c, i) => (
            <span key={i} className="tg-l" aria-hidden="true" style={{ "--i": i } as CSSProperties}>{c}</span>
          ))}
        </span>
      </span>
    </TagStage>
  );
}
