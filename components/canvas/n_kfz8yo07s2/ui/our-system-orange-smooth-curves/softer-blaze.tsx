"use client";

import { useEffect, useRef, useState } from "react";
import DappleGradient from "@/components/originkit/ui/dapple-gradient";

// The systems map's dappled light, the same colours, thinned out: fewer, dimmer patches so
// more of the deep ink shows between the orange.
export default function SofterBlaze() {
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
    <div className="sk-blaze" ref={ref} style={{ position: "absolute", inset: 0 }}>
      {live && (
        <DappleGradient
          background="#0e0e0f"
          halo="#fd5a1e"
          light="#ffad2f"
          speed={8}
          look={{ glow: 0.9, grain: 0, contrast: 1, softness: 1 }}
          pointer={{ cursor: false, strength: 0 }}
          dapples={{ spotSize: 10, density: 0.55, smallSpots: 0.45, stretch: 3 }}
          advanced={{ ambient: 0.26, cluster: 0.55, balance: 0.4, follow: 0 }}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0, aspectRatio: "auto" }}
        />
      )}
    </div>
  );
}
