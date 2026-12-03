import "./lava.css";

// Molten rivers seen from above: irregular orange and amber flows winding through black.
export default function LavaFlow() {
  return (
    <div className="os-lava-bg" aria-hidden="true">
      <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="osLavaA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--accent-2)" />
            <stop offset=".55" stopColor="var(--accent)" />
            <stop offset="1" stopColor="#7a1e05" />
          </linearGradient>
          <linearGradient id="osLavaB" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8a2a06" />
            <stop offset=".5" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--accent-2)" />
          </linearGradient>
          <filter id="osLavaWarp" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency=".006 .011" numOctaves="3" seed="7">
              <animate attributeName="baseFrequency" dur="40s" values=".006 .011;.008 .009;.006 .011" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" scale="90" />
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="osLavaGlow"><feGaussianBlur stdDeviation="22" /></filter>
        </defs>
        <g className="os-lava-flow" filter="url(#osLavaWarp)" fill="none" strokeLinecap="round">
          <path d="M-60 140 C 180 60, 300 320, 520 260 S 820 80, 1000 240 S 1180 420, 1280 360" stroke="url(#osLavaA)" strokeWidth="58" />
          <path d="M-40 610 C 160 700, 280 470, 470 540 S 640 760, 860 640 S 1100 520, 1260 690" stroke="url(#osLavaB)" strokeWidth="44" />
          <path d="M520 260 C 560 380, 430 450, 470 540" stroke="var(--accent)" strokeWidth="22" />
          <path d="M1000 240 C 960 380, 1080 470, 1010 590" stroke="var(--accent-2)" strokeWidth="16" opacity=".85" />
        </g>
        <g className="os-lava-flow b" filter="url(#osLavaWarp)" fill="none" strokeLinecap="round">
          <path d="M180 -40 C 120 120, 260 220, 200 380 S 90 600, 180 860" stroke="url(#osLavaA)" strokeWidth="30" opacity=".9" />
          <path d="M760 -30 C 700 90, 820 160, 740 300" stroke="var(--accent)" strokeWidth="14" opacity=".8" />
          <path d="M640 820 C 700 720, 600 680, 680 600" stroke="var(--accent-2)" strokeWidth="12" opacity=".7" />
        </g>
        <g filter="url(#osLavaGlow)" opacity=".35" fill="var(--accent)">
          <ellipse cx="520" cy="260" rx="120" ry="60" />
          <ellipse cx="860" cy="640" rx="140" ry="55" />
        </g>
      </svg>
    </div>
  );
}
