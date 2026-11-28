"use client";

import BuiltWall from "@/components/originkit/ui/built-wall/BuiltWall";

// Option A · Serif rise. "Built with" in the sans, "OriginKit." in the site's italic serif and warm
// accent: each word rises out of a mask in turn, then a hand-drawn stroke draws itself under the name.

const css = `
.sa-h{margin:0;font:500 clamp(44px,7cqw,108px)/1.02 var(--sans);letter-spacing:-.045em;color:#f1eee9;display:flex;flex-wrap:wrap;justify-content:center;column-gap:.24em}
.sa-w{display:inline-block;overflow:hidden;padding:0 .04em .14em;margin-bottom:-.14em}
.sa-w > span{display:inline-block;transform:translateY(110%);opacity:0}
.sa-on .sa-w > span{animation:sa-rise 1.1s cubic-bezier(.16,1,.3,1) forwards;animation-delay:calc(.15s + var(--i) * .14s)}
.sa-name{position:relative;font-family:var(--serif);font-style:italic;font-weight:400;letter-spacing:-.02em;color:#ffcf96;font-size:1.12em;line-height:.9}
.sa-line{position:absolute;left:2%;right:4%;bottom:-.12em;height:.22em;overflow:visible}
.sa-line path{stroke:#ffcf96;stroke-width:3;fill:none;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;opacity:.85}
.sa-on .sa-line path{animation:sa-draw 1.2s cubic-bezier(.65,0,.35,1) 1.05s forwards}
@keyframes sa-rise{to{transform:none;opacity:1}}
@keyframes sa-draw{to{stroke-dashoffset:0}}
.sa-still .sa-w > span{transform:none;opacity:1}
.sa-still .sa-line path{stroke-dashoffset:0}
@media (max-width:900px){.sa-h{font-size:clamp(32px,9vw,46px)}}
`;

export default function WallSerifRise() {
  return (
    <BuiltWall>
      {({ seen, still }) => (
        <>
          <style>{css}</style>
          <h2 className={`sa-h${seen ? " sa-on" : ""}${still ? " sa-still" : ""}`} aria-label="Built with OriginKit.">
            <span className="sa-w" aria-hidden="true"><span style={{ ["--i" as any]: 0 }}>Built</span></span>
            <span className="sa-w" aria-hidden="true"><span style={{ ["--i" as any]: 1 }}>with</span></span>
            <span className="sa-w" aria-hidden="true" style={{ overflow: "visible" }}>
              <span style={{ ["--i" as any]: 2 }} className="sa-name">
                OriginKit.
                <svg className="sa-line" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength={1} d="M2 8 C 40 3, 80 2, 120 5 S 180 9, 198 4" />
                </svg>
              </span>
            </span>
          </h2>
          <p className={`ww-sub${seen || still ? " on" : ""}`} style={{ transitionDelay: still ? "0s" : "1.6s" }}>
            Real pages, each made in one live session.
          </p>
        </>
      )}
    </BuiltWall>
  );
}
