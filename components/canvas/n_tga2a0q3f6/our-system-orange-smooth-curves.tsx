"use client";

// Our system, all orange, with smooth curves — edge light: a near-black centre with warm
// orange light breathing in from the left and right edges, so the map reads clearly.
import OurSystemWebC from "@/components/originkit/our-system-c2-amber-ribbons";
import "./ui/our-system-orange-smooth-curves/edge-light.css";

function EdgeLight() {
  return (
    <div className="os-edge-light" aria-hidden="true">
      <span className="os-edge-light__side os-edge-light__side--l" />
      <span className="os-edge-light__side os-edge-light__side--r" />
      <span className="os-edge-light__core" />
    </div>
  );
}

export default function OurSystemOrangeSmooth() {
  return (
    <div className="os-edge">
      <OurSystemWebC mono smooth bg={<EdgeLight />} logoSrc="/originkit-logo.svg" />
    </div>
  );
}
