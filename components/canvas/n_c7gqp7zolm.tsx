"use client";

import EmberRise, { FooterContent } from "@/components/originkit/ui/ember-rise/ember-rise";
import AsciiFlame from "@/components/originkit/ui/ascii-flame";

// Footer E · glow + ASCII flame: the rising glow that follows the cursor, with a wall of ASCII fire
// behind it that only shows along the glow's rim, so where the light meets the black it flickers
// into characters.
export default function FooterGlowAscii() {
  return (
    <footer className="ks" style={{ padding: 0 }}>
      <EmberRise
        texture={
          <AsciiFlame
            intensity={100}
            decay={2}
            turbulence={36}
            windForce={10}
            sparks
            embers
            charset="classic"
            palette="custom"
            shades={["#3a0c03", "#7c2105", "#b93608", "#fd5a1e", "#ff8b18", "#ffb36b", "#ffe2bf"]}
            sparkColor="#FFB36B"
            backgroundColor="#000000"
          />
        }
      >
        <FooterContent />
      </EmberRise>
    </footer>
  );
}
