"use client";

// Our system, all orange, with smooth curves: the same section, every line bending in a soft
// curve instead of a sharp 45° corner.
import { usePathname } from "next/navigation";
import SilkBlaze from "./ui/our-system-orange-smooth-curves/softer-blaze";
import OurSystemWebC from "@/components/originkit/our-system-c2-amber-ribbons";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function OurSystemOrangeSmooth() {
  // the film grain shows on Home 2 only, like the hero's
  const path = usePathname() ?? "";
  const grain = /^\/home-2/.test(path);
  // Home 3: the closing banner's dappled light behind the map instead of the ribbons
  if (true)
    return (
      <div className="os-h3">
        {/* A light ink veil keeps the amber glow contained without obscuring the system map. */}
        <style>{`.os-h3 .wc-bg{opacity:1!important}.os-h3 .wc-bg::after{display:block;opacity:.42}`}</style>
        <OurSystemWebC mono smooth bg={<SilkBlaze />} logoSrc="/originkit-logo.svg" />
      </div>
    );
  if (!grain) return <OurSystemWebC mono smooth />;
  return (
    <div className="relative">
      <OurSystemWebC mono smooth />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{ backgroundImage: GRAIN, backgroundSize: "140px 140px", opacity: 1, mixBlendMode: "overlay" }}
      />
    </div>
  );
}
