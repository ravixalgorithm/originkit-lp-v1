"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import DappleGradient from "@/components/originkit/ui/dapple-gradient";

// The systems map's dappled light, the same colours, drifting slower with a softer, fuller glow.
export default function SlowBlaze() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const home3 = true;
  const grain = home3 ? 0 : 0.6;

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
    <div className="sk-blaze" ref={ref}>
      {live && (
        <DappleGradient
          background="#0e0e0f"
          halo="#fd5a1e"
          light="#ffad2f"
          speed={4}
          look={{ glow: 1.2, grain, contrast: 1, softness: 1.4 }}
          pointer={{ cursor: false, strength: 0 }}
          dapples={{ spotSize: 10, density: 0.75, smallSpots: 0.45, stretch: 3 }}
          advanced={{ ambient: 0.36, cluster: 0.55, balance: 0.4, follow: 0 }}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0, aspectRatio: "auto" }}
        />
      )}
    </div>
  );
}
