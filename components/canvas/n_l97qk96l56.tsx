"use client";

import BuiltWallTop from "@/components/originkit/ui/built-wall/BuiltWallTop";

// Option B · Molten gradient. The tall wall with the copy at the top; "OriginKit" is filled with
// an orange gradient (ember, amber, cream) that flows slowly through the letters without end,
// with a soft warm glow behind it. Pure CSS, so it's the lightest of the options.

const css = `
.mb{display:inline-block;padding:0 .06em;
  background:linear-gradient(100deg,#fd5a1e 0%,#ff8a3d 18%,#ffcf96 32%,#fff1de 38%,#ffb062 48%,#fd5a1e 62%,#ff7a2e 78%,#ffcf96 92%,#fd5a1e 100%);
  background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 0 42px rgba(253,90,30,.3)) blur(16px);opacity:0;letter-spacing:.06em;
  transition:opacity 1.2s ease .2s,filter 1.6s cubic-bezier(.16,1,.3,1) .2s,letter-spacing 1.8s cubic-bezier(.16,1,.3,1) .2s}
.mb.on{opacity:1;filter:drop-shadow(0 0 42px rgba(253,90,30,.3)) blur(0);letter-spacing:inherit;animation:mb-flow 9s linear infinite}
@keyframes mb-flow{from{background-position:0% 0}to{background-position:-300% 0}}
.bwt.paused .mb{animation-play-state:paused}
`;

export default function WallMolten() {
  return (
    <BuiltWallTop
      mark={({ seen, still }) => (
        <>
          <style>{css}</style>
          <span className={`mb${seen || still ? " on" : ""}`} aria-hidden="true">OriginKit</span>
        </>
      )}
    />
  );
}
