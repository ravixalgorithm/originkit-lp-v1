"use client";

import { useEffect, useRef } from "react";
import BuiltWallTop from "@/components/originkit/ui/built-wall/BuiltWallTop";
import { createFire, type Fire } from "./n_chag6ggrc9/fire";

// Option C · Magnetic letters, with a fire inside them. One fluid simulation burns across the
// whole word (see fire.ts) and each letter shows its own slice of it, cut to its shape, so the
// flames run on from letter to letter and each letter takes its piece with it when it moves.
// Motion: the letters fly in from a scatter (turned, shrunk, blurred) and land in a stagger. Then
// the nearest ones lean toward the cursor in 3D, lift, swell and glow brighter, and the cursor
// pushes the flames about. A click spins a letter right round and flares it, and when nobody's
// touching it a slow wave rolls through the word.

const WORD = "OriginKit";
const PAD = 0.22; // room around each glyph, in em, for the g's tail and the glow
const SIDE = 0.04; // the word's own side padding, in em

// fixed scatter per letter (no randomness at render, so server and client agree)
const scatter = (i: number) => {
  const r = (n: number) => { const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
  return { x: (r(1) - 0.5) * 3.2, y: (r(2) - 0.5) * 2.2 + 0.6, rot: (r(3) - 0.5) * 120, s: 0.35 + r(4) * 0.3 };
};

const css = `
.mlf-glow{display:inline-block;filter:drop-shadow(0 0 42px rgba(253,90,30,.28))}
.mlf{display:inline-flex;perspective:900px;padding:0 ${SIDE}em;cursor:default;user-select:none;-webkit-user-select:none}
.mlf-o{display:inline-block;transform-style:preserve-3d;
  transform:translate(calc(var(--sx) * 1em),calc(var(--sy) * 1em)) rotate(var(--sr)) scale(var(--ss));opacity:0;filter:blur(14px);
  transition:transform 1.5s cubic-bezier(.2,1.25,.3,1) var(--d),opacity .7s ease var(--d),filter 1s ease var(--d)}
.mlf.on .mlf-o{transform:none;opacity:1;filter:none}
.mlf-w{display:inline-block;transform-style:preserve-3d}
.mlf.wave .mlf-w{animation:mlf-wave 1.3s cubic-bezier(.45,0,.2,1) calc(var(--i) * 70ms) both}
.mlf-o.spin{animation:mlf-spin .9s cubic-bezier(.3,1.4,.4,1)}
.mlf-i{position:relative;display:inline-block;will-change:transform;transform-origin:50% 70%}
/* the letter keeps its place as real text; the fire is drawn over it */
.mlf-t{color:transparent}
.mlf-c{position:absolute;left:-${PAD}em;top:-${PAD}em;width:calc(100% + ${PAD * 2}em);height:calc(100% + ${PAD * 2}em);pointer-events:none}
/* without the fire, the letters carry its colours, flat: pale at the base, ember at the tips */
.mlf:not([data-drawn]) .mlf-t{background:linear-gradient(0deg,#ffedb3 20%,#ffb538 36%,#ff7817 54%,#ed450d 70%,#c42b0b 84%);-webkit-background-clip:text;background-clip:text}
@keyframes mlf-wave{0%,100%{transform:none}40%{transform:translateY(-.14em) rotateX(-38deg) scale(1.04)}70%{transform:translateY(.02em) rotateX(8deg)}}
@keyframes mlf-spin{from{transform:rotateY(0)}to{transform:rotateY(360deg)}}
@media (prefers-reduced-motion:reduce){.mlf-o{transition:none;transform:none;opacity:1;filter:none}}
`;

function Magnetic({ live, seen, still }: { live: boolean; seen: boolean; still: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  const outs = useRef<(HTMLSpanElement | null)[]>([]);
  const ins = useRef<(HTMLSpanElement | null)[]>([]);
  const cvs = useRef<(HTMLCanvasElement | null)[]>([]);
  const fire = useRef<Fire | null>(null);
  const burn = useRef<(dt: number) => void>(() => {});
  const stir = useRef<(x: number, y: number) => void>(() => {});

  // the fire: one simulation the size of the word; each letter copies its own slice
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const f = createFire();
    if (!f) return;
    fire.current = f;

    let layout: { dpr: number; fs: number; pad: number; font: string; base: number; full: number; letters: { x: number; w: number }[] } | null = null;

    const measure = () => {
      const fs = parseFloat(getComputedStyle(el).fontSize) || 120;
      const first = ins.current[0];
      if (!first || first.offsetWidth < 1) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const pad = fs * PAD;
      const cs = getComputedStyle(first);
      const font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      const x0 = outs.current[0]?.offsetLeft || 0; // offsets are from a shared parent; measure from the first letter
      const letters = outs.current.map((o, i) => ({ x: o ? o.offsetLeft - x0 : 0, w: ins.current[i]?.offsetWidth || 0 }));
      const H = first.offsetHeight;
      const W = letters.reduce((m, l) => Math.max(m, l.x + l.w), 0);
      // the baseline inside each letter, as the browser lays the text out
      const c2 = document.createElement("canvas").getContext("2d");
      if (!c2) return;
      c2.font = font;
      const m = c2.measureText(WORD);
      const asc = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent;
      const desc = m.fontBoundingBoxDescent ?? m.actualBoundingBoxDescent;
      const base = (H - (asc + desc)) / 2 + asc;
      const full = H + pad * 2;
      cvs.current.forEach((c, i) => {
        if (!c) return;
        c.width = Math.round((letters[i].w + pad * 2) * dpr);
        c.height = Math.round(full * dpr);
      });
      f.shape(Math.round((W + pad * 2) * dpr), Math.round(full * dpr), {
        aspect: (W + pad * 2) / full,
        base: 1 - (pad + base) / full,
        top: 1 - (pad + base - m.actualBoundingBoxAscent) / full,
        letters: letters.map((l) => [(l.x + pad) / full, (l.x + l.w + pad) / full]),
      });
      layout = { dpr, fs, pad, font, base, full, letters };
    };

    const paint = () => {
      if (!layout || f.lost()) return;
      f.draw();
      const { dpr, pad, font, base, letters } = layout;
      cvs.current.forEach((c, i) => {
        const ctx = c?.getContext("2d");
        if (!c || !ctx) return;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalCompositeOperation = "copy";
        ctx.drawImage(f.canvas, Math.round(letters[i].x * dpr), 0, c.width, c.height, 0, 0, c.width, c.height);
        ctx.globalCompositeOperation = "destination-in";
        ctx.scale(dpr, dpr);
        ctx.font = font;
        ctx.textBaseline = "alphabetic";
        ctx.fillText(WORD[i], pad, pad + base);
      });
      el.dataset.drawn = "";
    };

    burn.current = (dt) => { if (layout && !f.lost() && f.advance(dt)) paint(); };
    stir.current = (x, y) => {
      if (!layout) return;
      const b = el.getBoundingClientRect();
      f.stir((x - b.left - layout.fs * SIDE + layout.pad) / layout.full, 1 - (y - b.top + layout.pad) / layout.full);
    };

    // already burning when first drawn, and that same picture is the still one for reduced motion
    let gone = false;
    const redo = () => { if (gone || f.lost()) return; measure(); paint(); };
    document.fonts?.ready.then(redo);
    const ro = new ResizeObserver(redo);
    ro.observe(el);
    return () => {
      gone = true;
      ro.disconnect();
      burn.current = () => {};
      stir.current = () => {};
      fire.current = null;
      f.dispose();
    };
  }, []);

  // one loop, only while on screen: the fire burns, and the letters answer the cursor
  useEffect(() => {
    const el = root.current;
    if (!el || !live) return;
    const host = el.closest("section") ?? el;
    const n = WORD.length;
    const cur = Array.from({ length: n }, () => ({ x: 0, y: 0, rx: 0, ry: 0, s: 1, h: 0 }));
    let px = -1e4, py = -1e4, inside = false, raf = 0, lastTouch = performance.now();
    let last = performance.now();

    const move = (e: Event) => {
      const p = e as PointerEvent;
      px = p.clientX; py = p.clientY; inside = true; lastTouch = performance.now();
    };
    const leave = () => { inside = false; fire.current?.rest(); };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);

    const tick = (now: number) => {
      const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      if (inside) stir.current(px, py);
      burn.current(dt);

      const fs = parseFloat(getComputedStyle(el).fontSize) || 120;
      const R = fs * 1.5;
      for (let i = 0; i < n; i++) {
        const o = outs.current[i], inner = ins.current[i];
        if (!o || !inner) continue;
        let t = { x: 0, y: 0, rx: 0, ry: 0, s: 1, h: 0 };
        if (inside) {
          const b = o.getBoundingClientRect();
          const dx = px - (b.left + b.width / 2), dy = py - (b.top + b.height / 2);
          let f = Math.max(0, 1 - Math.hypot(dx, dy) / R);
          f = f * f * (3 - 2 * f);
          const cx = Math.max(-1, Math.min(1, dx / R)), cy = Math.max(-1, Math.min(1, dy / R));
          t = { x: dx * 0.05 * f, y: dy * 0.08 * f - fs * 0.09 * f, rx: -cy * 30 * f, ry: cx * 30 * f, s: 1 + 0.08 * f, h: f };
        }
        const c = cur[i];
        const k = 0.14;
        c.x += (t.x - c.x) * k; c.y += (t.y - c.y) * k; c.rx += (t.rx - c.rx) * k;
        c.ry += (t.ry - c.ry) * k; c.s += (t.s - c.s) * k; c.h += (t.h - c.h) * 0.1;
        inner.style.transform = `translate3d(${c.x.toFixed(2)}px,${c.y.toFixed(2)}px,${(c.h * 60).toFixed(1)}px) rotateX(${c.rx.toFixed(2)}deg) rotateY(${c.ry.toFixed(2)}deg) scale(${c.s.toFixed(3)})`;
        // nearer the cursor, the letter's fire glows; its own heat does most of the brightening
        inner.style.filter = c.h > 0.02
          ? `brightness(${(1 + c.h * 0.12).toFixed(3)}) drop-shadow(0 0 ${(c.h * 36).toFixed(0)}px rgba(255,122,46,${(c.h * 0.6).toFixed(2)}))`
          : "";
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // the idle wave, only when nobody has touched the word for a while
    const wave = window.setInterval(() => {
      if (inside || performance.now() - lastTouch < 3000) return;
      el.classList.remove("wave");
      void el.offsetWidth;
      el.classList.add("wave");
    }, 5200);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(wave);
      fire.current?.rest();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [live]);

  const spin = (i: number) => {
    const o = outs.current[i];
    if (!o || still) return;
    fire.current?.flare(i);
    o.classList.remove("spin");
    void o.offsetWidth;
    o.classList.add("spin");
  };

  return (
    <span className="mlf-glow" aria-hidden="true">
      <style>{css}</style>
      <span ref={root} className={`mlf${seen || still ? " on" : ""}`}>
        {WORD.split("").map((ch, i) => {
          const s = scatter(i);
          return (
            <span
              key={i}
              ref={(e) => { outs.current[i] = e; }}
              className="mlf-o"
              onClick={() => spin(i)}
              onAnimationEnd={(e) => { if (e.target === e.currentTarget) e.currentTarget.classList.remove("spin"); }}
              style={{ ["--sx" as any]: s.x, ["--sy" as any]: s.y, ["--sr" as any]: `${s.rot}deg`, ["--ss" as any]: s.s, ["--d" as any]: `${0.15 + i * 0.07}s`, ["--i" as any]: i }}
            >
              <span className="mlf-w">
                <span ref={(e) => { ins.current[i] = e; }} className="mlf-i">
                  <span className="mlf-t">{ch}</span>
                  <canvas ref={(e) => { cvs.current[i] = e; }} className="mlf-c" />
                </span>
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

export default function WallMagnetic() {
  return <BuiltWallTop rows={3} sub="What once took weeks, now built with AI in hours." mark={(s) => <Magnetic {...s} />} />;
}
