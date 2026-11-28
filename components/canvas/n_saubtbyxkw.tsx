"use client";

// Our goal, option: Frond burst. The same paragraph, with a burst of glowing ember hairlines rising
// from a white-hot point below it like a sunrise, curling into fern-like hooks: an idea taking shape.
// Darkened at the top so the words read cleanly.
import ManifestoTiles from "@/components/originkit/manifesto-a-inline-tiles";
import FrondBurst from "@/components/originkit/ui/frond-burst";
import { useInView } from "@/components/canvas/_use-in-view-formula";

export default function OurGoalFrond() {
  const [ref, live] = useInView();
  return (
    <div ref={ref}>
      <ManifestoTiles
        kind="ma-frond"
        backdrop={
          <>
            {live && (
              <FrondBurst
                background="#000000"
                baseColor="#B8401A"
                accentColor="#FFB070"
                density={70}
                curl={60}
                glow={70}
                direction="toTop"
                speed={35}
                scale={115}
                advanced={{ coreColor: "#FFF3E2", midColor: "#FF8A3D", deepColor: "#7A2410", slateColor: "#2A140C" }}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", minWidth: 0, minHeight: 0 }}
              />
            )}
            <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "linear-gradient(180deg, #000 0%, rgba(0,0,0,.85) 30%, rgba(0,0,0,.55) 60%, rgba(0,0,0,.1) 100%), radial-gradient(50% 40% at 50% 45%, rgba(0,0,0,.6), transparent)" }} />
          </>
        }
      />
    </div>
  );
}
