"use client";

import { useEffect, useRef, useState } from "react";
import BuiltWallTop from "@/components/originkit/ui/built-wall/BuiltWallTop";

// Option C · Magnetic letters, light version A: "Light wave".
// The letters fly in from a scatter and land; then an ember gradient rises into each letter from
// the bottom, and a band of warm light keeps sweeping through the word, letter by letter.
// Built to stay cool: every colour is painted once (no shader, no canvas, nothing redrawn per
// frame). The sweep only fades a ready-made bright layer in and out (opacity, which the graphics
// card does on its own), the glow behind the word is a still gradient, and the cursor loop runs
// only while the pointer is over the section, stopping once the letters have settled.

const WORD = "OriginKit";

const scatter = (i: number) => {
  const r = (n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
  return { x: (r(1) - 0.5) * 3.2, y: (r(2) - 0.5) * 2.2 + 0.6, rot: (r(3) - 0.5) * 120, s: 0.35 + r(4) * 0.3 };
};

const css = `
.mlA{position:relative;display:inline-block}
/* the glow behind the word: a still gradient, never re-blurred */
.mlA::before{content:"";position:absolute;z-index:-1;left:-8%;right:-8%;top:-20%;bottom:-25%;pointer-events:none;
  background:radial-gradient(50% 50% at 50% 58%,rgba(253,90,30,.26),rgba(253,90,30,.08) 55%,transparent 75%)}
.ml{display:inline-flex;perspective:900px;padding:0 .04em;cursor:default;user-select:none}
.ml-o{display:inline-block;transform-style:preserve-3d;
  transform:translate(calc(var(--sx) * 1em),calc(var(--sy) * 1em)) rotate(var(--sr)) scale(var(--ss));opacity:0;filter:blur(14px);
  transition:transform 1.5s cubic-bezier(.2,1.25,.3,1) var(--d),opacity .7s ease var(--d),filter 1s ease var(--d)}
.ml.on .ml-o{transform:none;opacity:1;filter:none}
.ml-o.spin{animation:ml-spin .9s cubic-bezier(.3,1.4,.4,1)}
.ml-i{position:relative;display:inline-block;transform-origin:50% 70%}
.ml-t{color:#f1eee9}
/* the fill and the light: the same letter laid over it, each painted once */
.ml-f,.ml-h{position:absolute;left:-.04em;right:-.04em;top:-.2em;bottom:-.2em;padding:.2em .04em;color:transparent;pointer-events:none;
  -webkit-background-clip:text;background-clip:text;background-repeat:no-repeat}
.ml-f{background-image:linear-gradient(100deg,#c9420b,#ff7a2e 48%,#ff9a52 70%,#e65a17);background-size:var(--W) 100%;background-position:calc(var(--x) * -1) 0;
  clip-path:inset(100% 0 0 0);transition:clip-path 1.6s cubic-bezier(.65,0,.35,1) var(--fd)}
.ml.filled .ml-f{clip-path:inset(0 0 0 0)}
.ml-h{background-image:linear-gradient(to top,#ffb347 0%,#ffe2a8 45%,#fff6e4 62%,#ffc06a 100%);opacity:0;will-change:opacity}
.ml.filled .ml-h{animation:ml-sweep 4.8s ease-in-out calc(1.6s + var(--i) * 110ms) infinite}
.bwt.paused .ml-h{animation-play-state:paused}
@keyframes ml-sweep{0%,100%{opacity:0}16%{opacity:.92}34%{opacity:0}}
@keyframes ml-spin{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}
@media (prefers-reduced-motion:reduce){.ml-o{transition:none;transform:none;opacity:1;filter:none}.ml-f{transition:none}.ml.filled .ml-h{animation:none}}
`;

function Magnetic({ live, seen, still }: { live: boolean; seen: boolean; still: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  const outs = useRef<(HTMLSpanElement | null)[]>([]);
  const ins = useRef<(HTMLSpanElement | null)[]>([]);
  const [filled, setFilled] = useState(false);

  // the gradient rises in once the last letter has landed
  useEffect(() => {
    if (still) { setFilled(true); return; }
    if (!seen) return;
    const t = setTimeout(() => setFilled(true), 2100);
    return () => clearTimeout(t);
  }, [seen, still]);

  // each letter's place in the word, so the fill reads as one gradient across it (measured, not per frame)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const x0 = outs.current[0]?.offsetLeft || 0;
      let W = 0;
      outs.current.forEach((o, i) => {
        const x = o ? o.offsetLeft - x0 : 0;
        W = Math.max(W, x + (ins.current[i]?.offsetWidth || 0));
        o?.style.setProperty("--x", `${x}px`);
      });
      el.style.setProperty("--W", `${W}px`);
    };
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // the cursor: runs only while the pointer is over the section, and stops once the letters settle
  useEffect(() => {
    const el = root.current;
    if (!el || !live || still) return;
    const host = el.closest("section") ?? el;
    const n = WORD.length;
    const cur = Array.from({ length: n }, () => ({ x: 0, y: 0, rx: 0, ry: 0, s: 1 }));
    let px = 0, py = 0, inside = false, raf = 0;
    let fs = parseFloat(getComputedStyle(el).fontSize) || 120;
    const onResize = () => { fs = parseFloat(getComputedStyle(el).fontSize) || 120; };

    const tick = () => {
      raf = 0;
      const R = fs * 1.5;
      let moving = false;
      for (let i = 0; i < n; i++) {
        const o = outs.current[i], inner = ins.current[i];
        if (!o || !inner) continue;
        let t = { x: 0, y: 0, rx: 0, ry: 0, s: 1 };
        if (inside) {
          const b = o.getBoundingClientRect();
          const dx = px - (b.left + b.width / 2), dy = py - (b.top + b.height / 2);
          let f = Math.max(0, 1 - Math.hypot(dx, dy) / R);
          f = f * f * (3 - 2 * f);
          const cx = Math.max(-1, Math.min(1, dx / R)), cy = Math.max(-1, Math.min(1, dy / R));
          t = { x: dx * 0.05 * f, y: dy * 0.08 * f - fs * 0.09 * f, rx: -cy * 30 * f, ry: cx * 30 * f, s: 1 + 0.08 * f };
        }
        const c = cur[i], k = 0.14;
        c.x += (t.x - c.x) * k; c.y += (t.y - c.y) * k; c.rx += (t.rx - c.rx) * k; c.ry += (t.ry - c.ry) * k; c.s += (t.s - c.s) * k;
        const settled = Math.abs(c.x - t.x) < 0.05 && Math.abs(c.y - t.y) < 0.05 && Math.abs(c.rx - t.rx) < 0.05 && Math.abs(c.ry - t.ry) < 0.05 && Math.abs(c.s - t.s) < 0.001;
        if (!settled) moving = true;
        inner.style.transform = settled && !inside
          ? ""
          : `translate3d(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px,0) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg) scale(${c.s.toFixed(3)})`;
      }
      if (inside || moving) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => { px = e.clientX; py = e.clientY; inside = true; wake(); };
    const leave = () => { inside = false; wake(); };
    host.addEventListener("pointermove", move as any);
    host.addEventListener("pointerleave", leave);
    addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", move as any);
      host.removeEventListener("pointerleave", leave);
      removeEventListener("resize", onResize);
    };
  }, [live, still]);

  const spin = (i: number) => {
    const o = outs.current[i];
    if (!o || still) return;
    o.classList.remove("spin");
    void o.offsetWidth;
    o.classList.add("spin");
  };

  return (
    <span className="mlA" aria-hidden="true">
      <style>{css}</style>
      <span ref={root} className={`ml${seen || still ? " on" : ""}${filled ? " filled" : ""}`}>
        {WORD.split("").map((ch, i) => {
          const s = scatter(i);
          return (
            <span
              key={i}
              ref={(e) => { outs.current[i] = e; }}
              className="ml-o"
              onClick={() => spin(i)}
              onAnimationEnd={(e) => { if (e.target === e.currentTarget) e.currentTarget.classList.remove("spin"); }}
              style={{ ["--sx" as any]: s.x, ["--sy" as any]: s.y, ["--sr" as any]: `${s.rot}deg`, ["--ss" as any]: s.s, ["--d" as any]: `${0.15 + i * 0.07}s`, ["--i" as any]: i, ["--fd" as any]: `${i * 70}ms` }}
            >
              <span ref={(e) => { ins.current[i] = e; }} className="ml-i">
                <span className="ml-t">{ch}</span>
                <span className="ml-f">{ch}</span>
                <span className="ml-h">{ch}</span>
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

export default function WallMagneticA() {
  return <BuiltWallTop sub="What once took weeks, now built with AI in hours." mark={(s) => <Magnetic {...s} />} />;
}
