"use client";

import EmberRise, { FooterContent } from "@/components/originkit/ui/ember-rise/ember-rise";
import DotCursor from "@/components/originkit/ui/dot-cursor";

// Footer C · dot cursor: the rising glow, steered by a small cream dot with a short ember tail in place
// of the pointer. Over a link it opens into a ring, so the links read as the things to touch.
export default function FooterDotCursor() {
  return (
    <footer className="ks" style={{ padding: 0 }}>
      <EmberRise
        overlay={
          <DotCursor
            label={false}
            headColor="#FFE2C4"
            trailColor="rgba(253,90,30,0.55)"
            size={12}
            trailLength={9}
            trailThickness={14}
          />
        }
      >
        <FooterContent />
      </EmberRise>
    </footer>
  );
}
