"use client";

import { useEffect, useRef, useState } from "react";
import FluidText from "@/components/originkit/ui/fluid-text";

const LINE = "watch the page arrive.";
const SERIF = '"Inter", ui-sans-serif, system-ui, -apple-system, sans-serif';

/* A centred serif headline. Its second line is italic and a fluid: pale letters the
   visitor can stir, leaving the OriginKit flame's orange in the strokes. The real <em>
   stays in the flow (its size, the accessible text, the fallback without WebGL); the
   canvas sits over it once the serif has loaded, so it never draws in a fallback face. */
export default function HeroHeadline() {
  const emRef = useRef<HTMLElement>(null);
  const [px, setPx] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const probe = document.createElement("canvas");
    const ok = !!(probe.getContext("webgl2") || probe.getContext("webgl"));
    if (!ok) return;
    let gone = false;
    const measure = () => {
      const el = emRef.current;
      // Whole pixels: the canvas drops a fractional size and falls back to sans-serif.
      if (el) setPx(Math.round(parseFloat(getComputedStyle(el).fontSize)) || 0);
    };
    const fonts = (document as any).fonts;
    const ready: Promise<unknown> = fonts?.load
      ? fonts.load(`500 64px "Inter"`).catch(() => null)
      : Promise.resolve();
    ready.then(() => {
      if (gone) return;
      measure();
      setLive(true);
    });
    window.addEventListener("resize", measure);
    return () => {
      gone = true;
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <h1>
      Say what you make,{" "}
      <span style={{ position: "relative", display: "block" }}>
        <em
          ref={emRef}
          style={{
            display: "block",
            fontStyle: "normal",
            whiteSpace: "nowrap",
            fontSize: "min(1em, calc((100vw - 40px) / 9.4))",
            color: live && px ? "transparent" : undefined,
          }}
        >
          {LINE}
        </em>
        {live && px > 0 && (
          <span
            aria-hidden="true"
            style={{ position: "absolute", left: 0, right: 0, top: "-0.3em", bottom: "-0.3em" }}
          >
            <FluidText
              text={LINE}
              color="#f7f7f7"
              paletteColors={["#ffad2f", "#fd5a1e", "#fd3801", "#ff8a3d"]}
              splatRadius={5}
              splatForce={8}
              curl={40}
              densityDissipation={3}
              font={{
                fontFamily: SERIF,
                fontWeight: 500,
                fontStyle: "normal",
                fontSize: `${px}px`,
                lineHeight: "1em",
                letterSpacing: "-0.035em",
                textAlign: "center",
              }}
            />
          </span>
        )}
      </span>
    </h1>
  );
}
