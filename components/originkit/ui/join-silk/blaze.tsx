"use client";

import { useEffect, useRef, useState } from "react";
import DappleGradient from "@/components/originkit/ui/dapple-gradient";

// Join's background, the same: OriginKit's dappled light, orange and peach drifting over deep
// ink, with its own grain; the cursor pulls light through it. The page runs many WebGL
// backgrounds, more than a browser keeps alive at once, so it's only mounted while the section
// is near the screen and gives its context back when the visitor scrolls away.
export default function SilkBlaze() {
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
    <div className="sk-blaze" ref={ref}>
      {live && (
        <DappleGradient
          background="#0e0e0f"
          halo="#fd5a1e"
          light="#ffad2f"
          speed={8}
          look={{ glow: 0.9, grain: 0.6, contrast: 1, softness: 1 }}
          dapples={{ spotSize: 10, density: 0.75, smallSpots: 0.45, stretch: 3 }}
          advanced={{ ambient: 0.36, cluster: 0.55, balance: 0.4 }}
          style={{ position: "absolute", inset: 0, minWidth: 0, minHeight: 0, aspectRatio: "auto" }}
        />
      )}
    </div>
  );
}
