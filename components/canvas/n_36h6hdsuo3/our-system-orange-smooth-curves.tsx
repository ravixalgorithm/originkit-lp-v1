"use client";

// Our system, all orange, with smooth curves, over a calmer dappled light: fewer, smaller
// patches with more warm dark between them, drifting slowly.
import OurSystemWebC from "@/components/originkit/our-system-c2-amber-ribbons";
import CalmDapple from "./ui/our-system-orange-smooth-curves/calm-dapple";
import "./ui/our-system-orange-smooth-curves/calm.css";

export default function OurSystemOrangeSmooth() {
  return (
    <div className="osc-calm-wrap">
      <OurSystemWebC mono smooth bg={<CalmDapple />} logoSrc="/originkit-logo.svg" />
    </div>
  );
}
