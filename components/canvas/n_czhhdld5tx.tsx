"use client";

import BuiltWallTop from "@/components/originkit/ui/built-wall/BuiltWallTop";
import ShaderWord from "@/components/originkit/ui/built-wall/ShaderWord";
import LightBloom from "@/components/originkit/ui/light-bloom";

// Option B4 · Light shafts. "OriginKit" filled with the Light Bloom shader: shafts of amber light
// rise through the letters from below and drift sideways, like light through a window.

export default function WallLightShafts() {
  return (
    <BuiltWallTop
      mark={({ live, seen }) => (
        <ShaderWord text="OriginKit" live={live} seen={seen}>
          <LightBloom
            variant="shafts"
            direction="bottom"
            background="#c8490d"
            baseColor="#fd5a1e"
            accentColor="#ffe0b8"
            speed={60}
            hover={0}
            light={{ rise: 90, spread: 85 }}
            shafts={{ count: 13, amount: 80, drift: 55 }}
            finish={{ grain: 6, vignette: 0 }}
          />
        </ShaderWord>
      )}
    />
  );
}
