"use client";

import EmberRise, { FooterContent } from "@/components/originkit/ui/ember-rise/ember-rise";
import DitherEffect from "@/components/originkit/ui/dither-effect";

// Footer F · glow + dither: the rising glow that follows the cursor, with a slowly drifting
// ordered-dither field in the OriginKit oranges that only shows along the glow's rim, so the light
// breaks into a pixel pattern where it meets the black.
export default function FooterGlowDither() {
  return (
    <footer className="ks" style={{ padding: 0 }}>
      <EmberRise
        texture={
          <DitherEffect
            background="#000000"
            colors={["#5f1405", "#fd5a1e", "#ffb36b"]}
            size={24}
            density={78}
            speed={22}
            scale={34}
            hover={false}
          />
        }
      >
        <FooterContent />
      </EmberRise>
    </footer>
  );
}
