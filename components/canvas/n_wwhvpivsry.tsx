"use client";

import { useEffect, useRef } from "react";
import TagStage, { pillCss, TAG, watchMotion } from "@/components/originkit/ui/hero-tag/stage";

// Hero tag C · glass lens: a small drop of warm glass rolls out of the dot and across the tag. The
// letters under it swell and bend away from its centre as a lens would show them, catching amber
// at its rim; it rests a moment at the far end, rolls home, and settles back over the dot.
const css = `
${pillCss}
.tc{border:1px solid rgba(255,255,255,.14)}
.tc .tg-l{transform-origin:50% 60%;transition:none}
.tc-lens{position:absolute;top:50%;left:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;pointer-events:none;z-index:2;
  background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.55) 0 8%,rgba(255,255,255,.08) 22%,transparent 46%),
    radial-gradient(circle at 50% 50%,transparent 58%,rgba(255,207,138,.28) 74%,rgba(253,90,30,.5) 100%);
  box-shadow:inset 0 -3px 6px rgba(253,90,30,.35),inset 0 2px 3px rgba(255,255,255,.35),0 6px 14px -4px rgba(0,0,0,.5),0 0 18px rgba(253,90,30,.25);
  -webkit-backdrop-filter:brightness(1.25) saturate(1.3);backdrop-filter:brightness(1.25) saturate(1.3)}
.tc-lens::after{content:"";position:absolute;left:22%;right:22%;bottom:-9px;height:5px;border-radius:50%;background:radial-gradient(closest-side,rgba(253,90,30,.55),transparent)}
`;

const CYCLE = 7.2;
// 0 → 1 → 0 with rests: out over 2.4s, rest 1s, home over 2.4s, rest
const track = (t: number) => {
  const ease = (x: number) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  if (t < 2.4) return ease(t / 2.4);
  if (t < 3.4) return 1;
  if (t < 5.8) return 1 - ease((t - 3.4) / 2.4);
  return 0;
};

export default function Design() {
  const pill = useRef<HTMLSpanElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = pill.current;
    if (!el) return;
    let cx: number[] = [], x0 = 0, x1 = 0;
    const size = () => {
      const er = el.getBoundingClientRect();
      cx = letters.current.map((s) => { if (!s) return -99; const r = s.getBoundingClientRect(); return r.left + r.width / 2 - er.left; });
      const d = dot.current!.getBoundingClientRect();
      x0 = d.left + d.width / 2 - er.left;
      x1 = er.width - 16;
    };
    size();
    const ro = new ResizeObserver(size); ro.observe(el);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, t0 = 0, running = false;
    const place = (x: number) => {
      if (lens.current) lens.current.style.transform = `translateX(${x.toFixed(2)}px)`;
      letters.current.forEach((sp, i) => {
        if (!sp) return;
        const d = (cx[i] - x) / 13;
        const g = Math.exp(-d * d);
        // swell under the lens, and bend away from its centre near its rim
        const push = Math.tanh(d) * 3.2 * Math.exp(-Math.abs(d) * .6);
        sp.style.transform = `translateX(${push.toFixed(2)}px) scale(${(1 + g * .42).toFixed(3)})`;
        sp.style.color = g > .02 ? `color-mix(in srgb,#ffe2bf ${Math.round(g * 100)}%,#fff)` : "";
      });
    };
    const frame = (now: number) => {
      if (!t0) t0 = now;
      const t = ((now - t0) / 1000) % CYCLE;
      place(x0 + (x1 - x0) * track(t));
      if (running) raf = requestAnimationFrame(frame);
    };
    place(x0);
    const start = () => { if (running || still) return; running = true; raf = requestAnimationFrame(frame); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const unwatch = watchMotion(el, (active) => (active ? start() : stop()));
    return () => { stop(); unwatch?.(); ro.disconnect(); };
  }, []);

  return (
    <TagStage caption="C · glass lens">
      <style>{css}</style>
      <span ref={pill} className="tg tc">
        <span ref={lens} className="tc-lens" aria-hidden="true" />
        <span ref={dot} className="tg-dot" />
        <span aria-label={TAG}>
          {TAG.split("").map((ch, i) => (
            <span key={i} ref={(e) => { letters.current[i] = e; }} className="tg-l" aria-hidden="true">{ch}</span>
          ))}
        </span>
      </span>
    </TagStage>
  );
}
