"use client";

// Our system, all orange, with smooth curves: one warm glow rising from the top edge,
// fading to a near-black floor behind the map.
import OurSystemWebC from "@/components/originkit/our-system-c2-amber-ribbons";
import "./ui/our-system-orange-smooth-curves/top-glow.css";

export default function OurSystemOrangeSmooth() {
  return (
    <div className="os-topglow">
      <OurSystemWebC
        mono
        smooth
        bg={<div aria-hidden="true" className="os-topglow-light" />}
        logoSrc="/originkit-logo.svg"
      />
    </div>
  );
}
