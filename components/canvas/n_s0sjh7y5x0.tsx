"use client";

// Our goal, option: Formula stream. The same paragraph, with lanes of warm serif formulas drifting
// behind it at four depths, parting around the cursor: the thinking behind the system, kept quiet
// and dimmed at the centre so the words stay the brightest thing.
import ManifestoTiles from "@/components/originkit/manifesto-a-inline-tiles";
import FormulaStream from "@/components/originkit/ui/formula-stream";
import { useInView } from "@/components/canvas/_use-in-view-formula";

export default function OurGoalFormula() {
  const [ref, live] = useInView();
  return (
    <div ref={ref}>
      <ManifestoTiles
        kind="ma-formula"
        backdrop={
          <>
            {live && (
              <FormulaStream
                background="#000000"
                textColor="rgba(255, 214, 180, 0.32)"
                accent="#FD5A1E"
                font={{ fontFamily: "Georgia", fontSize: 22, fontStyle: "italic", fontWeight: 400 }}
                density={16}
                speed={40}
                curve={60}
                hover={80}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", minWidth: 0, minHeight: 0 }}
              />
            )}
            <div style={{ position: "absolute", inset: 0, pointerEvents: "none", background: "radial-gradient(55% 50% at 50% 50%, rgba(0,0,0,.82), rgba(0,0,0,.35) 70%, transparent), linear-gradient(180deg, #000 0%, transparent 18%, transparent 82%, #000 100%)" }} />
          </>
        }
      />
    </div>
  );
}
