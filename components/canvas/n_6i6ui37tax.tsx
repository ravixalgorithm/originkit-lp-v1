"use client";

// Our goal, option: Gauze blaze. The same paragraph, with dotted mesh sheets twisting through 3D
// behind it, their edges burning as amber filaments and throwing off embers; the cursor warms the
// gauze and a click sends sparks. Dimmed behind the words so they stay readable.
import ManifestoTiles from "@/components/originkit/manifesto-a-inline-tiles";
import GauzeBlaze from "@/components/originkit/ui/gauze-blaze";
import { useInView } from "@/components/canvas/_use-in-view-formula";

export default function OurGoalGauze() {
  const [ref, live] = useInView();
  return (
    <div ref={ref}>
      <ManifestoTiles
        kind="ma-gauze"
        backdrop={
          <>
            {live && (
              <GauzeBlaze
                background="#000000"
                baseColor="#7A2A10"
                midColor="#FD5A1E"
                accentColor="#FFCF8A"
                particles={260}
                amplitude={34}
                scale={95}
                speed={40}
                advanced={{ coreColor: "#FFE2B0", hazeColor: "#1A0A04", haze: 30, vignette: 30, exposure: 180, centerY: 78 }}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", minWidth: 0, minHeight: 0 }}
              />
            )}
            <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(52% 46% at 50% 50%, rgba(0,0,0,.72), rgba(0,0,0,.25) 70%, transparent), linear-gradient(180deg, #000 0%, transparent 15%, transparent 85%, #000 100%)" }} />
          </>
        }
      />
    </div>
  );
}
