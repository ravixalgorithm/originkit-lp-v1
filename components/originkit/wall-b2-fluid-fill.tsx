"use client";

import BuiltWallTop from "@/components/originkit/ui/built-wall/BuiltWallTop";
import ShaderWord from "@/components/originkit/ui/built-wall/ShaderWord";
import FluidField from "@/components/originkit/ui/fluid-field";

// Option B2 · Fluid fill. "OriginKit" is a window onto the Fluid Field shader in ember and amber:
// a slow wavefront of orange light keeps rolling through the letters.

export default function WallFluidFill() {
  return (
    <BuiltWallTop
      mark={({ live, seen }) => (
        <ShaderWord text="OriginKit" live={live} seen={seen}>
          <FluidField
            background="#d24a0e"
            baseColor="#ff7a2e"
            accentColor="#ffe6c4"
            speed={42}
            hover={0}
            flow={{ scale: 70, warp: 110, beam: 150, glow: 300 }}
          />
        </ShaderWord>
      )}
    />
  );
}
