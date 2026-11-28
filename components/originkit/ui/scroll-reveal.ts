"use client";

import { useEffect, type RefObject } from "react";

// Writes the element's reveal progress (0 → 1) to its --p as the visitor scrolls: 0 when its top
// reaches `start` (a share of the screen's height from the top), 1 when its bottom reaches `end`.
// Children read --p in CSS (each word or letter compares it with its own --t), so nothing re-renders.
// Where the page can't scroll (a canvas frame, a very short page) it plays 0 → 1 on a timer once seen.
export function useScrollReveal(
  ref: RefObject<HTMLElement | null>,
  { start = 0.88, end = 0.45, autoplay = 5200 }: { start?: number; end?: number; autoplay?: number } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = (p: number) => el.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(4));
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { set(1); return; }

    let raf = 0;
    let io: IntersectionObserver | null = null;
    const root = document.scrollingElement || document.documentElement;
    const canScroll = root.scrollHeight > window.innerHeight + 80;

    if (!canScroll) {
      set(0);
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io?.disconnect();
        let t0 = 0;
        const tick = (t: number) => {
          if (!t0) t0 = t;
          const p = (t - t0) / autoplay;
          set(p);
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }, { threshold: 0.2 });
      io.observe(el);
      return () => { io?.disconnect(); cancelAnimationFrame(raf); };
    }

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const a = vh * start, b = vh * end;
      // The scroll positions where it starts and ends; when the page runs out before the end
      // (the element sits near the bottom), it finishes at the bottom instead.
      const y = window.scrollY;
      const s0 = r.top + y - a;
      const s1 = Math.min(s0 + r.height + a - b, root.scrollHeight - vh);
      set(s1 <= s0 ? 1 : (y - s0) / (s1 - s0));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    // only listens while the element is near the screen; one last update as it leaves settles it at 0 or 1
    let listening = false;
    const listen = (yes: boolean) => {
      if (yes === listening) return;
      listening = yes;
      if (yes) {
        window.addEventListener("scroll", on, { passive: true });
        window.addEventListener("resize", on);
      } else {
        window.removeEventListener("scroll", on);
        window.removeEventListener("resize", on);
      }
      on();
    };
    const near = new IntersectionObserver(([e]) => listen(e.isIntersecting), { rootMargin: "50% 0px" });
    near.observe(el);
    return () => {
      near.disconnect();
      listen(false);
      cancelAnimationFrame(raf);
    };
  }, [ref, start, end, autoplay]);
}
