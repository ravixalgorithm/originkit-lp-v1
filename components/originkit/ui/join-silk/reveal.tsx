"use client";

import { useEffect, useRef } from "react";

// Opens the silk as a circle from its centre while the section rises into view, the same way
// Join's banner opens: closed when its top is near the bottom of the screen, fully open by the
// time it reaches the upper third. Reduced motion shows it open.
export default function SilkReveal({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = (p: number) => {
      const r = Math.hypot(el.offsetWidth / 2, el.offsetHeight / 2) * p;
      el.style.setProperty("--sk-r", `${p >= 1 ? r + 2 : r}px`);
      el.style.setProperty("--sk-p", String(p));
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { set(1); return; }
    // the stylesheet's scroll-driven animation opens it where the browser supports one
    if (CSS.supports?.("animation-timeline: view()")) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const t = Math.min(1, Math.max(0, (vh * 0.9 - top) / (vh * 0.65)));
      // ease out, so it opens quickly and settles
      set(1 - Math.pow(1 - t, 2.2));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    // only listens while the section is near the screen
    let on = false;
    const listen = (yes: boolean) => {
      if (yes === on) return;
      on = yes;
      if (yes) {
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        onScroll();
      } else {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        update();
      }
    };
    const io = new IntersectionObserver(([e]) => listen(e.isIntersecting), { rootMargin: "200px 0px" });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      listen(false);
    };
  }, []);

  return <div className={className} ref={ref} aria-hidden="true">{children}</div>;
}
