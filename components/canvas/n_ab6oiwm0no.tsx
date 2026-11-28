"use client";

import { useEffect, useRef, useState } from "react";
import BuiltWallTop from "@/components/originkit/ui/built-wall/BuiltWallTop";

// Option C · Magnetic letters, light version B: "Rising ember".
// The letters fly in from a scatter and land; then a stream of ember-and-amber light rises up
// into each letter from the bottom and keeps flowing upward through it.
// Built to stay cool: each letter's shape is drawn once into a mask, and inside it a ready-made
// gradient strip slides upward (a plain move, which the graphics card does without repainting).
// No shader, no per-frame canvas, no blur over moving parts; the cursor loop runs only while the
// pointer is over the section and stops once the letters have settled.

const WORD = "OriginKit";
const PAD = 0.22; // room around each glyph, in em, for the g's tail

const scatter = (i: number) => {
  const r = (n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
  return { x: (r(1) - 0.5) * 3.2, y: (r(2) - 0.5) * 2.2 + 0.6, rot: (r(3) - 0.5) * 120, s: 0.35 + r(4) * 0.3 };
};

const css = `
.mlB{position:relative;display:inline-block}
.mlB::before{content:"";position:absolute;z-index:-1;left:-8%;right:-8%;top:-20%;bottom:-25%;pointer-events:none;
  background:radial-gradient(50% 50% at 50% 58%,rgba(253,90,30,.26),rgba(253,90,30,.08) 55%,transparent 75%)}
.ml{display:inline-flex;perspective:900px;padding:0 .04em;cursor:default;user-select:none}
.ml-o{display:inline-block;transform-style:preserve-3d;
  transform:translate(calc(var(--sx) * 1em),calc(var(--sy) * 1em)) rotate(var(--sr)) scale(var(--ss));opacity:0;filter:blur(14px);
  transition:transform 1.5s cubic-bezier(.2,1.25,.3,1) var(--d),opacity .7s ease var(--d),filter 1s ease var(--d)}
.ml.on .ml-o{transform:none;opacity:1;filter:none}
.ml-o.spin{animation:ml-spin .9s cubic-bezier(.3,1.4,.4,1)}
.ml-i{position:relative;display:inline-block;transform-origin:50% 70%}
.ml-t{color:#f1eee9}
/* the letter's own shape, as a mask drawn once; the stream moves inside it */
.ml-m{position:absolute;left:-${PAD}em;top:-${PAD}em;width:calc(100% + ${PAD * 2}em);height:calc(100% + ${PAD * 2}em);overflow:hidden;pointer-events:none;
  -webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;visibility:hidden}
.ml.masked .ml-m{visibility:visible}
/* the rise: the stream comes up from below the letter once, with a soft leading edge */
.ml-r{position:absolute;inset:0;transform:translate3d(0,105%,0);transition:transform 1.8s cubic-bezier(.65,0,.35,1) var(--fd)}
.ml.filled .ml-r{transform:none}
/* the stream: two letter-heights of a seamless ember gradient, sliding up one height and round again */
.ml-s{position:absolute;left:calc(${PAD}em - var(--x));top:0;width:var(--W);height:200%;will-change:transform;
  background:
    linear-gradient(to top,rgba(241,238,233,0),rgba(241,238,233,0) 92%,rgba(255,236,205,.0) 100%),
    linear-gradient(118deg,transparent 30%,rgba(255,244,220,.55) 46%,rgba(255,244,220,.0) 60%) 0 0/100% 50% repeat-y,
    linear-gradient(to top,#d24a0e 0%,#ff7a2e 16%,#ffc27a 30%,#ff8a3d 42%,#d8500f 56%,#ff6f26 72%,#ffb066 86%,#d24a0e 100%) 0 0/100% 50% repeat-y;
  animation:ml-flow 5.5s linear infinite}
.bwt.paused .ml-s{animation-play-state:paused}
@keyframes ml-flow{from{transform:translate3d(0,0,0)}to{transform:translate3d(0,-50%,0)}}
@keyframes ml-spin{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}
@media (prefers-reduced-motion:reduce){.ml-o{transition:none;transform:none;opacity:1;filter:none}.ml-r{transition:none}.ml-s{animation:none}}
`;

function Magnetic({ live, seen, still }: { live: boolean; seen: boolean; still: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  const outs = useRef<(HTMLSpanElement | null)[]>([]);
  const ins = useRef<(HTMLSpanElement | null)[]>([]);
  const masks = useRef<(HTMLSpanElement | null)[]>([]);
  const [filled, setFilled] = useState(false);
  const [masked, setMasked] = useState(false);

  useEffect(() => {
    if (still) { setFilled(true); return; }
    if (!seen) return;
    const t = setTimeout(() => setFilled(true), 2100);
    return () => clearTimeout(t);
  }, [seen, still]);

  // each letter's mask, drawn once in its own font (and again only on resize)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let gone = false;
    const draw = () => {
      if (gone) return;
      const first = ins.current[0];
      if (!first || first.offsetWidth < 1) return;
      const cs = getComputedStyle(first);
      const fs = parseFloat(cs.fontSize) || 120;
      const pad = fs * PAD;
      const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const probe = document.createElement("canvas").getContext("2d")!;
      probe.font = font;
      const m = probe.measureText(WORD);
      const asc = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent;
      const desc = m.fontBoundingBoxDescent ?? m.actualBoundingBoxDescent;
      const x0 = outs.current[0]?.offsetLeft || 0;
      let W = 0;
      ins.current.forEach((inner, i) => {
        const o = outs.current[i], mk = masks.current[i];
        if (!inner || !o || !mk) return;
        const w = inner.offsetWidth, h = inner.offsetHeight;
        const x = o.offsetLeft - x0;
        W = Math.max(W, x + w);
        o.style.setProperty("--x", `${x}px`);
        const c = document.createElement("canvas");
        c.width = Math.round((w + pad * 2) * dpr);
        c.height = Math.round((h + pad * 2) * dpr);
        const ctx = c.getContext("2d")!;
        ctx.scale(dpr, dpr);
        ctx.font = font;
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = "#000";
        ctx.fillText(WORD[i], pad, pad + (h - (asc + desc)) / 2 + asc);
        const url = `url(${c.toDataURL()})`;
        mk.style.webkitMaskImage = url;
        mk.style.maskImage = url;
      });
      el.style.setProperty("--W", `${W + pad * 2}px`);
      setMasked(true);
    };
    document.fonts?.ready.then(draw);
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    return () => { gone = true; ro.disconnect(); };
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
    <span className="mlB" aria-hidden="true">
      <style>{css}</style>
      <span ref={root} className={`ml${seen || still ? " on" : ""}${filled ? " filled" : ""}${masked ? " masked" : ""}`}>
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
                <span ref={(e) => { masks.current[i] = e; }} className="ml-m">
                  <span className="ml-r"><span className="ml-s" /></span>
                </span>
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

export default function WallMagneticB() {
  return <BuiltWallTop sub="What once took weeks, now built with AI in hours." mark={(s) => <Magnetic {...s} />} />;
}
