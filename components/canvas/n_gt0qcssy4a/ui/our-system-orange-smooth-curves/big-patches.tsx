"use client";

import { useEffect, useRef, useState } from "react";
import DappleGradient from "@/components/originkit/ui/dapple-gradient";

// The systems map's dappled light, the same colours and look, with bigger patches: larger
// spots, fewer small ones and less stretch, so the light pools in big soft shapes.
export default function BigPatches() {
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
          dapples={{ spotSize: 14, density: 0.75, smallSpots: 0.2, stretch: 2 }}
          advanced={{ ambient: 0.36, cluster: 0.55, balance: 0.4, follow: 0 }}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0, aspectRatio: "auto" }}
        />
      )}
    </div>
  );
}
