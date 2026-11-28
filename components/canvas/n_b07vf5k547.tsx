"use client";

import EmberRise, { FooterContent } from "@/components/originkit/ui/ember-rise/ember-rise";
import TextColourSweep from "@/components/originkit/ui/text-colour-sweep";

// Footer B · colour sweep: the rising glow, with the top line arriving letter by letter as the footer
// scrolls in, a band of the OriginKit orange sweeping through it before it settles to white.
export default function FooterColourSweep() {
  return (
    <footer className="ks" style={{ padding: 0 }}>
      <EmberRise>
        <FooterContent
          line={
            <div style={{ width: "auto" }}>
              <TextColourSweep
                tag="p"
                text="Make something remarkable."
                appearTrigger="scroll"
                scrollConfig={{ position: "bottom", distance: 5 }}
                color="#F7F7F7"
                waveColor="#FD5A1E"
                colorSpread={100}
                startY={18}
                startOpacity={0}
                stagger={0.035}
                transition={{ type: "tween", duration: 0.7, ease: "easeOut" }}
                font={{
                  fontFamily: "Instrument Serif, serif",
                  fontWeight: 400,
                  fontSize: "clamp(34px, 4.4vw, 56px)",
                  lineHeight: "1.05em",
                  letterSpacing: "-0.01em",
                  textAlign: "left",
                }}
              />
            </div>
          }
        />
      </EmberRise>
    </footer>
  );
}
