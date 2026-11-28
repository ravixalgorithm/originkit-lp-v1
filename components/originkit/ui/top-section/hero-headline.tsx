"use client";

import { useEffect, useRef, useState } from "react";
import FluidText from "@/components/originkit/ui/fluid-text";

const LINE = "built while you watch.";

/* The second line is a fluid: white letters the visitor can stir, leaving the
   OriginKit flame's orange in the strokes. The real <em> stays in the flow (its
   size, the accessible text, the fallback without WebGL); the canvas sits over it. */
export default function HeroHeadline() {
  const emRef = useRef<HTMLElement>(null);
  const [px, setPx] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const probe = document.createElement("canvas");
    const ok = !!(probe.getContext("webgl2") || probe.getContext("webgl"));
    if (!ok) return;
    const measure = () => {
      const el = emRef.current;
      // Whole pixels: the canvas drops a fractional size and falls back to sans-serif.
      if (el) setPx(Math.round(parseFloat(getComputedStyle(el).fontSize)) || 0);
    };
    measure();
    setLive(true);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <h1>
      Your landing page,{" "}
      <span style={{ position: "relative", display: "block" }}>
        <em
          ref={emRef}
          style={{
            display: "block",
            fontStyle: "normal",
            whiteSpace: "nowrap",
            fontSize: "min(1em, calc((100vw - 40px) / 11.2))",
            color: live && px ? "transparent" : undefined,
          }}
        >
          {LINE}
        </em>
        {live && px > 0 && (
          // Left-aligned text is drawn 8px in from the canvas edge, so the canvas starts 8px early.
          <span
            aria-hidden="true"
            style={{ position: "absolute", left: "-8px", right: 0, top: "-0.35em", bottom: "-0.35em" }}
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
                fontFamily: '"Inter", ui-sans-serif, sans-serif',
                fontWeight: 500,
                fontStyle: "normal",
                fontSize: `${px}px`,
                lineHeight: "1em",
                letterSpacing: "-0.02em",
                textAlign: "left",
              }}
            />
          </span>
        )}
      </span>
    </h1>
  );
}
