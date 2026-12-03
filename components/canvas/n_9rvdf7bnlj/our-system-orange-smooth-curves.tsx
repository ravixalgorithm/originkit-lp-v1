"use client";

// Our system, all orange, with smooth curves: the map over a black field of scattered,
// drifting orange embers.
import type { CSSProperties } from "react";
import OurSystemWebC from "@/components/originkit/our-system-c2-amber-ribbons";
import "./ui/our-system-orange-smooth-curves/embers.css";

// irregular glows, sizes varied, spaced so dark gaps stay even and no row or column forms
const EMBERS = [
  { l: "6%", t: "12%", w: "26vw", h: "20vw", c: "rgba(253,90,30,.42)", d: "46s", x1: "4%", y1: "6%", x2: "-3%", y2: "2%" },
  { l: "58%", t: "4%", w: "16vw", h: "19vw", c: "rgba(255,173,47,.32)", d: "38s", x1: "-5%", y1: "4%", x2: "3%", y2: "-3%" },
  { l: "34%", t: "44%", w: "12vw", h: "10vw", c: "rgba(253,90,30,.35)", d: "52s", x1: "6%", y1: "-5%", x2: "-4%", y2: "4%" },
  { l: "76%", t: "52%", w: "24vw", h: "28vw", c: "rgba(253,90,30,.38)", d: "44s", x1: "-3%", y1: "-6%", x2: "2%", y2: "5%" },
  { l: "2%", t: "68%", w: "18vw", h: "14vw", c: "rgba(255,173,47,.28)", d: "56s", x1: "5%", y1: "-3%", x2: "-2%", y2: "-5%" },
  { l: "48%", t: "80%", w: "10vw", h: "12vw", c: "rgba(255,140,40,.3)", d: "41s", x1: "-6%", y1: "-4%", x2: "4%", y2: "2%" },
];

function Embers() {
  return (
    <div className="os-embers-bg" aria-hidden="true">
      {EMBERS.map((e, i) => (
        <span
          key={i}
          style={
            {
              left: e.l, top: e.t, width: e.w, height: e.h, minWidth: 120, minHeight: 110,
              background: `radial-gradient(closest-side, ${e.c}, transparent)`,
              "--d": e.d, "--x1": e.x1, "--y1": e.y1, "--x2": e.x2, "--y2": e.y2,
              animationDelay: `-${i * 7}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default function OurSystemOrangeSmooth() {
  return (
    <div className="os-embers">
      <OurSystemWebC mono smooth bg={<Embers />} logoSrc="/originkit-logo.svg" />
    </div>
  );
}
