"use client";

// Our system, radiant core: the map, cards and logo over a warm orange glow that radiates from
// the centre logo tile and fades to near-black at the corners, breathing slowly.
import { usePathname } from "next/navigation";
import OurSystemWebC from "@/components/originkit/our-system-c2-amber-ribbons";
import "./ui/our-system-orange-smooth-curves/radiant-core.css";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function OurSystemOrangeSmooth() {
  // the film grain shows on Home 2 only, like the hero's
  const path = usePathname() ?? "";
  const grain = /^\/home-2/.test(path);
  return (
    <div className="os-rc">
      <OurSystemWebC mono smooth bg={<div className="os-rc-glow" aria-hidden="true" />} logoSrc="/originkit-logo.svg" />
      {grain && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{ backgroundImage: GRAIN, backgroundSize: "140px 140px", mixBlendMode: "overlay" }}
        />
      )}
    </div>
  );
}
