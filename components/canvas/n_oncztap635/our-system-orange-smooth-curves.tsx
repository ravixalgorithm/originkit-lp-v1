"use client";

// Our system, grain ember: the same map, cards, lines and logo over a deep warm black
// with fine film grain and a few faint, blurred orange smudges.
import "./ui/our-system-orange-smooth-curves/grain-ember.css";
import OurSystemWebC from "@/components/originkit/our-system-c2-amber-ribbons";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function GrainEmber() {
  return (
    <div className="osge-bg" aria-hidden="true">
      <span className="osge-smudge osge-s1" />
      <span className="osge-smudge osge-s2" />
      <span className="osge-smudge osge-s3" />
      <span className="osge-smudge osge-s4" />
      <span className="osge-vignette" />
      <span className="osge-grain" style={{ backgroundImage: GRAIN }} />
    </div>
  );
}

export default function OurSystemOrangeSmooth() {
  return (
    <div className="osge">
      <style>{`.osge .wc-bg{opacity:1!important}.osge .wc-bg::after{display:none}`}</style>
      <OurSystemWebC mono smooth bg={<GrainEmber />} logoSrc="/originkit-logo.svg" />
    </div>
  );
}
