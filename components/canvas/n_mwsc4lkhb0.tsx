"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import TagStage, { pillCss, TAG, watchMotion } from "@/components/originkit/ui/hero-tag/stage";

// Hero tag B · ember fuse: the dot lights a fuse. A spark burns along the pill's bottom edge under
// the words, each letter warming to amber and lifting as it passes, throwing small embers up; it
// rounds the far end, runs back along the top, and the dot flares as it arrives. A short rest, again.
const css = `
${pillCss}
.tb{border:1px solid rgba(255,255,255,.12)}
.tb canvas{position:absolute;left:-30px;top:-40px;pointer-events:none}
.tb .tg-l{--h:0;color:color-mix(in srgb,#ffcf8a calc(var(--h) * 100%),#fff);transform:translateY(calc(var(--h) * -2.5px));
  text-shadow:0 0 calc(var(--h) * 10px) rgba(253,90,30,calc(var(--h) * .9))}
.tb .tg-dot{--f:0;transform:scale(calc(1 + var(--f) * .7));box-shadow:0 0 0 calc(3px + var(--f) * 3px) rgba(255,207,138,calc(.22 + var(--f) * .3)),0 0 calc(10px + var(--f) * 14px) #ffcf8a}
`;

const PAD_X = 30, PAD_Y = 40;
const CYCLE = 4.6, RUN = 3.1;

export default function Design() {
  const pill = useRef<HTMLSpanElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = pill.current, c = cvs.current;
    if (!el || !c) return;
    const ctx = c.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, R = 0, L = 0, dpr = 1, cx: number[] = [];
    const size = () => {
      W = el.offsetWidth; H = el.offsetHeight; R = H / 2;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = (W + PAD_X * 2) * dpr; c.height = (H + PAD_Y * 2) * dpr;
      c.style.width = `${W + PAD_X * 2}px`; c.style.height = `${H + PAD_Y * 2}px`;
      L = 2 * (W - 2 * R) + 2 * Math.PI * R;
      const er = el.getBoundingClientRect();
      cx = letters.current.map((s) => { if (!s) return -99; const r = s.getBoundingClientRect(); return r.left + r.width / 2 - er.left; });
    };
    // a point along the outline, from the left middle: bottom edge first, then the top back
    const at = (s: number) => {
      const arc = Math.PI * R / 2, flat = W - 2 * R;
      s = ((s % L) + L) % L;
      if (s < arc) { const a = Math.PI - s / R; return { x: R + R * Math.cos(a), y: R + R * Math.sin(a) * -1 * -1 }; }
      s -= arc;
      if (s < flat) return { x: R + s, y: H };
      s -= flat;
      if (s < Math.PI * R) { const a = Math.PI / 2 - s / R; return { x: W - R + R * Math.cos(a), y: R + R * Math.sin(a) }; }
      s -= Math.PI * R;
      if (s < flat) return { x: W - R - s, y: 0 };
      s -= flat;
      const a = -Math.PI / 2 - s / R; return { x: R + R * Math.cos(a), y: R + R * Math.sin(a) };
    };
    type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; s: number };
    let parts: P[] = [];
    let raf = 0, t0 = 0, last = 0, running = false, low = false;
    size();
    const ro = new ResizeObserver(size); ro.observe(el);

    const frame = (now: number) => {
      if (!t0) { t0 = now; last = now; }
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      const t = ((now - t0) / 1000) % CYCLE;
      const on = t < RUN;
      const e = on ? t / RUN : 1;
      const k = e < .5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2; // ease in-out
      const s = k * L;
      const p = at(s);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W + PAD_X * 2, H + PAD_Y * 2);
      ctx.translate(PAD_X, PAD_Y);
      if (on) {
        // the burnt trail behind the spark, fading back toward the dot
        const tail = Math.min(s, 120);
        for (let i = 0; i < 40; i++) {
          const a = at(s - (tail * i) / 40), b = at(s - (tail * (i + 1)) / 40);
          const f = 1 - i / 40;
          ctx.strokeStyle = `rgba(${253},${Math.round(90 + 120 * f)},${Math.round(30 + 110 * f)},${f * f * .95})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        // the spark
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 10);
        g.addColorStop(0, "rgba(255,246,228,1)"); g.addColorStop(.3, "rgba(255,190,110,.85)"); g.addColorStop(1, "rgba(253,90,30,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, 10, 0, Math.PI * 2); ctx.fill();
        // embers thrown off it
        const n = low ? 1 : 3;
        for (let i = 0; i < n; i++) if (Math.random() < .7) parts.push({ x: p.x, y: p.y, vx: (Math.random() - .5) * 40, vy: -30 - Math.random() * 60, life: 0, max: .5 + Math.random() * .6, s: .6 + Math.random() * 1.2 });
      }
      parts = parts.filter((q) => (q.life += dt) < q.max);
      for (const q of parts) {
        q.vy += 70 * dt; q.vx *= .98; q.x += q.vx * dt; q.y += q.vy * dt;
        const f = 1 - q.life / q.max;
        ctx.fillStyle = `rgba(255,${Math.round(150 + 90 * f)},${Math.round(80 + 100 * f)},${f})`;
        ctx.beginPath(); ctx.arc(q.x, q.y, q.s * f + .3, 0, Math.PI * 2); ctx.fill();
      }
      // letters warm and lift as the spark passes under them (bottom edge only)
      const under = on && p.y > H - 1;
      letters.current.forEach((sp, i) => {
        if (!sp) return;
        const d = (cx[i] - p.x) / 16;
        const prev = parseFloat(sp.style.getPropertyValue("--h") || "0");
        const target = under ? Math.exp(-d * d) : 0;
        const h = Math.max(target, prev * Math.exp(-dt * 3.2));
        sp.style.setProperty("--h", h.toFixed(3));
      });
      // the dot flares when the spark leaves it and when it comes home
      const f = on ? Math.max(Math.exp(-Math.pow(t / .18, 2)), Math.exp(-Math.pow((RUN - t) / .2, 2))) : Math.exp(-(t - RUN) * 5);
      dot.current?.style.setProperty("--f", f.toFixed(3));
      if (running) raf = requestAnimationFrame(frame);
    };
    const start = () => { if (running || still) return; running = true; last = 0; raf = requestAnimationFrame(frame); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const unwatch = watchMotion(el, (active, isLow) => { low = isLow; if (active) start(); else stop(); });
    return () => { stop(); unwatch?.(); ro.disconnect(); };
  }, []);

  return (
    <TagStage caption="B · ember fuse">
      <style>{css}</style>
      <span ref={pill} className="tg tb">
        <canvas ref={cvs} aria-hidden="true" />
        <span ref={dot} className="tg-dot" />
        <span aria-label={TAG}>
          {TAG.split("").map((ch, i) => (
            <span key={i} ref={(e) => { letters.current[i] = e; }} className="tg-l" aria-hidden="true" style={{ "--h": 0 } as CSSProperties}>{ch}</span>
          ))}
        </span>
      </span>
    </TagStage>
  );
}
