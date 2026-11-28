// Warm leaf shadows, as if a branch hung between the window and the page.
// One SVG: a leaf shape reused along three stems, blurred and tinted, swaying slowly.

const LEAF = "M0 0C14-10 40-12 62 0C40 12 14 10 0 0Z";

const stems: { x: number; y: number; r: number; n: number }[] = [
  { x: 120, y: 40, r: 28, n: 9 },
  { x: 360, y: 10, r: 62, n: 8 },
  { x: 40, y: 220, r: 8, n: 7 },
];

export default function Leaves({ className = "" }: { className?: string }) {
  return (
    <svg className={`lv ${className}`} viewBox="0 0 640 520" aria-hidden="true" focusable="false">
      <defs>
        <filter id="lv-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <path id="lv-leaf" d={LEAF} />
      </defs>
      <g filter="url(#lv-soft)" fill="currentColor">
        {stems.map((s, k) => (
          <g key={k} className="lv-stem" transform={`translate(${s.x} ${s.y}) rotate(${s.r})`} style={{ animationDelay: `${k * -2.4}s` }}>
            <path d={`M0 0L${s.n * 46} 0`} stroke="currentColor" strokeWidth="3" />
            {Array.from({ length: s.n }, (_, i) => (
              <use
                key={i}
                href="#lv-leaf"
                transform={`translate(${i * 46 + 12} 0) rotate(${i % 2 ? 38 : -38}) scale(${1.25 - i * 0.05})`}
              />
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}
