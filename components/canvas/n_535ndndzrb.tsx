"use client";

import EmberRise, { FooterContent } from "@/components/originkit/ui/ember-rise/ember-rise";
import GlitterCursor from "@/components/originkit/ui/glitter-cursor";

// Footer A · ember sparks: the rising glow, with a trail of warm sparks that sprays from the cursor
// and drifts down into the light, as if the cursor were striking it.
export default function FooterEmberSparks() {
  return (
    <footer className="ks" style={{ padding: 0 }}>
      <EmberRise
        overlay={
          <GlitterCursor
            label={false}
            starColor="#FFB36B"
            density={14}
            particleSize={34}
            spreadRadius={30}
            flashingSpeed={80}
          />
        }
      >
        <FooterContent />
      </EmberRise>
    </footer>
  );
}
