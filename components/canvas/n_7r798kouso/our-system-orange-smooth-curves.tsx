// Our system, all orange, with smooth curves: the map, cards and logo over one broad
// orange-to-amber light sweeping diagonally across black, drifting slowly.
import OurSystemWebC from "@/components/originkit/our-system-c2-amber-ribbons";
import "./ui/our-system-orange-smooth-curves/sweep.css";

export default function OurSystemOrangeSmooth() {
  return (
    <div className="os-sweep">
      <OurSystemWebC mono smooth bg={<div className="os-sweep-bg" aria-hidden="true" />} logoSrc="/originkit-logo.svg" />
    </div>
  );
}
