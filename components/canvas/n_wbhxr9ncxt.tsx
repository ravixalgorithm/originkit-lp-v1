"use client";

import BuiltWallTop from "@/components/originkit/ui/built-wall/BuiltWallTop";
import ShaderWord from "@/components/originkit/ui/built-wall/ShaderWord";
import DappleGradient from "@/components/originkit/ui/dapple-gradient";

// Option B3 · Dapple fill. "OriginKit" filled with the Dapple Gradient shader: warm spots of light,
// like sun through leaves, drift slowly across deep orange letters.

export default function WallDappleFill() {
  return (
    <BuiltWallTop
      mark={({ live, seen }) => (
        <ShaderWord text="OriginKit" live={live} seen={seen}>
          <DappleGradient
            background="#d9520f"
            light="#fff6e6"
            halo="#ffb066"
            speed={7}
            fadeIn={0}
            dapples={{ density: 1, stretch: 3, spotSize: 4, smallSpots: 0.8 }}
            look={{ glow: 1.6, grain: 0.08, contrast: 1.2, softness: 0.9 }}
            pointer={{ cursor: false, strength: 0, reach: 0, trail: 0 }}
            advanced={{ ambient: 0.75, balance: 0 }}
          />
        </ShaderWord>
      )}
    />
  );
}
