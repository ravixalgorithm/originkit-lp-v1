// A design variation: OriginKit Builder writes this file. Its sections' code is in this design's folder.
import type { ComponentType, ReactNode } from "react";

import Section1 from "@/components/canvas/n_36h6hdsuo3/our-system-orange-smooth-curves";

// Its stylesheets' rules are held to this, so another take's, named alike, can't draw it.
const Take = ({ children }: { readonly children: ReactNode }) => (
  <div data-originkit-take="n_36h6hdsuo3" style={{ display: "contents" }}>
    {children}
  </div>
);
const alone = (Section: ComponentType) =>
  function Alone() {
    return (
      <Take>
        <Section />
      </Take>
    );
  };

export const sections = { "our-system-orange-smooth-curves": alone(Section1) };

export default function Variation() {
  return (
    <Take>
      <Section1 />
    </Take>
  );
}
