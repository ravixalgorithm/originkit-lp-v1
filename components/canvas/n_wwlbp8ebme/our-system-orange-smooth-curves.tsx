"use client";

// Our system, all orange, with smooth curves — Ember mist: deep warm black with a soft orange
// mist pooled low and around the centre logo, glowing up behind the map.
import { usePathname } from "next/navigation";
import OurSystemWebC from "@/components/originkit/our-system-c2-amber-ribbons";
import "./ui/our-system-orange-smooth-curves/ember-mist.css";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1.4 -.2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

function EmberMist() {
  return (
    <div className="os-ember-mist" aria-hidden="true">
      <div className="os-ember-mist__rise" />
      <div className="os-ember-mist__pool" />
      <div className="os-ember-mist__core" />
    </div>
  );
}

export default function OurSystemOrangeSmooth() {
  // the film grain shows on Home 2 only, like the hero's
  const path = usePathname() ?? "";
  const grain = /^\/home-2/.test(path);
  return (
    <div className="os-ember relative">
      <OurSystemWebC mono smooth bg={<EmberMist />} logoSrc="/originkit-logo.svg" />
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
