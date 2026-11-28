"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// A word filled with a live shader: the word is laid out as real letters, drawn once into a
// mask in its own font (letter by letter, at each letter's own spot), and the shader (children)
// shows only through the letters.
// Entrance: a blurred fade that opens from the centre of the word out to both ends. It starts
// only once the shader is running, so the fill seen while it appears is the same live fill it
// keeps afterwards. The still gradient (in the shader's own colours) shows only without motion.

const css = `
@property --sw-r{syntax:"<percentage>";inherits:false;initial-value:0%}
.sw{position:relative;display:inline-block;filter:drop-shadow(0 0 42px rgba(253,90,30,.28))}
.sw-in{--sw-r:0%;position:relative;display:inline-block;opacity:0;filter:blur(20px);
  -webkit-mask-image:linear-gradient(90deg,transparent calc(50% - var(--sw-r)),#000 calc(50% - var(--sw-r) + 16%),#000 calc(50% + var(--sw-r) - 16%),transparent calc(50% + var(--sw-r)));
  mask-image:linear-gradient(90deg,transparent calc(50% - var(--sw-r)),#000 calc(50% - var(--sw-r) + 16%),#000 calc(50% + var(--sw-r) - 16%),transparent calc(50% + var(--sw-r)));
  transition:--sw-r 2s cubic-bezier(.22,1,.36,1),opacity 1.2s ease,filter 1.8s cubic-bezier(.22,1,.36,1)}
.sw.on .sw-in{--sw-r:85%;opacity:1;filter:blur(0)}
.sw.done .sw-in{-webkit-mask-image:none;mask-image:none;filter:none}
/* room above and below for the letters' ascenders and descenders (the g), with no change to the layout */
.sw-txt{display:inline-block;padding:.16em .06em;margin:-.16em 0;white-space:nowrap;
  background:linear-gradient(100deg,#d24a0e,#ff7a2e 35%,#ffb27a 55%,#ff7a2e 75%,#d24a0e);
  -webkit-background-clip:text;background-clip:text;color:transparent}
.sw.ready .sw-txt{opacity:0}
.sw-l{display:inline-block}
.sw-fill{position:absolute;inset:-.16em 0}
.sw-fill > *{position:absolute!important;inset:0!important;min-width:0!important;min-height:0!important;width:100%!important;height:100%!important}
@media (prefers-reduced-motion:reduce){.sw-in{transition:opacity .6s ease;filter:none;-webkit-mask-image:none;mask-image:none}}
`;

export default function ShaderWord({ text, live, seen, children }: { text: string; live: boolean; seen: boolean; children: ReactNode }) {
  const txt = useRef<HTMLSpanElement>(null);
  const [mask, setMask] = useState<string | null>(null);
  const [on, setOn] = useState(false);
  const [done, setDone] = useState(false);
  const chars = Array.from(text);

  // measure each letter's spot, then draw the mask
  useEffect(() => {
    const el = txt.current;
    if (!el) return;
    let gone = false;
    const draw = () => {
      if (gone) return;
      const W = el.offsetWidth, H = el.offsetHeight;
      if (W < 2) return;
      const cs = getComputedStyle(el);
      const padT = parseFloat(cs.paddingTop) || 0, padB = parseFloat(cs.paddingBottom) || 0;
      const letters = Array.from(el.querySelectorAll<HTMLElement>(".sw-l"));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const c = document.createElement("canvas");
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      const ctx = c.getContext("2d");
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      const m = ctx.measureText(text);
      const asc = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent;
      const desc = m.fontBoundingBoxDescent ?? m.actualBoundingBoxDescent;
      const lineH = H - padT - padB;
      const base = padT + (lineH - (asc + desc)) / 2 + asc;
      ctx.fillStyle = "#000";
      letters.forEach((l) => ctx.fillText(l.textContent || "", l.offsetLeft - el.offsetLeft, base));
      setMask(c.toDataURL());
    };
    document.fonts?.ready.then(draw);
    const ro = new ResizeObserver(() => draw());
    ro.observe(el);
    return () => { gone = true; ro.disconnect(); };
  }, [text]);

  // once the shader has started it stays mounted (it pauses itself off screen), so scrolling
  // away and back never swaps the live fill for the still gradient
  const [started, setStarted] = useState(false);
  useEffect(() => { if (live && mask) setStarted(true); }, [live, mask]);
  const ready = started && !!mask;

  // appear once the shader has had a moment to draw; without motion, appear after a short wait
  useEffect(() => {
    if (!seen || on) return;
    const t = window.setTimeout(() => setOn(true), ready ? 300 : 2500);
    return () => clearTimeout(t);
  }, [seen, ready, on]);

  // once it has opened fully, drop the reveal mask so nothing clips the word
  useEffect(() => {
    if (!on) return;
    const t = window.setTimeout(() => setDone(true), 2200);
    return () => clearTimeout(t);
  }, [on]);

  const maskStyle = mask
    ? { WebkitMaskImage: `url(${mask})`, maskImage: `url(${mask})`, WebkitMaskSize: "100% 100%", maskSize: "100% 100%", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat" }
    : {};

  return (
    <span className={`sw${on ? " on" : ""}${done ? " done" : ""}${ready ? " ready" : ""}`} aria-hidden="true">
      <style>{css}</style>
      <span className="sw-in">
        <span ref={txt} className="sw-txt">
          {chars.map((ch, i) => <span key={i} className="sw-l">{ch}</span>)}
        </span>
        {ready && <span className="sw-fill" style={maskStyle as any}>{children}</span>}
      </span>
    </span>
  );
}
