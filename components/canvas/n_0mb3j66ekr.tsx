// A design variation: OriginKit Builder writes this file. Its sections' code is in this design's folder.
import type { ComponentType, ReactNode } from "react";

import Section1 from "@/components/canvas/n_0mb3j66ekr/inbox-hero";

// Its stylesheets' rules are held to this, so another take's, named alike, can't draw it.
const Take = ({ children }: { readonly children: ReactNode }) => (
  <div data-originkit-take="n_0mb3j66ekr" style={{ display: "contents" }}>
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

export const sections = { "inbox-hero": alone(Section1) };

export default function Variation() {
  return (
    <Take>
      <Section1 />
    </Take>
  );
}
