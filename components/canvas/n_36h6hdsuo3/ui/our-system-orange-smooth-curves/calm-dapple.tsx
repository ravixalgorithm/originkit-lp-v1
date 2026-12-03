"use client";

import { useEffect, useRef, useState } from "react";
import DappleGradient from "@/components/originkit/ui/dapple-gradient";

// The closing banner's dappled light, calmer: fewer, smaller patches, more warm dark between
// them, a slower drift and less yellow. Mounted only while near the screen.
export default function CalmDapple() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const motion = (window as any).originkitMotion;
    if (motion?.watch) {
      const stop = motion.watch(el, ({ active }: { active: boolean }) => setLive(active));
      return () => stop?.();
    }
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="osc-calm" ref={ref}>
      {live && (
        <DappleGradient
          background="#0c0a09"
          halo="#fd5a1e"
          light="#f27a2c"
          speed={3}
          look={{ glow: 0.6, grain: 0, contrast: 1, softness: 1 }}
          pointer={{ cursor: false, strength: 0 }}
          dapples={{ spotSize: 7, density: 0.4, smallSpots: 0.2, stretch: 3 }}
          advanced={{ ambient: 0.18, cluster: 0.4, balance: 0.25, follow: 0 }}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0, aspectRatio: "auto" }}
        />
      )}
    </div>
  );
}
