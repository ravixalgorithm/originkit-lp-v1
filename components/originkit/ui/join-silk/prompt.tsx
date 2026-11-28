"use client";

import { useEffect, useRef, useState } from "react";

const PROMPTS = [
  "A quiet page for my invoicing tool",
  "A launch page for my habit tracker",
  "A home for my small design studio",
];

// Types each prompt out, holds it, then moves to the next. Runs only while it's on screen
// (the page's motion gate), and holds still for reduced motion.
export default function SilkPrompt() {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(PROMPTS[0]);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let p = 0, c = 0, phase: "type" | "hold" = "hold";
    const tick = () => {
      const full = PROMPTS[p];
      if (phase === "type") {
        c++; setText(full.slice(0, c));
        if (c >= full.length) phase = "hold";
        timer = setTimeout(tick, c >= full.length ? 2400 : 45);
      } else {
        p = (p + 1) % PROMPTS.length; c = 0; phase = "type";
        timer = setTimeout(tick, 200);
      }
    };
    const start = () => { if (!timer) timer = setTimeout(tick, 1600); };
    const stop = () => { clearTimeout(timer); timer = undefined; };
    const motion = (window as any).originkitMotion;
    const unwatch = motion?.watch(el, ({ active }: { active: boolean }) => (active ? start() : stop()));
    if (!motion) start();
    return () => { stop(); unwatch?.(); };
  }, []);

  return <span className="sk-say" ref={ref}>{text}<b /></span>;
}
