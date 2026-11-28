"use client";

import { useEffect, useState } from "react";
import BuiltWall from "@/components/originkit/ui/built-wall/BuiltWall";

// Option C · Word swap. "Built" holds still while the rest of the line melts from one phrase to
// the next (blur, lift, fade), always landing on "with OriginKit." and resting there longest.
// All the phrases share one grid cell, so the line never jumps in width.

const TAILS: { text: React.ReactNode; hold: number }[] = [
  { text: <>for founders.</>, hold: 1900 },
  { text: <>for makers.</>, hold: 1900 },
  { text: <>for launch day.</>, hold: 1900 },
  { text: <>with <em>OriginKit.</em></>, hold: 5200 },
];

const css = `
.sc-h{margin:0;font:500 clamp(44px,7cqw,108px)/1.05 var(--sans);letter-spacing:-.045em;color:#f1eee9;display:flex;justify-content:center;gap:.24em;white-space:nowrap}
.sc-fixed{opacity:0;filter:blur(12px);transition:opacity 1s ease,filter 1.2s cubic-bezier(.16,1,.3,1)}
.sc-on .sc-fixed{opacity:1;filter:none}
.sc-tails{display:grid;text-align:left}
.sc-t{grid-area:1/1;opacity:0;filter:blur(14px);transform:translateY(.22em) scale(.98);
  transition:opacity .7s ease,filter .8s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1)}
.sc-t.out{transform:translateY(-.18em) scale(1.01)}
.sc-t.in{opacity:1;filter:none;transform:none}
.sc-t em{font-style:normal;color:#ffcf96}
@media (max-width:900px){.sc-h{font-size:clamp(28px,8vw,42px)}}
`;

function Swap({ seen, still }: { seen: boolean; still: boolean }) {
  const last = TAILS.length - 1;
  const [i, setI] = useState(-1);
  useEffect(() => {
    if (!seen) return;
    if (still) { setI(last); return; }
    let t: ReturnType<typeof setTimeout>;
    const step = (n: number) => {
      setI(n);
      t = setTimeout(() => step((n + 1) % TAILS.length), TAILS[n].hold);
    };
    t = setTimeout(() => step(0), 500);
    return () => clearTimeout(t);
  }, [seen, still, last]);

  return (
    <h2 className={`sc-h${seen ? " sc-on" : ""}`} aria-label="Built with OriginKit.">
      <span className="sc-fixed" aria-hidden="true">Built</span>
      <span className="sc-tails" aria-hidden="true">
        {TAILS.map((t, n) => (
          <span key={n} className={`sc-t${n === i ? " in" : n === (i - 1 + TAILS.length) % TAILS.length && i >= 0 ? " out" : ""}`}>{t.text}</span>
        ))}
      </span>
    </h2>
  );
}

export default function WallWordSwap() {
  return (
    <BuiltWall>
      {({ seen, still }) => (
        <>
          <style>{css}</style>
          <Swap seen={seen} still={still} />
          <p className={`ww-sub${seen || still ? " on" : ""}`} style={{ transitionDelay: "1.2s" }}>
            Real pages, each made in one live session.
          </p>
        </>
      )}
    </BuiltWall>
  );
}
