"use client";

import EmberRise, { FooterContent } from "@/components/originkit/ui/ember-rise/ember-rise";
import HalftoneBloom from "@/components/originkit/ui/halftone-bloom";

// Footer G · glow + halftone: the rising glow that follows the cursor, with folded ribbons of light
// printed as a halftone screen along the glow's rim. The dots swell under the cursor, so where the
// light meets the black it turns into print.
export default function FooterGlowHalftone() {
  return (
    <footer className="ks" style={{ padding: 0 }}>
      <EmberRise
        texture={
          <HalftoneBloom
            background="#000000"
            color1="#FD5A1E"
            color2="#FFB36B"
            speed={35}
            size={200}
            angle={150}
            dotSize={9}
            hover={200}
            reach={320}
          />
        }
      >
        <FooterContent />
      </EmberRise>
    </footer>
  );
}
